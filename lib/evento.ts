export const evento = {
  rotulo: ['un nuevo lugar', 'de encuentro'],
  fecha: '2026-12-08',
  zona: '-04:00',
  horaBeneficios: '17:30',
  direccion: ['Av. Blandín con San Felipe,', 'La Castellana, Caracas.'],
  maps: 'https://maps.app.goo.gl/HyTpspYDvZEJmTQE8',
  workclub: 'https://socadocafe.com/workclub'
}

export const beneficios = {
  trabajo: ['1 día de hot desk.', '2 horas de uso de salas.', '50% de descuento en la sala de eventos.'],
  cafe: ['1 café gratis.', '20% de descuento en almuerzos durante 3 meses.'],
  workclub: evento.workclub
}

export type Beneficios = typeof beneficios
export type Estado = { beneficios: Beneficios | null, revisarEn: number }
export type Vista = 'invitacion' | 'beneficios' | null
