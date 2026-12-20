import { useEffect, useRef, useState } from 'react'
import { chromaKeyGreen } from '@core/chroma'
import type { Action, Mood } from '@core/types'

interface Props {
  mood: Mood
  action: Action | null
  speaking: boolean
  level: number
}

const SPRITE_SRC = './sprites/ninite-base.jpg'

/** Memuat sprite, menghapus latar chroma, lalu menggambar tajam (tanpa smoothing) ke canvas. */
function useSpriteCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const [ready, setReady] = useState<'loading' | 'ok' | 'error'>('loading')
  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (cancelled) return
      const c = canvasRef.current
      const ctx = c?.getContext('2d', { willReadFrequently: true })
      if (!c || !ctx) return
      // Turunkan ke grid 96px agar benar-benar berpiksel tegas.
      const grid = 96
      c.width = grid
      c.height = grid
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(img, 0, 0, grid, grid)
      const frame = ctx.getImageData(0, 0, grid, grid)
      chromaKeyGreen(frame.data)
      ctx.putImageData(frame, 0, 0)
      setReady('ok')
    }
    img.onerror = () => !cancelled && setReady('error')
    img.src = SPRITE_SRC
    return () => {
      cancelled = true
    }
  }, [canvasRef])
  return ready
}

export function Avatar({ mood, action, speaking, level }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ready = useSpriteCanvas(canvasRef)
  const glow = speaking ? 0.35 + Math.min(level * 3, 0.65) : 0

  return (
    <div
      className={`avatar mood-${mood} ${action ? `act-${action}` : ''} ${speaking ? 'is-speaking' : 'is-idle'}`}
      style={{ ['--glow' as string]: glow }}
      aria-live="polite"
      aria-label={`Ninite, mood ${mood}${speaking ? ', sedang bicara' : ''}`}
    >
      {ready === 'loading' && <div className="skeleton avatar-skeleton" aria-hidden="true" />}
      {ready === 'error' && <p className="avatar-error">Sprite gagal dimuat.</p>}
      <canvas ref={canvasRef} className="avatar-canvas" hidden={ready !== 'ok'} />
      <span className="blush" aria-hidden="true" />
    </div>
  )
}
