export const MOODS = ['neutral', 'happy', 'shy', 'surprised', 'sad', 'thinking'] as const
export type Mood = (typeof MOODS)[number]

export const ACTIONS = ['wave', 'point', 'closeEyes'] as const
export type Action = (typeof ACTIONS)[number]

export const MOOD_LABEL: Record<Mood, string> = {
  neutral: 'Netral',
  happy: 'Senang',
  shy: 'Malu',
  surprised: 'Kaget',
  sad: 'Sedih',
  thinking: 'Berpikir'
}

export const ACTION_LABEL: Record<Action, string> = {
  wave: 'Melambai',
  point: 'Menunjuk layar',
  closeEyes: 'Tutup mata'
}

/** Durasi tiap aksi (ms). Dibatasi agar animasi tidak menggantung. */
export const ACTION_DURATION_MS: Record<Action, number> = {
  wave: 1200,
  point: 1400,
  closeEyes: 1000
}
