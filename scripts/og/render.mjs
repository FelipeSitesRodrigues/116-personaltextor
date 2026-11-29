// Imagem de compartilhamento (WhatsApp, Instagram): renderiza scripts/og/og.html em 1200x630.
// node scripts/og/render.mjs
import puppeteer from 'puppeteer-core'
import sharp from 'sharp'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'
const aqui = path.dirname(fileURLToPath(import.meta.url))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] })
const p = await b.newPage()
await p.setViewport({ width: 1200, height: 630 })
await p.goto(pathToFileURL(path.join(aqui, 'og.html')).href, { waitUntil: 'networkidle0' })
await p.evaluate(() => document.fonts.ready)
const png = await p.screenshot({ type: 'png' })
await b.close()
const saida = path.join(aqui, '../../src/assets/img/og.jpg')
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(saida)
console.log('ok', saida)
