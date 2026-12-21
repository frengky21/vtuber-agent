import { mapToPixels, type Pixel, type PixelMap } from './pixelart'

/**
 * Koordinat pada grid 96x96 (sprite dasar). Mata kiri/kanan diukur dari tengah wajah (xÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¹ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â 48).
 * Semua layer wajah `masked`: hanya tergambar di atas kulit, jadi poni & rambut tidak tertimpa.
 */
const EYE_L = { x: 38, y: 41 }
const EYE_R = { x: 50, y: 41 }
const BROW_L = { x: 38, y: 37 }
const BROW_R = { x: 50, y: 37 }
const MOUTH = { x: 46, y: 52 }
const CHEEK_L = { x: 37, y: 47 }
const CHEEK_R = { x: 54, y: 47 }

/* ---------- Mata (7x6). Sisi kanan = cermin sisi kiri. ---------- */
export const EYES = {
  // Gaya baru: kelopak atas tebal, iris besar, dua kilau, tanpa bulu mata lentik.
  open: ['ooooooo', 'oiwwiio', 'oiwiiio', 'oiiiiwo', '.ojjjo.', '.......'],
  closed: ['.......', '.......', 'ooooooo', '.o...o.', '.......', '.......'],
  happy: ['.......', '..ooo..', '.o...o.', 'o.....o', '.......', '.......'],
  wide: ['.ooooo.', 'owwwwwo', 'owiiiwo', 'oiiiiio', 'owiiiwo', '.ooooo.'],
  sleepy: ['.......', 'ooooooo', 'oiiiiio', '.ojjjo.', '.......', '.......'],
  smug: ['ooooooo', 'ooiiioo', 'oiiiiio', '.ojjjo.', '.......', '.......'],
  squint: ['o......', '.oo....', '...oo..', '.oo....', 'o......', '.......'],
  side: ['ooooooo', 'oiiwwio', 'oiiwiio', 'oiiiiwo', '.ojjjo.', '.......'],
  up: ['ooooooo', 'oiwwiio', 'oiwiiio', 'owiiiwo', '.owwwo.', '.......'],
  teary: ['ooooooo', 'oiwwiio', 'owiwiio', 'oiiiiwo', '.owwwo.', '..ooo..'],
  dizzy: ['ooooooo', 'o.....o', 'o.ooo.o', 'o.o.o.o', 'o.ooooo', 'ooooooo']
} as const satisfies Record<string, PixelMap>
export type EyeKind = keyof typeof EYES

/* ---------- Alis (7x2) ---------- */
export const BROWS = {
  none: ['.......', '.......'],
  flat: ['kkkkkkk', '.......'],
  raised: ['.kkkkk.', '.......'],
  angry: ['kk.....', '.kkkkkk'],
  sad: ['.....kk', 'kkkkkk.'],
  worry: ['......k', '.kkkkk.']
} as const satisfies Record<string, PixelMap>
export type BrowKind = keyof typeof BROWS

/* ---------- Mulut (5 lebar). ---------- */
export const MOUTHS = {
  smile: ['o...o', '.ooo.'],
  flat: ['ooooo', '.....'],
  small: ['.ooo.', '.....'],
  frown: ['.ooo.', 'o...o'],
  wavy: ['o.o.o', '.o.o.'],
  cat: ['o.o.o', '.ooo.'],
  pout: ['..o..', '.o.o.'],
  tiny: ['.ooo.', 'ommmo', '.ooo.'],
  talk: ['.ooo.', 'ommmo', '.ooo.'],
  talkWide: ['ooooo', 'ommmo', 'ombmo', '.ooo.'],
  laugh: ['ooooo', 'owwwo', 'ombmo', '.ooo.'],
  sob: ['.ooo.', 'ommmo', 'o...o']
} as const satisfies Record<string, PixelMap>
export type MouthKind = keyof typeof MOUTHS

export type Extra = 'blush' | 'blushStrong' | 'tears' | 'sweat' | 'vein' | 'sparkle'

export interface Face {
  eyes: EyeKind
  brows: BrowKind
  mouth: MouthKind
  /** Mulut saat bicara (menggantikan `mouth`). */
  mouthTalk: MouthKind
  /** Mata saat berkedip. */
  blink: EyeKind
  extras: readonly Extra[]
}

export const MOODS = [
  'neutral', 'happy', 'laugh', 'shy', 'tsundere', 'surprised',
  'sad', 'cry', 'thinking', 'sleepy', 'angry', 'smug'
] as const
export type Mood = (typeof MOODS)[number]

