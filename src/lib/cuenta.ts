/* =====================================================================
   Indicadores que cuentan desde 0 hasta su valor cuando entran en pantalla
   ---------------------------------------------------------------------
   Alcanza con poner `data-cuenta` en el elemento que muestra la cifra.
   Se toma el primer número del texto y lo demás queda quieto: "+5.000",
   "100% aplicado", "8 años". Arranca rápido y va frenando, igual que las
   cifras de resultados de /programa-integra-2.

   El HTML ya trae el número final: sin JS o con "reducir movimiento" se
   ve quieto. Los textos sin número ("Select") y los menores que 2 ("#1")
   no se animan. El lector de pantalla lee siempre el valor completo.
   ===================================================================== */

const DURACION = 2200;
const frenar = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
const conMiles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function crear(texto: string, estilo = "") {
  const s = document.createElement("span");
  s.textContent = texto;
  if (estilo) s.style.cssText = estilo;
  return s;
}

/* Deja la cifra en 0 y devuelve la función que la hace contar. */
function preparar(el: HTMLElement): (() => void) | null {
  const completo = (el.textContent ?? "").trim();
  const partes = completo.match(/^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)([\s\S]*)$/);
  if (!partes) return null;
  const [, antes, numero, despues] = partes;
  const hasta = Number(numero.replace(/\./g, ""));
  if (hasta < 2) return null;
  const escribir = numero.includes(".") ? conMiles : String;

  /* El número final, invisible, reserva el ancho: así lo que está al lado
     no se mueve mientras cuenta. */
  const vivo = crear("0", "grid-area:1/1");
  const caja = crear("", "display:inline-grid;justify-items:end;font-variant-numeric:tabular-nums");
  caja.append(crear(numero, "grid-area:1/1;visibility:hidden"), vivo);

  const visible = crear("");
  visible.setAttribute("aria-hidden", "true");
  visible.append(antes, caja, despues);
  const lectura = crear(completo, "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap");
  el.replaceChildren(lectura, visible);

  return () => {
    const inicio = performance.now();
    const paso = (ahora: number) => {
      const t = Math.max(0, Math.min(1, (ahora - inicio) / DURACION));
      vivo.textContent = escribir(Math.round(frenar(t) * hasta));
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
}

export function iniciarCuentas() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  const pendientes = new Map<Element, () => void>();
  const observador = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        observador.unobserve(e.target);
        const contar = pendientes.get(e.target);
        /* Un respiro para que el bloque termine de aparecer antes de contar. */
        if (contar) setTimeout(contar, 250);
      }),
    { threshold: 0.6 }
  );

  document.querySelectorAll<HTMLElement>("[data-cuenta]:not([data-cuenta-lista])").forEach((el) => {
    el.dataset.cuentaLista = "";
    const contar = preparar(el);
    if (!contar) return;
    pendientes.set(el, contar);
    observador.observe(el);
  });
}
