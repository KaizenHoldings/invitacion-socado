import { readFile } from 'node:fs/promises'
import { createClient } from '@vercel/global-config'
import { beneficios, evento, type Estado, type Vista } from './evento'

const conexion = process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG
const config = conexion ? createClient(conexion, { cache: 'no-store' }) : null
const intervalo = 30_000

export function vistaDeEnsayo(valor: unknown): Vista {
  const permitido = process.env.NODE_ENV === 'development' ||
    (process.env.VERCEL_ENV === 'preview' && process.env.HABILITAR_ENSAYO === '1')
  return permitido && (valor === 'invitacion' || valor === 'beneficios') ? valor : null
}

type Ensayo = { horaBeneficios?: string, ahoraInicial?: string, inicioReal?: string }

async function leerEnsayo(): Promise<Ensayo> {
  // En Vercel el reloj siempre es el del servidor.
  const prueba = process.env.SOCADO_PRUEBAS === '1'
  if (process.env.VERCEL || (process.env.NODE_ENV !== 'development' && !prueba)) return {}
  try {
    return JSON.parse(await readFile(prueba ? 'test-results/reloj.json' : 'ensayo.local.json', 'utf8'))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return {}
    throw error
  }
}

export async function estadoActual(vista: Vista): Promise<Estado> {
  if (vista) return { beneficios: vista === 'beneficios' ? beneficios : null, revisarEn: intervalo }
  const ensayo = await leerEnsayo()
  const hora = ensayo.horaBeneficios ?? (config ? await config.get<string>('horaBeneficios') : evento.horaBeneficios)
  if (typeof hora !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) {
    throw new Error('horaBeneficios requiere una hora válida en formato HH:mm.')
  }
  const corte = Date.parse(evento.fecha + 'T' + hora + ':00' + evento.zona)
  let ahora = Date.now()
  if (ensayo.ahoraInicial) {
    const transcurrido = ensayo.inicioReal ? ahora - Date.parse(ensayo.inicioReal) : 0
    ahora = Date.parse(ensayo.ahoraInicial) + transcurrido
    if (!Number.isFinite(ahora)) throw new Error('El reloj de ensayo requiere fechas ISO válidas.')
  }
  return {
    beneficios: ahora >= corte ? beneficios : null,
    revisarEn: ahora >= corte ? intervalo : Math.min(intervalo, corte - ahora)
  }
}

export const sinCache = 'private, no-store, max-age=0, must-revalidate'
