import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { ACTION_DEFS, ACTIONS, resolveFrames, type Action } from '@core/actions'
import { composeFrame } from '@core/compose'
import { faceLayers, MOODS, type Mood } from '@core/face'
import { GRID } from '@core/pixelart'
import { loadAssets, type Assets } from './sprite'

/** Galeri semua mood dan aksi (untuk pemeriksaan visual & dokumentasi). `?zoom` = potong ke wajah. */
const zoom = location.search.includes('zoom')
const mode = new URLSearchParams(location.search).get('show') ?? 'all'

function Cell({ label, assets, mood, action }: { label: string; assets: Assets; mood: Mood; action?: Action }) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!
    const img = ctx.createImageData(GRID, GRID)
    const def = action ? ACTION_DEFS[action] : null
    const frames = def ? resolveFrames(def, assets.layers) : null
    composeFrame(assets.base, img.data, [
      ...faceLayers(mood, { talking: false, blinking: !!def?.forceBlink }),
      ...(frames ? frames[0] : [])
    ])
    ctx.putImageData(img, 0, 0)
  }, [assets, mood, action])
  const size = zoom ? 768 : 192
  const box = zoom ? { width: 320, height: 256, overflow: 'hidden' as const, position: 'relative' as const } : {}
  const off = zoom ? { position: 'absolute' as const, left: -216, top: -216 } : {}
  return (
    <figure style={{ margin: 0, textAlign: 'center', fontSize: 12 }}>
      <div style={{ ...box, background: '#26170e' }}>
        <canvas ref={ref} width={GRID} height={GRID} style={{ width: size, height: size, imageRendering: 'pixelated', ...off }} />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}

loadAssets().then((assets) => {
  const cols = zoom ? 3 : 5
  const cell = zoom ? 320 : 192
  createRoot(document.getElementById('root')!).render(
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 8 }}>
      {mode !== 'actions' && MOODS.map((m) => <Cell key={m} label={m} assets={assets} mood={m} />)}
      {mode !== 'moods' && ACTIONS.map((a) => <Cell key={a} label={`aksi: ${a}`} assets={assets} mood="neutral" action={a} />)}
    </div>
  )
  document.title = 'ready'
})
