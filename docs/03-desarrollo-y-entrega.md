# Desarrollo, operación y comprobación

## Enfoque sugerido

Para un proyecto nuevo, considera Next.js App Router y TypeScript. Renderiza el contenido público de la fase vigente en el servidor y reserva el JavaScript del cliente para la animación, el ticket y la actualización de una sesión abierta. SVG, máscaras y CSS pueden resolver la mayor parte del movimiento. Añade una librería de animación si mejora el control de la secuencia. Escoge versiones compatibles y entrega el archivo de bloqueo del gestor de paquetes elegido.

## Control horario

- Usa una fecha con zona explícita. La referencia inicial es `2026-12-08T20:00:00-04:00`, equivalente a `2026-12-09T00:00:00Z`. El servidor decide qué fase corresponde.
- Ofrece una configuración central fácil de encontrar. Para el cambio en vivo se sugiere Vercel Global Config (antes Edge Config), con la clave editable `horaBeneficios` y el valor inicial `"20:00"`. Documenta el camino exacto en el dashboard y cómo guardar su enlace en favoritos. El horario no debe depender de recompilar la aplicación el día del evento.
- Permite ejecutar y probar en VS Code con un valor local por defecto. Documenta la conexión inicial necesaria en Vercel para editar en vivo y las variables de entorno correspondientes. Mantén las credenciales en el servidor.
- Evita que una respuesta almacenada en caché prolongue la intriga después de la hora. Una pestaña abierta debe revalidar al llegar al corte, al regresar de segundo plano y al recuperar la conexión. Un ajuste manual de la hora debe reflejarse en las sesiones abiertas.
- En local o en un despliegue de ensayo, da al equipo una forma de alternar entre ambas fases sin modificar el reloj del dispositivo. Los controles de ensayo pertenecen al entorno de revisión.

## Comprobaciones antes de entregar

| Prueba | Resultado esperado |
| --- | --- |
| Capturas de la primera fase a 320, 390 y 430 px de ancho | El arte conserva su composición; el ticket queda sobre el mapa inferior, el texto se lee sin zoom y se puede abrir Maps. |
| Escritorio y paisaje | El afiche mantiene proporciones y el contenido sigue accesible por scroll. |
| Primer acceso y movimiento reducido | La secuencia respeta el orden pactado. Con movimiento reducido, el afiche completo está disponible inmediatamente. |
| Invitación enviada el 1/12 | Se ven mensaje, fecha, dirección y enlace. La hora de la tanda y los beneficios futuros no aparecen en la interfaz, textos accesibles ni vista previa al compartir. |
| 8/12, 19:59:59 y 20:00:00, hora de Caracas | La primera consulta recibe intriga y la segunda recibe beneficios, incluso desde un dispositivo en otra zona horaria. |
| Cambiar la hora a 20:30 en ensayo | La aplicación sigue el nuevo corte. Una pestaña abierta pasa a beneficios al llegar la nueva hora. |
| Beneficios y enlaces | Workclub presenta tres alternativas; Café presenta dos beneficios. Los enlaces abren sus destinos. |
| Producción | Compilación correcta, una única URL para el invitado y README con pasos reproducibles para el subdominio y la configuración de la hora. |

## Entrega esperada de la futura sesión de Codex

Entrega la aplicación, comandos para desarrollo y pruebas, una guía breve de publicación en Vercel y la instrucción exacta para cambiar la hora. Deja identificados los campos a actualizar cuando se confirme el subdominio público y la URL definitiva de Workclub. Distingue en tu entrega qué verificaste localmente y qué probaste en el despliegue real.
