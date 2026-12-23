/* Imagen de vista previa al compartir (1200×630), compuesta con las piezas del hero.
   Uso, con `npm run dev` en marcha:  BASE=http://localhost:5173/ node scripts/og-image.mjs
   Si cambia el diseño, cambiar también el nombre del archivo (aquí y en index.html):
   WhatsApp y Facebook guardan la imagen anterior por su dirección. */
import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://localhost:5173/'
const OUT = 'public/og-catalogo-2026.jpg'

const browser = await chromium.launch({ channel: process.env.CHANNEL ?? 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(BASE, { waitUntil: 'networkidle' })
// Reemplaza la página por la composición, conservando las fuentes del sitio
await page.evaluate(async () => {
  const logo = await (await fetch('/src/assets/icons/logo.svg?raw')).text().then((t) => {
    const raw = t.match(/export default ("[\s\S]*")/)
    return raw ? JSON.parse(raw[1]) : t
  })
  const css = document.createElement('style')
  css.textContent = `
    html, body { margin: 0 !important; zoom: 1 !important; overflow: hidden; }
    .og { position: fixed; inset: 0; z-index: 99999; width: 1200px; height: 630px; overflow: hidden;
      background: radial-gradient(520px 420px at 830px 250px, #1b2438 0%, transparent 100%),
        radial-gradient(700px 500px at 120px 0, #16203a 0%, transparent 100%), #03070f; }
    .og > * { position: absolute; }
    .og img { left: 588px; top: 14px; width: 616px; height: 616px; }
    .og svg { left: 64px; top: 62px; width: 230px; height: auto; }
    .og p { left: 66px; top: 214px; margin: 0; font: 600 23px Montserrat; letter-spacing: 3.2px; color: #d0a45c; white-space: nowrap; }
    .og h1 { left: 62px; top: 262px; margin: 0; font: 700 68px/1.12 'Playfair Display'; letter-spacing: -1.4px; color: #faf6ee; white-space: nowrap; }
    .og span { left: 66px; top: 452px; font: 500 25px/1.45 Montserrat; color: #e3e7ee; }`
  const og = document.createElement('div')
  og.className = 'og'
  og.innerHTML = `<img src="/img/hero-piezas.webp">${logo}
    <p>COLECCIÓN INSTITUCIONAL · 2026</p>
    <h1>Lo que se construye<br>merece permanecer.</h1>
    <span>Medallas, pines, portadiplomas<br>y Biblioteca Goberna</span>`
  document.body.replaceChildren(og)
  document.head.append(css)
  await og.querySelector('img').decode()
  await Promise.all(['600 23px Montserrat', '500 25px Montserrat', "700 68px 'Playfair Display'"].map((f) => document.fonts.load(f)))
})
await page.screenshot({ path: OUT, type: 'jpeg', quality: 88 })
await browser.close()
console.log(OUT)
