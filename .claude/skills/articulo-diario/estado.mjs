// Estado del blog para la rutina diaria. Uso: node .claude/skills/articulo-diario/estado.mjs
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";

const articulos = [];
function leer(crudo, origen) {
  const texto = crudo.replace(/\r\n/g, "\n");
  const ficha = texto.match(/\brubro: [^\n]*?(?=\s*\*\/)/)?.[0] ?? "";
  for (const parte of texto.split(/\n\s{4}slug: "/).slice(1)) {
    const campo = (k) => parte.match(new RegExp(`\\n\\s*${k}:\\s*"([^"]*)"`))?.[1] ?? "";
    const slug = parte.slice(0, parte.indexOf('"'));
    if (articulos.some((a) => a.slug === slug)) continue;
    articulos.push({ slug, origen, ficha, fecha: campo("fecha"), categoria: campo("categoria"), titulo: campo("titulo") });
  }
}

for (const archivo of readdirSync("src/data").filter((f) => /^blog.*\.ts$/.test(f))) {
  leer(readFileSync(`src/data/${archivo}`, "utf8"), "");
}

/* Lo que está en ramas de la rutina todavía sin mergear (PR abiertos o
   descartados): tampoco se repite. Si falla git, mejor frenar que duplicar. */
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 26 }).trim();
git("fetch", "-q", "--prune", "origin", "+refs/heads/main:refs/remotes/origin/main",
  "+refs/heads/claude/articulo-*:refs/remotes/origin/claude/articulo-*");
for (const rama of git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/claude/").split("\n")) {
  if (!rama.startsWith("origin/claude/articulo-")) continue;
  for (const archivo of git("diff", "--name-only", `origin/main...${rama}`, "--", "src/data").split("\n")) {
    if (/blog-dia-.*\.ts$/.test(archivo)) leer(git("show", `${rama}:${archivo}`), rama);
  }
}
articulos.sort((a, b) => a.fecha.localeCompare(b.fecha));

const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" }).format(new Date());
for (const a of articulos) {
  console.log([a.fecha, a.categoria, a.slug, a.titulo, a.ficha, a.origen && `SIN MERGEAR (${a.origen})`].filter(Boolean).join(" | "));
}
console.log(`\nHOY (Argentina): ${hoy}`);
console.log(`¿Ya hay artículo de hoy?: ${articulos.some((a) => a.fecha === hoy) ? "SÍ" : "no"}`);
console.log(`Archivo nuevo: src/data/blog-dia-${hoy}.ts  ·  rama: claude/articulo-${hoy}`);
