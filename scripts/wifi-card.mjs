// Makes a printable Wi-Fi QR card for the fridge: npm run wifi-card
// Asks for the password when you run it, so it's never saved in the repo.
// Writes wifi-card.local.html (gitignored, outside public/, so never deployed).
// Open it in a browser, print, cut out. Phone cameras scan it and join directly.
import { readFileSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import QRCode from 'qrcode'

const menu = JSON.parse(readFileSync('src/data/menu.json', 'utf8'))

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY })
let hideTyping = false
const write = rl._writeToOutput.bind(rl)
rl._writeToOutput = (s) => { if (!hideTyping) write(s) } // don't echo the password
const lines = rl[Symbol.asyncIterator]()
async function ask(question, { hidden = false } = {}) {
  process.stdout.write(question)
  hideTyping = hidden
  const { value = '' } = await lines.next()
  hideTyping = false
  if (hidden) console.log()
  return hidden ? value : value.trim()
}

const network = (await ask(`Network name (${menu.wifi.network}): `)) || menu.wifi.network
const password = await ask('Wi-Fi password (hidden): ', { hidden: true })
rl.close()
if (!password) { console.error('No password given, nothing written.'); process.exit(1) }

// Standard Wi-Fi QR format. These characters must be escaped with a backslash.
const esc = (s) => s.replace(/([\;,:"])/g, '\\$1')
const wifi = `WIFI:T:WPA;S:${esc(network)};P:${esc(password)};;`
const qr = await QRCode.toString(wifi, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#3a2a1f', light: '#0000' } })
const html = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

writeFileSync('wifi-card.local.html', `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><title>Wi-Fi card</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Klee+One&family=Patrick+Hand&family=Zen+Kaku+Gothic+New&display=swap">
<style>
  @page { size: A6; margin: 0; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e9dfcd; color: #3a2a1f; font-family: "Zen Kaku Gothic New", sans-serif; }
  .card { position: relative; width: 105mm; height: 148mm; box-sizing: border-box; padding: 14mm 10mm 10mm; background: #f6efe2; text-align: center; border: 1.5px dashed #6b5646; border-radius: 4px 9px 5px 8px; }
  .tape { position: absolute; top: -4mm; left: 50%; width: 40mm; height: 9mm; margin-left: -20mm; transform: rotate(-4deg); background: #2e6a4e; opacity: .82; clip-path: polygon(3% 0, 97% 4%, 100% 50%, 96% 100%, 2% 95%, 0 45%); }
  h1 { margin: 0; font: 400 15mm/1 "Caveat Brush", cursive; color: #d6452f; transform: rotate(-2deg); }
  .jp { margin: 1mm 0 5mm; font: 5mm "Klee One", serif; }
  .qr { width: 58mm; margin: 0 auto; padding: 4mm; border: 2px solid #3a2a1f; border-radius: 6px 3px 7px 4px; transform: rotate(1deg); }
  .qr svg { display: block; width: 100%; height: auto; }
  .how { margin: 5mm 0 3mm; font-size: 3.4mm; line-height: 1.6; }
  .fallback { font: 4.6mm "Patrick Hand", cursive; color: #6b5646; word-break: break-all; }
  @media print { body { background: none; } }
</style></head><body>
<div class="card">
  <span class="tape"></span>
  <h1>Wi-Fi</h1>
  <p class="jp">どうぞつないでください</p>
  <div class="qr">${qr}</div>
  <p class="how">Point your phone camera here to join.<br>カメラでQRコードを読み取ると、そのままつながります。</p>
  <p class="fallback">${html(network)}<br>${html(password)}</p>
</div>
</body></html>
`)
console.log('Wrote wifi-card.local.html. Open it, print it, and keep it off GitHub.')
