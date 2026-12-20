// Tangkap galeri sprite ke PNG memakai Electron.
// Jalankan: electron scripts/shot.mjs keluaran.png "?zoom&show=moods" (ELECTRON_RUN_AS_NODE harus tidak diset)
import { app, BrowserWindow } from 'electron'
import { appendFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const log = (...a) =>
  appendFileSync('shot.log', a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ') + '\n')

app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: true, x: 20, y: 20, width: 1000, height: 1100 })
  win.webContents.on('console-message', (...a) => log('[renderer]', a.slice(1).map(String)))
  await win.loadFile(join(process.cwd(), 'out/renderer/sheet.html'), { search: process.argv[3] || '' })
  for (let i = 0; i < 80 && win.getTitle() !== 'ready'; i++) await new Promise((r) => setTimeout(r, 100))
  await new Promise((r) => setTimeout(r, 600))
  const img = await win.webContents.capturePage()
  writeFileSync(process.argv[2] || 'sheet.png', img.toPNG())
  app.quit()
})
