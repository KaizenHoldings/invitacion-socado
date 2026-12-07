# Dirección de arte y movimiento

## Composición de la invitación

Trabaja con el artboard vertical original (`viewBox="0 0 609.49 812.65"`, proporción aproximada 3:4). El estado de reposo es el afiche adjunto. La siguiente guía localiza elementos ya dibujados en el archivo.

| Elemento | Relación espacial que debe conservarse |
| --- | --- |
| Plano de La Castellana | Ocupa toda la superficie. Mantén la trama de calles, manzanas, rotulación y la plaza circular. |
| Logo Socado blanco | Parte superior izquierda con su aire original. Es parte de la ilustración. |
| «save the date» | Sobre el mapa, a la izquierda de la torre. Conserva el tratamiento de «date» en su placa clara. |
| Torre BNC | Protagonista del centro-derecha. Mantén silueta, altura relativa, base y pin. |
| «Una nueva forma de vivir Socado está por llegar» | Debajo de la plaza, en el sector inferior izquierdo. Respeta el contraste de pesos del original. |
| Ticket digital | Dentro del tercio inferior, aprovechando el espacio del antiguo bloque de datos. Debe quedar mapa visible a su alrededor. |

En móvil, muestra la composición completa a lo ancho. Si la dirección o el tamaño de texto del usuario necesitan espacio, ajusta el ticket o prolonga ligeramente el mapa por abajo y permite scroll natural. El ticket debe permanecer anclado al afiche al desplazarse. En escritorio, centra la composición vertical y conserva su proporción. Puedes extender el color de fondo a los lados. Evita el recorte que produciría usar el afiche vertical como fondo panorámico con `cover`.

## Ticket superpuesto

Usa la fecha **08 · DIC · 2026**, **Torre BNC**, la dirección del brief y una acción legible **Abrir en Google Maps**. La idea de ticket puede expresarse con un troquel discreto o una división perforada. Su contraste y tamaño deben permitir leer y tocar el enlace con una mano. Ajusta su posición sobre el mapa sin tapar la torre, el mensaje ni el logo. Elimina en la versión pública la placa impresa completa, incluida la línea «7:00 p.m.» y su icono. La exportación de referencia conserva esa línea sólo para cotejar el arte de origen.

## Cómo trabajar el SVG

El archivo de Illustrator incluye imágenes incrustadas, grupos vectoriales, textos y objetos fuera del artboard. La primera imagen contiene el barrio y una torre tenue ya impresa. La segunda contiene una torre recortada con pin. El mapa no está organizado en un path por calle.

1. Trabaja a partir de una copia de producción. Conserva el original en referencias.
2. Separa el mapa, la torre, el logo, «save the date» y el mensaje manteniendo el sistema de coordenadas del artboard. Inspecciona las capas para evitar duplicar la silueta de la torre durante la animación.
3. Para construir las calles, anima máscaras siguiendo sus recorridos reales. Para elevar la torre, revela su ilustración desde la huella hasta la coronación. Cuida la nitidez de las líneas verticales durante el movimiento.
4. Sobre el mapa, revela en este orden el logo de Socado, «Un nuevo lugar de encuentro», la torre desde su base, «Una nueva forma de vivir Socado está por llegar» y el ticket.
5. Con movimiento reducido, muestra directamente el estado final. Usa nombres accesibles y texto semántico para que el mensaje y la ubicación se puedan leer con lector de pantalla.
6. Compara una captura final con el PNG de referencia a la misma escala. Comprueba que las únicas diferencias sustanciales sean el ticket, la omisión de la hora y las adaptaciones de legibilidad.

## Segunda fase

Conserva el afiche como identidad visual y el ticket en su posición inferior. Una adaptación posible es añadir **Ver mis beneficios** al ticket y revelar el detalle en una sección contigua accesible por scroll y por ese enlace. Presenta las alternativas de Workclub y los beneficios de Café como dos grupos legibles; la mecánica concreta queda a criterio de implementación.

La web de marca usa Raleway y Outfit. La paleta incluye azul Socado `#063547`, marfil `#f2eae6`, celeste `#5c8ea0` y terracota `#b45b38`. En el afiche manda el color propio de cada capa. Las fuentes disponibles están en `referencias/marca/`, con sus licencias.
