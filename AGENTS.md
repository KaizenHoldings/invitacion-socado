# Encargo para Codex

Construye una invitación digital de Socado para la apertura de la sede en la Torre BNC de La Castellana, Caracas. El equipo trabajará en VS Code y publicará en Vercel bajo su propio subdominio.

## Antes de escribir código

1. Abre visualmente `referencias/invitacion-original.png`. Es una exportación del SVG recibido, incluida para comparar la composición. Inspecciona también `referencias/invitacion-original.svg`, el arte maestro.
2. Lee `docs/01-direccion-de-arte.md`, `docs/02-evento-y-enlaces.md` y `docs/03-desarrollo-y-entrega.md`.
3. Crea la aplicación en esta misma raíz. Conserva los materiales de contexto como referencia de trabajo.

## Qué está decidido

- La primera vista es el afiche de la invitación física. Conserva la distribución, proporciones, encuadre, azul de fondo, trazos, logo, tipografía y texto del original.
- La adaptación solicitada es un ticket interactivo **superpuesto dentro del mapa, en su parte inferior**. Sustituye el bloque impreso de fecha, lugar y hora. El ticket contiene fecha, sede, dirección y acceso a Google Maps. La hora de las tandas es privada.
- Sin navbar ni footer en las dos fases. Tampoco habrá una pantalla de bienvenida que haya que cerrar para ver la invitación.
- La entrada cuenta una sola secuencia: calles → torre → logo → mensaje y ticket. Al terminar debe verse la composición de referencia.
- Se comparte una única URL. El 8 de diciembre de 2026 a las 19:00 de Venezuela se activan los beneficios. El equipo debe poder ajustar rápidamente esa hora.
- La web de Socado complementa la dirección de marca de la fase de beneficios. El afiche determina el diseño de la invitación.

## Cómo juzgar el resultado

El primer criterio es visual: en una captura móvil deben reconocerse de inmediato la posición del logo, «save the date», la torre, la plaza y el mensaje. La diferencia visible prevista es el ticket inferior. El segundo criterio es operativo: al llegar la hora, la misma URL cambia de fase incluso para quien dejó abierta la invitación.

Elige las herramientas con criterio. Next.js y TypeScript son un buen punto de partida para Vercel. La fidelidad al afiche y el comportamiento de la publicación importan más que la elección de librería.
