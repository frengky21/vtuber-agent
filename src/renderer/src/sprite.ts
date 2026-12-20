import { chromaKeyGreen } from '@core/chroma'
import { GRID } from '@core/pixelart'

// Disisipkan sebagai data URL agar canvas tidak 'tainted' saat dimuat dari file:// (build .exe).
import spriteUrl from './assets/ninite-base.jpg?inline'

export const SPRITE_SRC: string = spriteUrl

/** Muat sprite dasar -> ambil sampel tengah tiap sel grid agar piksel tetap tegas (tanpa blur). */
export function loadBase(img: HTMLImageElement): Uint8ClampedArray {
  const w = img.naturalWidth
  const h = img.naturalHeight
  const src = document.createElement('canvas')
  src.width = w
  src.height = h
  const sctx = src.getContext('2d', { willReadFrequently: true })!
  sctx.drawImage(img, 0, 0)
  const full = sctx.getImageData(0, 0, w, h).data
  const out = new Uint8ClampedArray(GRID * GRID * 4)
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const sx = Math.min(w - 1, Math.floor(((x + 0.5) * w) / GRID))
      const sy = Math.min(h - 1, Math.floor(((y + 0.5) * h) / GRID))
      const si = (sy * w + sx) * 4
      const di = (y * GRID + x) * 4
      out[di] = full[si]
      out[di + 1] = full[si + 1]
      out[di + 2] = full[si + 2]
      out[di + 3] = 255
    }
  }
  chromaKeyGreen(out)
  return out
}

