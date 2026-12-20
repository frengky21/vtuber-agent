import { useCallback, useEffect, useRef, useState } from 'react'
import { createSpeechDetector, rmsLevel, smooth } from '@core/audio'

export type MicStatus = 'idle' | 'requesting' | 'on' | 'denied' | 'error'

export interface MicState {
  status: MicStatus
  level: number
  speaking: boolean
  start: () => Promise<void>
  stop: () => void
}

/** Membaca level mikrofon via Web Audio. Semua resource dilepas saat stop/unmount. */
export function useMic(): MicState {
  const [status, setStatus] = useState<MicStatus>('idle')
  const [level, setLevel] = useState(0)
  const [speaking, setSpeaking] = useState(false)
  const cleanupRef = useRef<(() => void) | null>(null)

  const stop = useCallback(() => {
    cleanupRef.current?.()
    cleanupRef.current = null
    setStatus('idle')
    setLevel(0)
    setSpeaking(false)
  }, [])

  const start = useCallback(async () => {
    if (cleanupRef.current) return
    setStatus('requesting')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true }
      })
      const ctx = new AudioContext()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      ctx.createMediaStreamSource(stream).connect(analyser)
      const buf = new Uint8Array(analyser.fftSize)
      const detect = createSpeechDetector()
      let smoothed = 0
      let raf = 0
      let lastSpeaking = false
      let lastLevelBucket = -1

      const tick = (): void => {
        analyser.getByteTimeDomainData(buf)
        smoothed = smooth(smoothed, rmsLevel(buf))
        const sp = detect(smoothed)
        const bucket = Math.round(smoothed * 20)
        if (bucket !== lastLevelBucket) {
          lastLevelBucket = bucket
          setLevel(smoothed)
        }
        if (sp !== lastSpeaking) {
          lastSpeaking = sp
          setSpeaking(sp)
        }
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)

      cleanupRef.current = () => {
        cancelAnimationFrame(raf)
        stream.getTracks().forEach((t) => t.stop())
        void ctx.close()
      }
      setStatus('on')
    } catch (e) {
      const denied = e instanceof DOMException && e.name === 'NotAllowedError'
      setStatus(denied ? 'denied' : 'error')
    }
  }, [])

  useEffect(() => () => cleanupRef.current?.(), [])

  return { status, level, speaking, start, stop }
}
