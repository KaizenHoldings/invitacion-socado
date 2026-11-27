# Socado · Apertura en La Castellana

Invitación para compartir el 1 de diciembre de 2026. La ruta pública es `/`. El servidor activa los beneficios el **8 de diciembre de 2026 a las 20:00 de Caracas**, equivalente a las 00:00 UTC del 9 de diciembre. El ticket abre el pin de la Torre BNC. Durante la segunda fase incorpora «Ver mis beneficios».

**Operación del evento** · [Cambiar la hora en producción](#cambiar-la-hora-en-producción) · [Abrir almacenamiento de Vercel](https://vercel.com/d?title=Go+to+Storage&to=%2F%5Bteam%5D%2F~%2Fstores)

## Ejecutar en VS Code

Abre la carpeta que contiene este README y usa la terminal integrada con Node.js 24 y npm.

```sh
npm ci
npm run dev
```

Abre [la invitación local](http://localhost:3000/). El proyecto utiliza Next.js, TypeScript y fuentes locales. Los archivos maestros permanecen en `referencias/`. Los recursos que se sirven al navegador están en `public/`.

## Ensayar las fases

En desarrollo puedes abrir [la invitación](http://localhost:3000/?vista=invitacion) o [los beneficios](http://localhost:3000/?vista=beneficios). Para habilitar esos mismos parámetros en un despliegue de revisión, configura `HABILITAR_ENSAYO=1` en el entorno **Preview** antes de desplegar. Producción usa siempre el horario del servidor.

Para ensayar **el cambio con una pestaña abierta**, ejecuta este bloque de PowerShell en una segunda terminal de VS Code mientras corre `npm run dev`. Abre la ruta `/` sin parámetros. El reloj de ensayo comienza quince segundos antes del corte.

```powershell
$ensayo = [ordered]@{
  horaBeneficios = '20:30'
  ahoraInicial = '2026-12-08T20:29:45-04:00'
  inicioReal = [DateTimeOffset]::UtcNow.ToString('o')
}
[IO.File]::WriteAllText((Join-Path $PWD 'ensayo.local.json'), ($ensayo | ConvertTo-Json))
```

Edita y guarda `horaBeneficios` en ese archivo para probar un adelanto o una postergación. Para mantener un instante fijo, elimina la propiedad `inicioReal`. Para volver al reloj habitual, retira `ensayo.local.json`. El simulador es local y el archivo está excluido de Git.

## Publicar en Vercel

1. Sube el proyecto al repositorio del equipo, incluido `package-lock.json`. En Vercel elige **Add New → Project**, importa el repositorio y selecciona la carpeta que contiene `package.json` como raíz. Usa el preset **Next.js**, Node.js **24.x** y los comandos de compilación predeterminados.
2. En el proyecto abre **Storage → Create Storage → Global Config → Continue**. Crea el almacén `socado-invitacion`. En **Items** guarda el objeto de configuración de abajo. Comprueba en **Projects** que el almacén esté conectado al proyecto y en **Settings → Environment Variables** que exista `GLOBAL_CONFIG` para **Production**. La aplicación también reconoce la variable anterior `EDGE_CONFIG`. La conexión es privada del servidor. [Guía de Global Config](https://vercel.com/docs/global-config/get-started)
3. En **Settings → Domains → Add Domain**, introduce el subdominio confirmado. En el proveedor DNS crea el CNAME del subdominio con el destino exacto indicado por Vercel. Espera a que el dominio quede validado y con HTTPS activo. [Guía de dominios](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
4. En **Settings → Environment Variables** define `SITE_ORIGIN` para **Production** con el origen definitivo, incluido `https://`. Este valor se usa al compartir la invitación. Despliega con las variables ya conectadas, o haz **Redeploy** si el primer despliegue las precedió.
5. Antes de la distribución del 1/12, abre la raíz HTTPS del subdominio desde un móvil y una ventana privada. Comprueba el ticket, el pin y la vista previa al compartir. Esa misma URL sirve para el 8/12.

```json
{
  "horaBeneficios": "20:00"
}
```

### Cambiar la hora en producción

Abre **Vercel → proyecto → Storage → socado-invitacion → Items**. Guarda **esa pantalla** en favoritos como **Socado · Hora de beneficios** con Ctrl+D o Cmd+D. El acceso queda asociado al almacén real del equipo. [Abrir Storage](https://vercel.com/d?title=Go+to+Storage&to=%2F%5Bteam%5D%2F~%2Fstores)

Edita el valor de `horaBeneficios` en formato de 24 horas, por ejemplo `"20:30"`, y pulsa **Save**. El cambio se aplica al 8 de diciembre en Venezuela y se publica sin recompilar. El reloj del teléfono y su zona horaria son independientes del cálculo.

Una pestaña abierta consulta al servidor al llegar al corte, al volver al primer plano y al recuperar conexión. También comprueba la configuración cada 30 segundos. Una edición se refleja al propagarse en Vercel y llegar la siguiente consulta. Si se pospone un corte ya alcanzado, la página vuelve a la invitación hasta la nueva hora. Ante un fallo de lectura, una pestaña abierta conserva la última fase confirmada y reintenta cada tres segundos. Una primera visita muestra la invitación mientras se recupera la lectura.

## Contenido editable

| Dato | Dónde se cambia |
| --- | --- |
| Hora operativa | Vercel Global Config, clave `horaBeneficios` |
| Fecha del evento, hora local predeterminada, dirección, Maps y URL de Workclub | `lib/evento.ts` |
| URL definitiva de Workclub | Campo `evento.workclub` en `lib/evento.ts`. El valor inicial es la IP suministrada por el equipo. Desplegar tras editar. |
| Subdominio definitivo | Vercel **Settings → Domains** y variable `SITE_ORIGIN` |
| Arte y comparación visual | `referencias/`, `public/arte/` y `components/Afiche.tsx` |

## Compilar y probar

```sh
npx playwright install chromium
npm run build
npm test
```

Las pruebas levantan la compilación de producción en el puerto 3198 con un reloj aislado. Para abrir manualmente esa compilación con el reloj habitual, usa `npm start`.

La suite verifica capturas a 320, 390 y 430 px, comparación de píxeles con el original por encima del ticket, movimiento reducido, orden de aparición, escritorio y paisaje. También prueba HTML inicial y caché, el segundo anterior y el instante exacto del corte, la actualización de una sesión abierta, los beneficios y sus enlaces. El navegador de pruebas usa la zona horaria de Tokio.

Las capturas de cada ejecución quedan en `test-results/`. En la comparación conservada abajo, el PNG maestro está a la izquierda y la invitación a la derecha. La placa horaria de la izquierda pertenece al material interno de referencia.

![Afiche original e invitación digital comparados a 390 píxeles de ancho](docs/comparacion-390.png)

La compilación, las pruebas de navegador y los enlaces se verificaron localmente. La conexión del almacén real, el DNS y la publicación bajo el subdominio corresponden al despliegue del equipo.
