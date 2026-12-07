import { test, expect } from '@playwright/test'
import { mkdir, writeFile, rename } from 'node:fs/promises'
import sharp from 'sharp'
import { evento } from '../lib/evento'

async function reloj(ahoraInicial: string, horaBeneficios?: string, avanzar = false) {
  await mkdir('test-results', { recursive: true })
  const ruta = 'test-results/reloj.json'
  await writeFile(ruta + '.tmp', JSON.stringify({
    ahoraInicial, horaBeneficios, inicioReal: avanzar ? new Date().toISOString() : undefined
  }))
  await rename(ruta + '.tmp', ruta)
}

test.beforeEach(async () => { await reloj('2026-12-01T12:00:00-04:00') })

for (const ancho of [320, 390, 430]) {
  test('Afiche y ticket a ' + ancho + ' px', async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 844 })
    const errores: Error[] = []
    page.on('pageerror', e => errores.push(e))
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator('.rotulo tspan')).toHaveText(['un nuevo lugar', 'de encuentro'])
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Socado · un nuevo lugar de encuentro')
    await expect(page.getByRole('link', { name: /Abrir en Google Maps/ })).toHaveAttribute('href', 'https://maps.app.goo.gl/HyTpspYDvZEJmTQE8')
    await expect(page.locator('body')).not.toContainText(/7:00|17:30|hot desk|café gratis/i)
    const afiche = (await page.locator('.afiche').boundingBox())!
    const ticket = (await page.locator('.ticket').boundingBox())!
    expect(ticket.y).toBeCloseTo(afiche.y + ancho * .996, 0)
    expect(ticket.x).toBeGreaterThan(afiche.x + 6)
    expect(ticket.y + ticket.height).toBeLessThan(afiche.y + afiche.height - 6)
    expect(await page.locator('.entrada').evaluate(e => e.scrollWidth <= e.clientWidth)).toBeTruthy()
    await expect(page.locator('.altura')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.ticket')).toHaveCSS('animation-name', 'none')
    const captura = await page.locator('.afiche').screenshot({path: 'test-results/afiche-' + ancho + '.png'})
    const alto = Math.floor(ancho * .94)
    const region = { left: 0, top: 0, width: ancho, height: alto }
    const original = await sharp('referencias/invitacion-original.png').resize({width: ancho}).extract(region).removeAlpha().raw().toBuffer()
    const actual = await sharp(captura).extract(region).removeAlpha().raw().toBuffer()
    // El rótulo cambió respecto al PNG maestro de 750 px de ancho.
    const escala = ancho / 750
    const izquierda = Math.floor(175 * escala)
    const derecha = Math.ceil(417 * escala)
    const arriba = Math.floor(218 * escala)
    const abajo = Math.ceil(336 * escala)
    let suma = 0
    let canales = 0
    for (let i = 0; i < actual.length; i++) {
      const pixel = Math.floor(i / 3)
      const x = pixel % ancho
      const y = Math.floor(pixel / ancho)
      if (x >= izquierda && x < derecha && y >= arriba && y < abajo) continue
      suma += Math.abs(actual[i] - original[i])
      canales++
    }
    const diferencia = suma / canales
    expect(diferencia).toBeLessThan(5)
    expect(errores).toEqual([])
  })
}

test('El ticket admite texto ampliado y abre el pin desde el móvil', async ({page, context}) => {
  await page.setViewportSize({width: 320, height: 568})
  await page.goto('/')
  await page.addStyleTag({content: 'html { font-size: 200% }'})
  const entrada = page.getByRole('link', {name: /Abrir en Google Maps/})
  expect(await entrada.evaluate(e => e.scrollWidth <= e.clientWidth)).toBeTruthy()
  await context.route('https://maps.app.goo.gl/**', route => route.fulfill({body: 'Maps'}))
  const ventana = page.waitForEvent('popup')
  await entrada.click()
  await expect(await ventana).toHaveURL('https://maps.app.goo.gl/HyTpspYDvZEJmTQE8')
})

test('El mapa vectorial cubre los bordes superior e inferior en móviles altos', async ({page, request}) => {
  const respuesta = await request.get('/arte/mapa.svg')
  expect(respuesta.ok()).toBeTruthy()
  const svg = await respuesta.text()
  expect(svg).toContain('<path')
  expect(svg).not.toMatch(/<image\b|data:image/i)

  for (const [width, height] of [[390, 844], [320, 960]]) {
    await page.setViewportSize({width, height})
    await page.goto('/')
    const captura = await page.screenshot()
    const franja = 48
    for (const top of [0, height - franja]) {
      const pixeles = await sharp(captura).extract({left: 0, top, width, height: franja})
        .removeAlpha().raw().toBuffer()
      // El canal verde del azul de fondo vale 53. Las calles tienen trazos más claros.
      const trazos = pixeles.filter((valor, i) => i % 3 === 1 && valor > 62)
      expect(trazos.length).toBeGreaterThan(width * franja * .01)
    }
  }
})

