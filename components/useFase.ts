import { useEffect, useState } from 'react'
import type { Estado, Vista } from '../lib/evento'

export function useFase(inicial: Estado, vista: Vista) {
  const [estado, guardar] = useState(inicial)
  useEffect(() => {
    let activo = true
    let solicitud: AbortController | null = null
    let temporizador: ReturnType<typeof setTimeout>
    const url = '/api/fase' + (vista ? '?vista=' + vista : '')

    async function revisar() {
      if (!activo || solicitud) return
      clearTimeout(temporizador)
      const controlador = new AbortController()
      solicitud = controlador
      const limite = setTimeout(() => controlador.abort(), 8000)
      let espera = 3000
      const inicio = performance.now()
      try {
        const respuesta = await fetch(url, {
          cache: 'no-store',
          signal: controlador.signal
        })
        if (!respuesta.ok) throw new Error('Reintentar')
        const actual: Estado = await respuesta.json()
        if (activo) guardar(actual)
        espera = Math.max(50, actual.revisarEn - (performance.now() - inicio))
      } catch {
        // Conserva la última fase confirmada y reintenta al recuperar conexión.
      } finally {
        clearTimeout(limite)
        solicitud = null
        if (activo) temporizador = setTimeout(revisar, espera)
      }
    }
    function alVolver() { if (!document.hidden) void revisar() }
    void revisar()
    document.addEventListener('visibilitychange', alVolver)
    window.addEventListener('pageshow', alVolver)
    window.addEventListener('online', revisar)
    return () => {
      activo = false
      solicitud?.abort()
      clearTimeout(temporizador)
      document.removeEventListener('visibilitychange', alVolver)
      window.removeEventListener('pageshow', alVolver)
      window.removeEventListener('online', revisar)
    }
  }, [vista])
  return estado
}
