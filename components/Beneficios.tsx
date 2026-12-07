import type { Beneficios as Detalle } from '../lib/evento'

function EnlaceBeneficio({ href, texto }: { href: string, texto: string }) {
  return <a className="enlace-beneficio" href={href} target="_blank" rel="noopener noreferrer">
    <span>{texto}</span>
    <span className="icono-enlace" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10" /></svg>
    </span>
  </a>
}

export function Beneficios({ detalle }: { detalle: Detalle }) {
  return <section id="beneficios" tabIndex={-1} aria-labelledby="titulo-beneficios">
    <h2 id="titulo-beneficios">Tus beneficios</h2>
    <p className="introduccion-beneficios">Un regalo para acompañarte en cada momento de tu día.</p>
    <div className="grupos">
      <article className="tarjeta-beneficio tarjeta-cafe">
        <span className="etiqueta-beneficio">Un momento para disfrutar</span>
        <h3>Socado Café</h3>
        <p>Disfruta de ambos beneficios.</p>
        <ul>{detalle.cafe.map(item => <li key={item}>{item}</li>)}</ul>
        <EnlaceBeneficio href="https://socadocafe.com/" texto="Conoce Socado Café"/>
      </article>
      <article className="tarjeta-beneficio tarjeta-workclub">
        <span className="etiqueta-beneficio">Espacios para crear</span>
        <h3><img className="logo-workclub" src="/arte/workclub.svg" alt="Workclub" /></h3>
        <p>Proximamente en enero 2027 podrás acceder a estos beneficios</p>
        <ul>{detalle.trabajo.map(item => <li key={item}>{item}</li>)}</ul>
        <EnlaceBeneficio href={detalle.workclub} texto="Conoce Workclub"/>
      </article>
    </div>
  </section>
}
