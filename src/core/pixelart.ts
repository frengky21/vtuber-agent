/** Utilitas piksel-art: peta teks -> daftar piksel berwarna. */
export interface Pixel {
  x: number
  y: number
  color: string
  /** true = hanya digambar di atas kulit (tidak menimpa rambut/pakaian). */
  masked: boolean
}

export const PALETTE: Record<string, string> = {
  o: '#1A100A', // outline cokelat tua
  i: '#8F3F00', // iris
  j: '#F28B30', // iris terang
  w: '#FCF4EC', // highlight krem
  b: '#F6A85A', // blush / lidah
  k: '#8F3F00', // alis
  m: '#5A2A10', // dalam mulut
  s: '#EADFD3', // kulit
  d: '#C9B8AA', // bayangan kulit
  c: '#3B3B42', // hoodie
  g: '#8A8A94', // sorot hoodie
  t: '#A9D6F5', // air mata / keringat
  r: '#C0392B' // urat marah
}

export type PixelMap = readonly string[]

export function mapToPixels(
  map: PixelMap,
  ox: number,
  oy: number,
  masked: boolean,
  mirror = false
): Pixel[] {
  const out: Pixel[] = []
  const width = Math.max(...map.map((r) => r.length))
  map.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x]
      if (ch === '.' || ch === ' ') continue
      const color = PALETTE[ch]
      if (!color) continue
      const px = mirror ? ox + (width - 1 - x) : ox + x
      out.push({ x: px, y: oy + y, color, masked })
    }
  })
  return out
}

export const GRID = 96
