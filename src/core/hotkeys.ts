import type { Action } from './actions'
import type { Mood } from './face'

export type HotkeyResult = { type: 'mood'; mood: Mood } | { type: 'action'; action: Action } | null

const MOOD_KEYS: Record<string, Mood> = {
  '1': 'neutral', '2': 'happy', '3': 'laugh', '4': 'shy', '5': 'tsundere', '6': 'surprised',
  '7': 'sad', '8': 'cry', '9': 'thinking', '0': 'sleepy', '-': 'angry', '=': 'smug'
}

const ACTION_KEYS: Record<string, Action> = {
  q: 'wave', w: 'point', e: 'closeEyes', r: 'coverFace',
  t: 'nod', y: 'shake', u: 'thumbsUp', i: 'peace'
}

export const MOOD_KEY_LABEL = Object.fromEntries(
  Object.entries(MOOD_KEYS).map(([k, m]) => [m, k])
) as Record<Mood, string>

export const ACTION_KEY_LABEL = Object.fromEntries(
  Object.entries(ACTION_KEYS).map(([k, a]) => [a, k.toUpperCase()])
) as Record<Action, string>

export function resolveHotkey(key: string): HotkeyResult {
  const k = key.toLowerCase()
  if (k in MOOD_KEYS) return { type: 'mood', mood: MOOD_KEYS[k] }
  if (k in ACTION_KEYS) return { type: 'action', action: ACTION_KEYS[k] }
  return null
}
