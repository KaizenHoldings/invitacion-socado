import type { NextApiRequest, NextApiResponse } from 'next'
import { estadoActual, sinCache, vistaDeEnsayo } from '../../lib/horario'

export default async function fase(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', sinCache)
  try {
    res.status(200).json(await estadoActual(vistaDeEnsayo(req.query.vista)))
  } catch {
    res.status(503).json({ error: 'No se pudo consultar la fase.' })
  }
}
