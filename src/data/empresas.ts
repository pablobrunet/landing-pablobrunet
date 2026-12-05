/* =====================================================================
   EMPRESAS QUE CONFÍAN — carrusel infinito de logos
   ---------------------------------------------------------------------
   Una sola lista para los dos lugares donde aparece:
     · la portada (components/Empresas.astro), debajo del hero
     · el perfil de Pablo en /programa-ejecutivos (data/pablo.ts)

   CÓMO CARGAR UN LOGO
   1. Subí el archivo a /public/images/empresas/  (ver el README de esa
      carpeta: SVG o PNG transparente, alto ≥ 120 px, sin márgenes).
   2. Poné la ruta en `img`. Si queda vacío ("") se muestra el nombre en
      texto, así la tira nunca se ve rota mientras juntás los logos.

   Todos los logos viven en /images/empresas/. El
   de la Bolsa de Comercio acá es la versión compacta (sello + BCSF); el
   perfil de Alejandro sigue usando la horizontal larga.

   Los logos van en escala de grises y recuperan color al pasar el mouse.

   El tamaño de cada uno se calcula solo (lib/logos.ts) para que todos
   pesen parecido. Si uno muy alargado queda chico, `anchoMax` le permite
   pasar el tope general de 200 px.

   ⚠️ Sumá solo empresas con las que efectivamente trabajaste y que estén
   de acuerdo con aparecer: es una afirmación pública sobre ellas.
   ===================================================================== */

export interface Empresa {
  nombre: string;
  img: string;
  anchoMax?: number;
  /* Página principal de la empresa (su web; si no tiene, su Instagram).
     Sin url, el logo se muestra sin enlace. */
  url?: string;
}

export const empresasMeta = {
  eyebrow: "Quienes nos eligen",
  titulo: "Empresas e instituciones que confían.",
};

const EMP = "/images/empresas";

/* Empresas y organizaciones intercaladas, para que la tira no quede
   partida en dos bloques. */
export const empresas: Empresa[] = [
  { nombre: "SpeedAgro", img: `${EMP}/speedagro.png`, url: "https://www.speedagro.com.ar" },
  { nombre: "FAENI", img: `${EMP}/faeni.png`, url: "https://faeni.org.ar" },
  { nombre: "AgroActiva", img: `${EMP}/agroactiva.png`, url: "https://agroactiva.com" },
  { nombre: "Grupo Santa María", img: `${EMP}/grupo-santa-maria.svg`, url: "https://www.gruposantamaria.com.ar/es" },
  { nombre: "Estudio Milman & Asociados", img: `${EMP}/estudio-milman.png`, anchoMax: 240, url: "https://estudiomilman.com.ar" },
  { nombre: "Gobierno de la Provincia de Santa Fe", img: `${EMP}/provincia-santa-fe.png`, url: "https://www.santafe.gob.ar" },
  { nombre: "Bolsa de Comercio de Santa Fe", img: "/images/empresas/bolsa-comercio-santa-fe.png", url: "https://bcsf.com.ar" },
  { nombre: "Unión Industrial de Santa Fe (UISF)", img: `${EMP}/uisf.png`, url: "https://uisf.org.ar" },
  { nombre: "Advice Bookshop", img: `${EMP}/advice-bookshop.png`, url: "https://advice.com.ar" },
  { nombre: "Efiplast · Envases flexibles", img: `${EMP}/efiplast.png`, url: "https://www.efiplast.com.ar" },
  { nombre: "ASSAL · Agencia Santafesina de Seguridad Alimentaria", img: `${EMP}/assal.png`, url: "https://assal.gov.ar" },
  { nombre: "Universidad Nacional del Litoral", img: "/images/rostagno/logos/unl.svg", url: "https://www.unl.edu.ar" },
  { nombre: "Advice EdTech", img: `${EMP}/advice-edtech.png`, url: "https://www.instagram.com/adviceedtech/" },
  { nombre: "Parque Industrial Sauce Viejo", img: `${EMP}/parque-industrial-sauce-viejo.svg`, url: "https://parqueindustrialsauceviejo.com.ar" },
  { nombre: "Diporá · Distribuidora mayorista", img: `${EMP}/dipora.png`, url: "https://www.instagram.com/diporadistribuciones/" },
  { nombre: "El Emporio de la Construcción", img: `${EMP}/emporio-de-la-construccion.png`, url: "https://emporiodelaconstruccion.com" },
  { nombre: "Sociedad Rural de Rafaela", img: `${EMP}/sociedad-rural-rafaela.png`, url: "https://ruralrafaela.com.ar" },
  { nombre: "CECA · Cámara de Expendedores de Combustibles y Afines de Santa Fe", img: `${EMP}/ceca.png`, url: "https://cecasf.org.ar" },
  { nombre: "Universidad Católica de Santa Fe", img: `${EMP}/universidad-catolica-santa-fe.png`, url: "https://www.ucsf.edu.ar" },
  { nombre: "EcoAislación", img: `${EMP}/ecoaislacion.png`, url: "https://www.ecoaislacion.com.ar" },
  { nombre: "CeFoSe Gálvez", img: `${EMP}/cefose-galvez.png`, url: "https://www.cefose.org.ar" },
  { nombre: "APAS · Asociación de Productores Asesores de Seguros de Santa Fe", img: `${EMP}/apas.png`, url: "https://apassantafe.com.ar" },
  { nombre: "Capital Activa · Municipalidad de Santa Fe", img: `${EMP}/municipalidad-santa-fe.png`, url: "https://santafeciudad.gov.ar" },
  { nombre: "FAPASA · Federación de Asociaciones de Productores Asesores de Seguros de Argentina", img: `${EMP}/fapasa.svg`, url: "https://fapasa.org.ar" },
  { nombre: "Club PYXO", img: `${EMP}/club-pyxo.png`, url: "https://clubpyxo.com" },
  { nombre: "Universidad Tecnológica Nacional", img: `${EMP}/utn.png`, url: "https://utn.edu.ar" },
  { nombre: "DEMOS · Centro Cultural y de Estudios", img: `${EMP}/espacio-demos.png`, url: "https://www.demoscce.com" },
  { nombre: "Electricidad DER", img: `${EMP}/electricidad-der.png`, url: "https://der.ar/" },
  { nombre: "Real Mentor · La maestría de libertad financiera", img: `${EMP}/real-mentor.png`, url: "https://realmentoredu.com/" },
];
