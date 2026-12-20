import { GRID, type Pixel } from './pixelart'

function hex(c: string): [number, number, number] {
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]
}

const SKIN = hex('#EADFD3')

/** Apakah piksel dasar berupa kulit (toleransi untuk artefak kompresi/downscale). */
export function isSkin(data: Uint8ClampedArray, idx: number, tol = 42): boolean {
  if (data[idx + 3] < 200) return false
  return (
    Math.abs(data[idx] - SKIN[0]) +
      Math.abs(data[idx + 1] - SKIN[1]) +
      Math.abs(data[idx + 2] - SKIN[2]) <
    tol
  )
}

/** Salin `base` ke `out` lalu tempelkan layer piksel. Layer `masked` hanya menimpa kulit. */
export function composeFrame(base: Uint8ClampedArray, out: Uint8ClampedArray, layers: Pixel[]): void {
  out.set(base)
  for (const p of layers) {
    if (p.x < 0 || p.y < 0 || p.x >= GRID || p.y >= GRID) continue
    const i = (p.y * GRID + p.x) * 4
    if (p.masked && !isSkin(base, i)) continue
    const [r, g, b] = hex(p.color)
    out[i] = r
    out[i + 1] = g
    out[i + 2] = b
    out[i + 3] = 255
  }
}
