import { describe, expect, it } from 'vitest'
import { createSpeechDetector, rmsLevel, smooth } from './audio'
import { resolveHotkey } from './hotkeys'

describe('rmsLevel', () => {
  it('hening = 0', () => {
    expect(rmsLevel(new Uint8Array(64).fill(128))).toBe(0)
  })
  it('buffer kosong aman', () => {
    expect(rmsLevel([])).toBe(0)
  })
  it('sinyal keras > hening', () => {
    const loud = Uint8Array.from({ length: 64 }, (_, i) => (i % 2 ? 255 : 0))
    expect(rmsLevel(loud)).toBeGreaterThan(0.9)
  })
})

describe('smooth', () => {
  it('naik lebih cepat daripada turun', () => {
    expect(smooth(0, 1) - 0).toBeGreaterThan(1 - smooth(1, 0))
  })
})

describe('createSpeechDetector', () => {
  it('menyala saat keras dan menahan sebelum mati', () => {
    const detect = createSpeechDetector(0.06, 0.035, 3)
    expect(detect(0.1)).toBe(true)
    expect(detect(0.0)).toBe(true)
    expect(detect(0.0)).toBe(true)
    expect(detect(0.0)).toBe(false)
  })
})

describe('resolveHotkey', () => {
  it('memetakan mood dan aksi', () => {
    expect(resolveHotkey('4')).toEqual({ type: 'mood', mood: 'shy' })
    expect(resolveHotkey('Q')).toEqual({ type: 'action', action: 'wave' })
    expect(resolveHotkey('z')).toBeNull()
  })
})
