/** RMS (0..1) dari buffer waktu-domain AnalyserNode (byte 0..255, nol di 128). */
export function rmsLevel(samples: ArrayLike<number>): number {
  if (samples.length === 0) return 0
  let sum = 0
  for (let i = 0; i < samples.length; i++) {
    const v = (samples[i] - 128) / 128
    sum += v * v
  }
  return Math.min(1, Math.sqrt(sum / samples.length))
}

/** Penghalus eksponensial: naik cepat (attack), turun lambat (release). */
export function smooth(prev: number, next: number, attack = 0.6, release = 0.15): number {
  const k = next > prev ? attack : release
  return prev + (next - prev) * k
}

/** Deteksi bicara dengan histeresis supaya tidak berkedip di sekitar ambang. */
export function createSpeechDetector(onThreshold = 0.06, offThreshold = 0.035, holdFrames = 8) {
  let speaking = false
  let quiet = 0
  return (level: number): boolean => {
    if (level >= onThreshold) {
      speaking = true
      quiet = 0
    } else if (speaking && level < offThreshold) {
      quiet++
      if (quiet >= holdFrames) speaking = false
    } else if (speaking) {
      quiet = 0
    }
    return speaking
  }
}