export const FACES: Record<Mood, Face> = {
  neutral: { eyes: 'open', brows: 'flat', mouth: 'small', mouthTalk: 'talk', blink: 'closed', extras: [] },
  happy: { eyes: 'happy', brows: 'raised', mouth: 'smile', mouthTalk: 'talkWide', blink: 'happy', extras: ['blush'] },
  laugh: { eyes: 'happy', brows: 'raised', mouth: 'laugh', mouthTalk: 'laugh', blink: 'happy', extras: ['blush', 'sparkle'] },
  shy: { eyes: 'side', brows: 'worry', mouth: 'wavy', mouthTalk: 'talk', blink: 'closed', extras: ['blushStrong', 'sweat'] },
  tsundere: { eyes: 'squint', brows: 'angry', mouth: 'pout', mouthTalk: 'talk', blink: 'closed', extras: ['blushStrong'] },
  surprised: { eyes: 'wide', brows: 'raised', mouth: 'tiny', mouthTalk: 'talkWide', blink: 'closed', extras: ['sweat'] },
  sad: { eyes: 'teary', brows: 'sad', mouth: 'frown', mouthTalk: 'talk', blink: 'closed', extras: [] },
  cry: { eyes: 'teary', brows: 'sad', mouth: 'sob', mouthTalk: 'sob', blink: 'closed', extras: ['tears'] },
  thinking: { eyes: 'up', brows: 'worry', mouth: 'flat', mouthTalk: 'talk', blink: 'closed', extras: [] },
  sleepy: { eyes: 'sleepy', brows: 'flat', mouth: 'small', mouthTalk: 'talk', blink: 'closed', extras: [] },
  angry: { eyes: 'squint', brows: 'angry', mouth: 'frown', mouthTalk: 'talkWide', blink: 'closed', extras: ['vein'] },
  smug: { eyes: 'smug', brows: 'raised', mouth: 'cat', mouthTalk: 'talk', blink: 'closed', extras: [] }
}

const BLUSH: PixelMap = ['bbbbbb', '.bbbb.']
const BLUSH_STRONG: PixelMap = ['bbbbbb', 'bbbbbb', '.bbbb.']
const TEARS: PixelMap = ['t', 't', 't', 't', 't', 'tt']
const SWEAT: PixelMap = ['.t.', 'ttt', 'ttt', '.t.']
const VEIN: PixelMap = ['r.r', '.r.', 'r.r']
const SPARKLE: PixelMap = ['.w.', 'www', '.w.']

export function faceLayers(mood: Mood, opts: { talking: boolean; blinking: boolean }): Pixel[] {
  const f = FACES[mood]
  const eyes = EYES[opts.blinking ? f.blink : f.eyes]
  const mouth = MOUTHS[opts.talking ? f.mouthTalk : f.mouth]
  const out: Pixel[] = [
    ...mapToPixels(eyes, EYE_L.x, EYE_L.y, true),
    ...mapToPixels(eyes, EYE_R.x, EYE_R.y, true, true),
    ...mapToPixels(BROWS[f.brows], BROW_L.x, BROW_L.y, true),
    ...mapToPixels(BROWS[f.brows], BROW_R.x, BROW_R.y, true, true),
    ...mapToPixels(mouth, MOUTH.x, MOUTH.y, true)
  ]
  for (const e of f.extras) {
    if (e === 'blush') {
      out.push(...mapToPixels(BLUSH, CHEEK_L.x, CHEEK_L.y, true), ...mapToPixels(BLUSH, CHEEK_R.x, CHEEK_R.y, true))
    } else if (e === 'blushStrong') {
      out.push(
        ...mapToPixels(BLUSH_STRONG, CHEEK_L.x - 1, CHEEK_L.y - 1, true),
        ...mapToPixels(BLUSH_STRONG, CHEEK_R.x - 1, CHEEK_R.y - 1, true)
      )
    } else if (e === 'tears') {
      out.push(...mapToPixels(TEARS, EYE_L.x + 1, EYE_L.y + 6, true), ...mapToPixels(TEARS, EYE_R.x + 5, EYE_R.y + 6, true))
    } else if (e === 'sweat') {
      out.push(...mapToPixels(SWEAT, 63, 37, false))
    } else if (e === 'vein') {
      out.push(...mapToPixels(VEIN, 61, 28, false))
    } else if (e === 'sparkle') {
      out.push(...mapToPixels(SPARKLE, 31, 30, false), ...mapToPixels(SPARKLE, 64, 33, false))
    }
  }
  return out
}
