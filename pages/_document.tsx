import { Html, Head, Main, NextScript } from 'next/document'

// Arranca antes del primer pintado y libera el afiche si la descarga tarda.
const prepararEntrada = `(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !HTMLImageElement.prototype.decode) return;
  const recursos = Array.from(document.querySelectorAll('link[data-arte-entrada]'));
  if (!recursos.length) return;
  const estado = document.documentElement.dataset;
  estado.entradaAfiche = 'cargando';
  const mostrar = conAnimacion => {
    if (estado.entradaAfiche !== 'cargando') return;
    clearTimeout(limite);
    if (conAnimacion) estado.entradaAfiche = 'lista';
    else delete estado.entradaAfiche;
  };
  const movil = matchMedia('(max-width: 699px), (hover: none), (pointer: coarse)').matches;
  const limite = setTimeout(() => mostrar(false), movil ? 1800 : 2500);
  Promise.all(recursos.map(recurso => {
    const imagen = new Image();
    imagen.src = recurso.href;
    return imagen.decode();
  })).then(() => {
    requestAnimationFrame(inicio => {
      requestAnimationFrame(siguiente => {
        requestAnimationFrame(fin => mostrar(Math.min(siguiente - inicio, fin - siguiente) <= 50));
      });
    });
  }, () => mostrar(false));
})()`

export default function Documento() {
  return <Html lang="es-VE">
    <Head/>
    <body>
      <script dangerouslySetInnerHTML={{__html: prepararEntrada}}/>
      <Main/>
      <NextScript/>
    </body>
  </Html>
}
