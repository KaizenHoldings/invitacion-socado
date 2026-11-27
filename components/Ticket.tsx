import { evento } from '../lib/evento'

export function Ticket({ abierto }: { abierto: boolean }) {
  const [calle, sector] = evento.direccion
  return <div className="ticket">
    <a className="entrada" href={evento.maps} target="_blank" rel="noopener noreferrer"
      aria-label={`Abrir en Google Maps. Torre BNC. ${calle} ${sector}`}>
      <time className="fecha" dateTime={evento.fecha} aria-label="martes 8 de diciembre de 2026">
        <span className="fecha-numero">
          <span className="dia-semana">martes</span>
          <span className="dia">08</span>
        </span>
        <span className="mes">DIC · 2026</span>
      </time>
      <span className="ubicacion">
        <strong>Torre BNC</strong>
        <span className="direccion">{calle}<br/>{sector}</span>
        <span className="accion-mapa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></svg>Abrir en Google Maps</span>
      </span>
    </a>
    {abierto && <a className="ver-beneficios" href="#beneficios">
      Ver mis beneficios
      <span className="flecha-beneficios" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </span>
    </a>}
  </div>
}
