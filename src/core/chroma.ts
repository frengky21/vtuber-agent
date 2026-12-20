/**
 * Hapus latar hijau chroma (#00FF00) dari data RGBA, in-place.
 * Memakai selisih hijau terhadap kanal lain agar tahan terhadap artefak kompresi JPG.
 */
export function chromaKeyGreen(data: Uint8ClampedArray, threshold = 70): void {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    if (g - Math.max(r, b) > threshold) data[i + 3] = 0
  }
}
