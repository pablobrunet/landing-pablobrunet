// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { blog } from './src/data/blog.ts';

// Rutas que NO van al sitemap. Son las páginas marcadas con `noindex` más las
// URLs que sólo existen para redirigir: un sitemap es una lista de "esto quiero
// que Google indexe", así que meter ahí algo con `noindex` es mandar dos
// señales contradictorias.
//
// Las cotizaciones se excluyen por PREFIJO, no por lista: cada propuesta nueva
// vive en /cotizacion-<empresa>-<token> y queda afuera automáticamente. No hay
// que acordarse de tocar este archivo al agregar una.
const EXCLUIDAS_DEL_SITEMAP = (ruta) =>
  ruta.startsWith('/cotizacion-') ||
  ['/programa-integra-3', '/programa-integra-4'].includes(ruta) ||
  // Páginas de gracias: son el final de un embudo, no contenido del sitio.
  // Las dos llevan `noindex`; nadie debería caer acá desde una búsqueda.
  ['/programa-ejecutivos/agenda-confirmada',
   '/programa-integra/gracias'].includes(ruta) ||
  // URLs viejas que sólo redirigen (ver `redirects` más abajo).
  ruta.startsWith('/blog/') && !FECHAS_BLOG[ruta] ||
  ['/integra', '/integra/gracias', '/metodo-integra', '/programa-integra/testimonio',
   '/servicios/estrategia-e-implementacion-de-ia',
   '/servicios/metodo-integra'].includes(ruta);

// Fecha de cada artículo, para que el sitemap le diga a Google cuándo se
// publicó (o actualizó) cada uno. Se lee del mismo archivo que arma el blog.
const FECHAS_BLOG = Object.fromEntries(
  blog.map((p) => [`/blog/${p.slug}`, p.actualizado ?? p.fecha]),
);

// https://astro.build/config
export default defineConfig({
  // Una sola dirección para todo el sitio: con www y SIN barra final
  // (/sobre-mi, no /sobre-mi/). Es la que ya usan todos los enlaces internos
  // y la que Google tiene indexada. Vercel redirige el resto:
  // pablobrunet.com → www (configurado en el dominio) y /x/ → /x (vercel.json).
  // De acá salen el canonical de cada página, el sitemap y los datos
  // estructurados, así que si algún día cambia el dominio se cambia sólo acá.
  site: 'https://www.pablobrunet.com',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (pagina) => {
        const ruta = new URL(pagina).pathname.replace(/\/$/, '') || '/';
        return !EXCLUIDAS_DEL_SITEMAP(ruta);
      },
      serialize: (item) => {
        const ruta = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        const fecha = FECHAS_BLOG[ruta];
        return fecha ? { ...item, lastmod: new Date(fecha).toISOString() } : item;
      },
    }),
  ],
  // La landing del programa vive en /programa-integra. Todo lo que alguna
  // vez apuntó ahí —el servicio viejo "Estrategia e implementación de IA",
  // la URL corta /integra que usaron los primeros enlaces y artículos del
  // blog— redirige en lugar de devolver 404. En un sitio estático Astro
  // genera una página de redirección; Vercel además la resuelve del lado
  // del servidor.
  redirects: {
    '/integra': '/programa-integra',
    '/integra/gracias': '/programa-integra/gracias',
    '/servicios/estrategia-e-implementacion-de-ia': '/programa-integra',
    '/servicios/metodo-integra': '/programa-integra',
    '/metodo-integra': '/programa-integra',
    // Cada testimonio tiene su página en /programa-integra/testimonio/<caso>;
    // la carpeta sola lleva a la lista de testimonios de la landing.
    '/programa-integra/testimonio': '/programa-integra#testimonios',
    // Artículos que estuvieron publicados y salieron del blog (no son IA
    // aplicada a PyMEs): van al índice del blog en lugar de dar 404.
    '/blog/arca-condicion-iva-factura-electronica-diciembre-2026': '/blog',
    '/blog/whatsapp-business-mensajes-de-servicio-cobro-que-revisar': '/blog',
    '/blog/claude-en-servidores-propios-aws-ai-factories-que-significa-para-pyme': '/blog',
  },
  // Sitio multipágina 100% estático (SSG) con navegación instantánea.
  prefetch: {
    // Precarga las páginas al pasar el mouse / enfocar un link → sin latencia.
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
