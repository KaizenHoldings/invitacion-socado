import { Html, Head, Main, NextScript } from 'next/document'

// Arranca antes del primer pintado y libera el afiche si la descarga tarda.
const prepararEntrada = `(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !HTMLImageElement.prototype.decode) return;
  const recursos = Array.from(document.querySelectorAll('link[data-arte-entrada]'));
  if (!recursos.length) return;
  const estado = document.documentElement.dataset;
  estado.entradaAfiche = 'cargando';
  const mostrar = () => { delete estado.entradaAfiche; };
  const limite = setTimeout(mostrar, 2500);
  Promise.all(recursos.map(recurso => {
    const imagen = new Image();
    imagen.src = recurso.href;
    return imagen.decode();
  })).then(() => {
    clearTimeout(limite);
    if (estado.entradaAfiche === 'cargando') estado.entradaAfiche = 'lista';
  }, () => {
    clearTimeout(limite);
    mostrar();
  });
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