test('La torre abre el mismo pin del ticket y respeta el movimiento reducido', async ({browser, baseURL}) => {
  const context = await browser.newContext({
    baseURL, viewport: {width: 390, height: 844}, hasTouch: true, reducedMotion: 'reduce'
  })
  try {
    await context.route('https://maps.app.goo.gl/**', route => route.fulfill({body: 'Maps'}))
    const page = await context.newPage()
    await page.goto('/')
    const torre = page.getByRole('link', {name: 'Torre BNC en Google Maps'})
    const destino = await page.locator('.entrada').getAttribute('href')
    await expect(torre).toHaveAttribute('href', destino!)
    const halo = torre.locator('.torre-halo')
    await expect(halo).toHaveCSS('animation-name', 'none')
    await page.keyboard.press('Tab')
    await expect(torre).toBeFocused()
    const teclado = page.waitForEvent('popup')
    await page.keyboard.press('Enter')
    await expect(await teclado).toHaveURL(destino!)
    const toque = page.waitForEvent('popup')
    await torre.locator('.torre-silueta').tap()
    await expect(await toque).toHaveURL(destino!)
    await page.emulateMedia({reducedMotion: 'no-preference'})
    await torre.evaluate(enlace => (enlace as unknown as SVGAElement).blur())
    await page.mouse.move(2, 2)
    await expect(halo).toHaveCSS('animation-name', 'none')
  } finally {
    await context.close()
  }
})

test('Corte inclusivo en Caracas, HTML del servidor y caché', async ({request}) => {
  for (const [iso, abierto] of [
    ['2026-12-08T17:29:59-04:00', false],
    ['2026-12-08T17:30:00-04:00', true]
  ] as const) {
    await reloj(iso)
    const html = await request.get('/?vista=beneficios')
    expect((await html.text()).includes('1 día de hot desk.')).toBe(abierto)
    expect(html.headers()['cache-control']).toContain('no-store')
    const api = await request.get('/api/fase')
    expect(Boolean((await api.json()).beneficios)).toBe(abierto)
    expect(api.headers()['cache-control']).toContain('no-store')
  }
})

test('La sesión abierta cruza el nuevo corte y puede consultar sus beneficios', async ({page}) => {
  await reloj('2026-12-08T17:29:57-04:00', undefined, true)
  await page.goto('/')
  await expect(page.getByRole('link', {name:'Ver mis beneficios'})).toHaveCount(0)
  await page.evaluate(() => { document.documentElement.dataset.sesion = 'abierta' })
  const ver = page.getByRole('link', {name:'Ver mis beneficios'})
  await expect(ver).toBeVisible({timeout: 6000})
  expect((await ver.boundingBox())?.height).toBeLessThan(44)
  expect(await page.locator('html').getAttribute('data-sesion')).toBe('abierta')
  await ver.click()
  await expect(page.getByRole('heading', {name:'Tus beneficios'})).toBeInViewport()
  const grupos = page.locator('#beneficios article')
  await expect(grupos.nth(0).getByRole('heading', {name: 'Socado Café'})).toBeVisible()
  await expect(grupos.nth(0).getByRole('listitem')).toHaveCount(2)
  await expect(grupos.nth(0).getByRole('link', {name: 'Conoce Socado Café'})).toHaveAttribute('href', 'https://socadocafe.com/')
  await expect(grupos.nth(1).getByRole('listitem')).toHaveCount(3)
  await expect(grupos.nth(1).getByRole('heading', {name: 'Workclub'}).locator('img')).toHaveAttribute('src', '/arte/workclub.svg')
  await expect(grupos.nth(1).getByText('Proximamente en enero 2027 podrás acceder a estos beneficios', {exact: true})).toBeVisible()
  await expect(page.getByRole('link', {name: 'Conoce Workclub'})).toHaveAttribute('href', evento.workclub)
  await expect(page.locator('.delivery-beneficio')).toHaveCount(0)
})

