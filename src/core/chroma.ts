/**
 * Hapus latar hijau chroma (#00FF00) dari data RGBA, in-place, lalu netralkan sisa
 * tumpahan hijau (despill) di tepi karakter. Karakter tidak memakai hijau sama sekali.
 */
export function chromaKeyGreen(data: Uint8ClampedArray, threshold = 28): void {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const over = g - Math.max(r, b)
    if (over > threshold) {
      data[i + 3] = 0
    } else if (over > 6) {
      data[i + 1] = Math.max(r, b) // despill: turunkan hijau ke level kanal lain
    }
  }
}