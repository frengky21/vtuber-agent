import type { Action, Mood } from './types'

export type HotkeyResult = { type: 'mood'; mood: Mood } | { type: 'action'; action: Action } | null

const MOOD_KEYS: Record<string, Mood> = {
  '1': 'neutral',
  '2': 'happy',
  '3': 'shy',
  '4': 'surprised',
  '5': 'sad',
  '6': 'thinking'
}

const ACTION_KEYS: Record<string, Action> = {
  q: 'wave',
  w: 'point',
  e: 'closeEyes'
}

export function resolveHotkey(key: string): HotkeyResult {
  const k = key.toLowerCase()
  if (k in MOOD_KEYS) return { type: 'mood', mood: MOOD_KEYS[k] }
  if (k in ACTION_KEYS) return { type: 'action', action: ACTION_KEYS[k] }
  return null
}
