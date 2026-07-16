// Captura una URL con el Chromium del sistema produciendo frames reales,
// para que las animaciones (motion/rAF) lleguen a su estado final antes del screenshot.
// Uso: node scripts/verify-shot.mjs <url> <salida.png> [espera-ms]
import puppeteer from 'puppeteer-core'

const [, , url, out, waitMs = '2000'] = process.argv
if (!url || !out) {
  console.error('Uso: node scripts/verify-shot.mjs <url> <salida.png> [espera-ms]')
  process.exit(1)
}

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
})
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 800 })
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
await page.goto(url, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, Number(waitMs)))
await page.screenshot({ path: out })
await browser.close()

if (errors.length) {
  console.error('Errores de consola/página:\n' + errors.join('\n'))
  process.exit(2)
}
console.log('OK ' + out)
