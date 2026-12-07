import type { ReactNode } from 'react'
import { evento } from '../lib/evento'

// Coordenadas del artboard de Illustrator. La reserva cubre ambas impresiones
// de la torre. Se resta del mapa y se repone junto con la torre al levantarla.
const reserva = 'M348 187L366 171L417 169L452 189L452 324L474 341L502 361L518 391L390 474L329 423L336 385L329 343L349 323Z'
// Contorno del trazo exterior, en las coordenadas de la imagen de la torre.
const siluetaTorre = `
  M79 521 L79 103 Q79 92 83 87 L90 81 L92 63 Q94 55 102 51
  L120 41 Q122 33 132 28 L154 19 Q155 13 166 10 L184 5 Q194 2 207 2
  L306 3 Q316 3 323 9 L335 17 Q345 16 352 23 L363 33 Q374 34 380 43
  L397 64 Q401 67 400 73 L399 96 L408 103 L408 522
  L475 584 Q478 587 478 593 L478 609 L491 602 Q497 599 503 604
  L588 671 Q591 675 591 681 L591 707 L642 753 Q652 763 639 773
  L212 1024 Q201 1031 191 1022 L13 859 Q6 854 11 844
  C30 811 42 776 38 733 C35 694 23 656 7 625 C-10 590 28 560 79 521 Z
`
const encuadreTorre = { x: 331.22, y: 172.73, width: 185.76, height: 299.28 }
const ventanaTorre = { x: 326, y: 165, ancho: 198, alto: 312 }
const escalaPlano = 100 / 609.49

type MarcoPlano = { x: number, y: number, ancho: number, alto: number }

function posicionEnPlano({ x, y, ancho, alto }: MarcoPlano) {
  return {
    left: `${x * escalaPlano}%`,
    top: `${y * escalaPlano}cqw`,
    width: `${ancho * escalaPlano}%`,
    height: `${alto * escalaPlano}cqw`,
  }
}

function CapaAfiche({ clase, marco, children }: { clase: string, marco: MarcoPlano, children: ReactNode }) {
  const x = marco.x * escalaPlano
  const y = marco.y * escalaPlano
  return <div className={`capa-afiche ${clase}`} style={{
    width: `${marco.ancho * escalaPlano}%`,
    height: `${marco.alto * escalaPlano}cqw`,
    transform: `translate(${x}cqw, ${y}cqw)`,
  }} aria-hidden="true">
    <svg viewBox="0 0 609.49 812.65" focusable="false" style={{
      transform: `translate(${-x}cqw, ${-y}cqw)`,
    }}>
      {children}
    </svg>
  </div>
}

// Origen de la línea base, ángulo y ancho medidos en el mapa.
const nombresCalles = [
  { nombre: 'AV. EUGENIO MENDOZA', x: 42.53, y: 191.70, angulo: 43.8, ancho: 121.96 },
  { nombre: 'AV. EL ÁVILA', x: 318.21, y: 144.41, angulo: -29, ancho: 61.56 },
  { nombre: 'AV. BLANDÍN', x: 504.77, y: 187.32, angulo: -51.75, ancho: 63.74 },
  { nombre: 'AV. LOS CHAGUARAMOS', x: 409.63, y: 477.33, angulo: -28.85, ancho: 124.23 },
  { nombre: 'AV. PRINCIPAL DE LA CASTELLANA', x: 446.39, y: 544.34, angulo: 43.4, ancho: 176.75 },
  { nombre: 'C. JOSÉ ÁNGEL LAMAS', x: 173.80, y: 618.29, angulo: -29.85, ancho: 114.87 },
]

export function Afiche() {
  return <>
    <svg className="arte" viewBox="0 0 609.49 812.65" focusable="false">
      <defs>
        <image id="barrio" href="/arte/mapa.svg" y="-650" width="609.49" height="2112.65" />
        <clipPath id="recorte-torre"><path d={siluetaTorre}/></clipPath>
        <filter id="halo-torre">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
        <clipPath id="zona-torre"><path d={reserva} /></clipPath>
        <clipPath id="sin-torre"><path clipRule="evenodd" d={'M0 -650H609.49V1462.65H0Z ' + reserva}/></clipPath>
      </defs>
      <use href="#barrio" clipPath="url(#sin-torre)" aria-hidden="true"/>
      <g className="nombres-calles" fill="#325362" fontFamily="Raleway" fontSize="11.6"
        fontWeight="400" style={{ userSelect: 'text' }}>
        {nombresCalles.map(({nombre, x, y, angulo, ancho}) =>
          <text key={nombre} transform={`translate(${x} ${y}) rotate(${angulo})`}
            textLength={ancho} lengthAdjust="spacing">{nombre}</text>
        )}
      </g>
    </svg>
    <div className="marco-torre" style={posicionEnPlano(ventanaTorre)}>
      <div className="cortina-torre">
        <div className="altura">
          <svg viewBox={`${ventanaTorre.x} ${ventanaTorre.y} ${ventanaTorre.ancho} ${ventanaTorre.alto}`} focusable="false">
            <use href="#barrio" clipPath="url(#zona-torre)" aria-hidden="true"/>
            <svg {...encuadreTorre} viewBox="0 0 650 1045" preserveAspectRatio="none" overflow="visible">
              <a className="torre-enlace" href={evento.maps} target="_blank" rel="noopener noreferrer"
                aria-label="Torre BNC en Google Maps" tabIndex={0}>
                <path className="torre-halo" d={siluetaTorre} fill="none" stroke="white" strokeWidth="7"
                  filter="url(#halo-torre)" pointerEvents="none" aria-hidden="true"/>
                <path className="torre-silueta" d={siluetaTorre} fill="var(--fondo-afiche)" aria-hidden="true"/>
                <image href="/arte/torre.webp" width="650" height="1045" clipPath="url(#recorte-torre)"
                  pointerEvents="none" aria-hidden="true"/>
              </a>
            </svg>
          </svg>
        </div>
      </div>
    </div>
    <CapaAfiche clase="logo" marco={{x: 45, y: 16, ancho: 165, alto: 124}}>
      <image href="/arte/logo.svg" width="609.49" height="812.65"/>
    </CapaAfiche>
    <CapaAfiche clase="rotulo" marco={{x: 142, y: 196, ancho: 200, alto: 81}}>
      <text y="236" fill="white" fontFamily="Raleway" fontSize="26.8" fontWeight="100" textAnchor="middle">
        <tspan x="242">{evento.rotulo[0]}</tspan>
        <tspan x="242" dy="27">{evento.rotulo[1]}</tspan>
      </text>
    </CapaAfiche>
    <CapaAfiche clase="mensaje" marco={{x: 42, y: 473, ancho: 210, alto: 110}}>
      <image href="/arte/mensaje.svg" width="609.49" height="812.65"/>
    </CapaAfiche>
  </>
}
