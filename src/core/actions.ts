import { mapToPixels, type Pixel, type PixelMap } from './pixelart'

/** Lengan hoodie berkontur; baris bawah bergeser `lean` piksel per baris (miring ke luar). */
function sleeve(x: number, y: number, w: number, h: number, lean = 0): Pixel[] {
  const out: Pixel[] = []
  for (let j = 0; j < h; j++) {
    const shift = Math.round((j * lean))
    for (let i = 0; i < w; i++) {
      const edge = i === 0 || i === w - 1
      out.push({ x: x + shift + i, y: y + j, color: edge ? '#1A100A' : i === 2 ? '#8A8A94' : '#3B3B42', masked: false })
    }
  }
  return out
}
const PAW_OPEN: PixelMap = [
  '.oo.oo.oo..', 'ossossosso.', 'osssssssso.', 'osssssssso.', '.ossssssso.',
  '..osssssso.', '.occcccccco', 'occgcccccco', 'occcccccco.', 'occcccccco.'
]
const PAW_THUMB: PixelMap = [
  '....oo.....', '...osso....', '...osso....', '.ooosooo...', 'osssssssso.',
  'osssssssso.', 'osssssssso.', '.ossssssso.', '.occcccccco', 'occgcccccco'
]
const PAW_PEACE: PixelMap = [
  '.oo..oo....', 'osso.osso..', 'osso.osso..', 'osso.osso..', 'osssssssso.',
  'osssssssso.', '.ossssssso.', '..osssssso.', '.occcccccco', 'occgcccccco'
]
const PAW_POINT: PixelMap = [
  '...oo......', '..osso.....', '..osso.....', '..osso.....', '.ooosoooo..',
  'osssssssso.', 'osssssssso.', '.ossssssso.', '.occcccccco', 'occgcccccco'
]
const PAW_COVER: PixelMap = [
  '.oooooooooo.', 'osssssssssso', 'osssssssssso', 'osssssssssso',
  'osssssssssso', 'osssssssssso', 'osssssssssso', '.oooooooooo.'
]

export interface SpriteFrame {
  key: string
  dx?: number
  dy?: number
}

export interface ActionDef {
  /** Frame dari layer gambar (lebih diutamakan bila tersedia di pustaka layer). */
  sprites?: SpriteFrame[]
  /** Setiap frame = daftar piksel di atas wajah. Dimainkan berulang sesuai `fps`. */
  frames: Pixel[][]
  fps: number
  /** Paksa mata tertutup selama aksi. */
  forceBlink?: boolean
  /** Kelas CSS gerak seluruh badan (kaku/stop-motion). */
  motion?: 'nod' | 'shake'
}

/** Pilih frame final: layer gambar bila ada, jika tidak pakai gambar piksel prosedural. */
export function resolveFrames(def: ActionDef, lib: Record<string, Pixel[]>): Pixel[][] {
  if (def.sprites && def.sprites.every((s) => s.key in lib)) {
    return def.sprites.map((s) =>
      lib[s.key].map((p) => ({ ...p, x: p.x + (s.dx ?? 0), y: p.y + (s.dy ?? 0) }))
    )
  }
  return def.frames
}

export const ACTIONS = [
  'wave', 'point', 'closeEyes', 'coverFace', 'nod', 'shake', 'thumbsUp', 'peace'
] as const
export type Action = (typeof ACTIONS)[number]

const wave = (dx: number): Pixel[] => [
  ...sleeve(66 + dx, 48, 11, 48, 0.2),
  ...mapToPixels(PAW_OPEN, 66 + dx, 38, false)
]

export const ACTION_DEFS: Record<Action, ActionDef> = {
  wave: {
    sprites: [{ key: 'wave_a', dx: 3 }, { key: 'wave_b', dx: 3 }],
    frames: [wave(0), wave(3)],
    fps: 5
  },
  point: {
    sprites: [{ key: 'point' }, { key: 'point', dy: -2 }],
    frames: [
      [...sleeve(64, 58, 11, 38, 0.2), ...mapToPixels(PAW_POINT, 64, 48, false)],
      [...sleeve(64, 58, 11, 38, 0.2), ...mapToPixels(PAW_POINT, 64, 45, false)]
    ],
    fps: 4
  },
  closeEyes: { frames: [[]], fps: 1, forceBlink: true },
  coverFace: {
    frames: [0, 1].map((dy) => [
      ...sleeve(33, 46 + dy, 12, 28, -0.3),
      ...sleeve(50, 46 + dy, 12, 28, 0.3),
      ...mapToPixels(PAW_COVER, 33, 37 + dy, false),
      ...mapToPixels(PAW_COVER, 50, 37 + dy, false)
    ]),
    fps: 4,
    forceBlink: true
  },
  nod: { frames: [[]], fps: 1, motion: 'nod' },
  shake: { frames: [[]], fps: 1, motion: 'shake' },
  thumbsUp: {
    frames: [0, 2].map((dy) => [
      ...sleeve(64, 62, 11, 34, 0.2),
      ...mapToPixels(PAW_THUMB, 64, 52 - dy, false)
    ]),
    fps: 3
  },
  peace: {
    sprites: [{ key: 'peace' }, { key: 'peace', dy: -2 }],
    frames: [0, 2].map((dy) => [
      ...sleeve(66, 54, 11, 42, 0.2),
      ...mapToPixels(PAW_PEACE, 66, 44 - dy, false)
    ]),
    fps: 3
  }
}

export const ACTION_LABEL: Record<Action, string> = {
  wave: 'Melambai',
  point: 'Menunjuk layar',
  closeEyes: 'Tutup mata',
  coverFace: 'Tutup wajah',
  nod: 'Mengangguk',
  shake: 'Menggeleng',
  thumbsUp: 'Jempol',
  peace: 'Peace'
}

export const ACTION_DURATION_MS: Record<Action, number> = {
  wave: 1600,
  point: 1600,
  closeEyes: 1200,
  coverFace: 1800,
  nod: 1000,
  shake: 1000,
  thumbsUp: 1600,
  peace: 1600
}
