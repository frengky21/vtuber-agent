import { useEffect, useRef, useState } from 'react'
import { ACTION_DEFS, type Action } from '@core/actions'
import { composeFrame } from '@core/compose'
import { faceLayers, type Mood } from '@core/face'
import { GRID } from '@core/pixelart'
import { loadBase, SPRITE_SRC } from './sprite'

interface Props {
  mood: Mood
  action: Action | null
  speaking: boolean
  level: number
}


export function Avatar({ mood, action, speaking, level }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const baseRef = useRef<Uint8ClampedArray | null>(null)
  const [ready, setReady] = useState<'loading' | 'ok' | 'error'>('loading')
  const [blinking, setBlinking] = useState(false)
  const [mouthOpen, setMouthOpen] = useState(false)
  const [frame, setFrame] = useState(0)

  // Muat sprite sekali.
  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (cancelled) return
      baseRef.current = loadBase(img)
      setReady('ok')
    }
    img.onerror = () => !cancelled && setReady('error')
    img.src = SPRITE_SRC
    return () => {
      cancelled = true
    }
  }, [])

  // Kedip acak 2.5â€“5.5 dtk, sekali 140 ms. Timer dibersihkan saat unmount.
  useEffect(() => {
    let t1 = 0
    let t2 = 0
    const schedule = (): void => {
      t1 = window.setTimeout(() => {
        setBlinking(true)
        t2 = window.setTimeout(() => {
          setBlinking(false)
          schedule()
        }, 140)
      }, 2500 + Math.random() * 3000)
    }
    schedule()
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  // Mulut bergerak (buka/tutup) selama bicara.
  useEffect(() => {
    if (!speaking) {
      setMouthOpen(false)
      return
    }
    setMouthOpen(true)
    const id = window.setInterval(() => setMouthOpen((v) => !v), 130)
    return () => window.clearInterval(id)
  }, [speaking])

  // Siklus frame aksi (stop-motion).
  useEffect(() => {
    setFrame(0)
    if (!action) return
    const def = ACTION_DEFS[action]
    if (def.frames.length < 2) return
    const id = window.setInterval(() => setFrame((f) => (f + 1) % def.frames.length), 1000 / def.fps)
    return () => window.clearInterval(id)
  }, [action])

  // Gambar ulang saat state berubah.
  useEffect(() => {
    const base = baseRef.current
    const canvas = canvasRef.current
    if (ready !== 'ok' || !base || !canvas) return
    const def = action ? ACTION_DEFS[action] : null
    const layers = [
      ...faceLayers(mood, { talking: mouthOpen, blinking: blinking || !!def?.forceBlink }),
      ...(def ? def.frames[frame % def.frames.length] : [])
    ]
    const ctx = canvas.getContext('2d')!
    const img = ctx.createImageData(GRID, GRID)
    composeFrame(base, img.data, layers)
    ctx.putImageData(img, 0, 0)
  }, [ready, mood, action, frame, blinking, mouthOpen])

  const glow = speaking ? 0.35 + Math.min(level * 3, 0.65) : 0
  const motion = action ? ACTION_DEFS[action].motion : undefined

  return (
    <div
      className={`avatar ${speaking ? 'is-speaking' : 'is-idle'} ${motion ? `motion-${motion}` : ''}`}
      style={{ ['--glow' as string]: glow }}
      role="img"
      aria-label={`Ninite, mood ${mood}${speaking ? ', sedang bicara' : ''}`}
    >
      {ready === 'loading' && <div className="skeleton avatar-skeleton" aria-hidden="true" />}
      {ready === 'error' && <p className="avatar-error">Sprite gagal dimuat.</p>}
      <canvas ref={canvasRef} width={GRID} height={GRID} className="avatar-canvas" hidden={ready !== 'ok'} />
    </div>
  )
}
