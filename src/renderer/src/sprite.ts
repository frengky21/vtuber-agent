import { chromaKeyGreen } from '@core/chroma'
import { GRID, type Pixel } from '@core/pixelart'
import spriteUrl from './assets/ninite-base.jpg?inline'
import peaceUrl from './assets/layers/peace.jpg?inline'
import pointUrl from './assets/layers/point.jpg?inline'
import waveAUrl from './assets/layers/wave_a.jpg?inline'
import waveBUrl from './assets/layers/wave_b.jpg?inline'

// Semua gambar disisipkan sebagai data URL agar canvas tidak 'tainted' saat dimuat dari file:// (build .exe).
export const SPRITE_SRC: string = spriteUrl

const LAYER_URLS: Record<string, string> = {
  wave_a: waveAUrl,
  wave_b: waveBUrl,
  point: pointUrl,
  peace: peaceUrl
}

/** Ambil sampel tengah tiap sel grid agar piksel tetap tegas (tanpa blur), lalu hapus latar chroma. */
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

const hex2 = (n: number): string => n.toString(16).padStart(2, '0')

/** Ubah data RGBA (hasil loadBase) menjadi daftar piksel layer yang tidak transparan. */
export function dataToPixels(data: Uint8ClampedArray): Pixel[] {
  const out: Pixel[] = []
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const i = (y * GRID + x) * 4
      if (data[i + 3] < 200) continue
      out.push({ x, y, color: `#${hex2(data[i])}${hex2(data[i + 1])}${hex2(data[i + 2])}`, masked: false })
    }
  }
  return out
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Gagal memuat gambar: ${src.slice(0, 40)}`))
    img.src = src
  })
}

export interface Assets {
  base: Uint8ClampedArray
  layers: Record<string, Pixel[]>
}

export async function loadAssets(): Promise<Assets> {
  const [baseImg, ...layerImgs] = await Promise.all([
    loadImage(SPRITE_SRC),
    ...Object.values(LAYER_URLS).map(loadImage)
  ])
  const layers: Record<string, Pixel[]> = {}
  Object.keys(LAYER_URLS).forEach((k, i) => {
    layers[k] = dataToPixels(loadBase(layerImgs[i]))
  })
  return { base: loadBase(baseImg), layers }
}