test('Ajustar la hora se refleja solo y también al volver a la página o a la red', async ({page}) => {
  await reloj('2026-12-08T19:12:00-04:00', '19:00')
  await page.goto('/')
  const seccion = page.locator('#beneficios')
  await expect(seccion).toBeVisible()
  await reloj('2026-12-08T19:12:00-04:00', '19:30')
  await expect(seccion).toHaveCount(0, {timeout: 34_000})
  await reloj('2026-12-08T19:30:00-04:00', '19:30')
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await expect(seccion).toBeVisible()
  await reloj('2026-12-08T19:12:00-04:00', '19:30')
  await page.evaluate(() => window.dispatchEvent(new Event('online')))
  await expect(seccion).toHaveCount(0)
})

test('La torre se revela desde la base en móvil y el ticket aparece si falla la descarga', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({reducedMotion:'no-preference'})
  let liberar = () => {}
  const descarga = new Promise<void>(resolve => { liberar = resolve })
  await page.route('**/arte/torre.webp', async route => {
    await descarga
    await route.continue()
  })
  try {
    await page.goto('/', {waitUntil:'domcontentloaded'})
    await expect(page.locator('html')).toHaveAttribute('data-entrada-afiche', 'cargando')
    await expect(page.locator('.ticket')).toBeHidden()
  } finally {
    liberar()
  }
  await expect(page.locator('html')).toHaveAttribute('data-entrada-afiche', 'lista')
  await expect(page.locator('.cortina-torre')).toHaveCSS('animation-name', 'subir-cortina')
  await expect(page.locator('.altura')).toHaveCSS('animation-name', 'anclar-torre')
  await expect(page.locator('.torre-halo')).toHaveCSS('animation-name', 'none')

  const cuadros = await page.evaluate(() => {
    const marco = document.querySelector('.marco-torre')!.getBoundingClientRect()
    const cortina = document.querySelector('.cortina-torre')!
    const torre = document.querySelector('.altura')!
    const animaciones = document.getAnimations()
    const duracion = cortina.getAnimations()[0].effect!.getTiming()
    const inicio = duracion.delay!
    return [inicio - 1, inicio + Number(duracion.duration) / 2, inicio + Number(duracion.duration) + 1]
      .map(tiempo => {
        for (const animacion of animaciones) {
          animacion.pause()
          animacion.currentTime = tiempo
        }
        return {
          recorte: (cortina.getBoundingClientRect().top - marco.top) / marco.height,
          torre: torre.getBoundingClientRect().top - marco.top,
          logo: getComputedStyle(document.querySelector('.logo')!).opacity,
          rotulo: getComputedStyle(document.querySelector('.rotulo')!).opacity,
          mensaje: getComputedStyle(document.querySelector('.mensaje')!).opacity,
        }
      })
  })
  expect(cuadros[0].recorte).toBeCloseTo(1, 2)
  expect(cuadros[1].recorte).toBeGreaterThan(0)
  expect(cuadros[1].recorte).toBeLessThan(1)
  expect(cuadros[2].recorte).toBeCloseTo(0, 2)
  expect(cuadros[1].torre).toBeCloseTo(0, 1)
  expect(cuadros[1]).toMatchObject({logo: '1', rotulo: '1', mensaje: '0'})

  await page.unroute('**/arte/torre.webp')
  await page.route('**/arte/torre.webp', route => route.abort())
  await page.reload()
  await expect(page.locator('html')).not.toHaveAttribute('data-entrada-afiche')
  await expect(page.locator('.ticket')).toBeVisible()

  await expect(page.locator('.cortina-torre')).toHaveCSS('animation-name', 'none')
})

test('Orden de entrada, escritorio y paisaje', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-entrada-afiche', 'lista')
  await expect(page.locator('.torre-halo')).toHaveCSS('animation-name', 'pulso-torre')
  const tiempos = await page.evaluate(() => ['.logo','.rotulo','.altura','.mensaje','.ticket'].map(sel => {
    const estilo = getComputedStyle(document.querySelector(sel)!)
    return [parseFloat(estilo.animationDelay), parseFloat(estilo.animationDuration)]
  }))
  expect(tiempos[0][0]).toBe(0)
  for (const [i, [inicio, duracion]] of tiempos.entries()) {
    expect(duracion).toBeGreaterThan(0)
    if (i > 0) {
      expect(inicio).toBeGreaterThan(tiempos[i - 1][0])
      expect(inicio).toBeCloseTo(tiempos[i - 1][0] + tiempos[i - 1][1], 3)
    }
  }
  for (const [width,height] of [[1366,768],[844,390]]) {
    await page.setViewportSize({width,height})
    const art = (await page.locator('.arte').boundingBox())!
    expect(art.width / art.height).toBeCloseTo(609.49 / 812.65, 3)
    expect(art.x).toBeCloseTo((width-art.width)/2, 0)
    await page.locator('.entrada').scrollIntoViewIfNeeded()
    await expect(page.locator('.entrada')).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
  }
})
