import { Mic, MicOff, Bot } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { resolveHotkey } from '@core/hotkeys'
import {
  ACTION_DURATION_MS,
  ACTION_LABEL,
  ACTIONS,
  MOOD_LABEL,
  MOODS,
  type Action,
  type Mood
} from '@core/types'
import { Avatar } from './Avatar'
import { useMic } from './useMic'

const MIC_ERRORS = {
  denied: 'Akses mikrofon ditolak. Izinkan mikrofon di pengaturan Windows lalu coba lagi.',
  error: 'Mikrofon tidak ditemukan atau tidak bisa dibuka.'
} as const

export function App() {
  const mic = useMic()
  const [mood, setMood] = useState<Mood>('neutral')
  const [action, setAction] = useState<Action | null>(null)
  const actionTimer = useRef<number | undefined>(undefined)

  const runAction = useCallback((next: Action) => {
    window.clearTimeout(actionTimer.current)
    setAction(next)
    actionTimer.current = window.setTimeout(() => setAction(null), ACTION_DURATION_MS[next])
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      const hit = resolveHotkey(e.key)
      if (!hit) return
      if (hit.type === 'mood') setMood(hit.mood)
      else runAction(hit.action)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(actionTimer.current)
    }
  }, [runAction])

  const micOn = mic.status === 'on'
  const micError = mic.status === 'denied' || mic.status === 'error' ? MIC_ERRORS[mic.status] : null

  return (
    <main className="shell">
      <header className="topbar">
        <h1>Ninite</h1>
        <span className="chip" title="Mode AI akan hadir di versi berikutnya">
          <Bot size={16} aria-hidden="true" /> Mode Manual
        </span>
      </header>

      <section className="stage" aria-label="Panggung avatar">
        <Avatar mood={mood} action={action} speaking={mic.speaking} level={mic.level} />
        {!micOn && !micError && (
          <p className="hint">Nyalakan mikrofon agar Ninite bereaksi saat kamu bicara.</p>
        )}
        {micError && (
          <p className="error" role="alert">
            {micError}
          </p>
        )}
      </section>

      <section className="panel" aria-label="Kontrol">
        <button
          type="button"
          className={`btn btn-primary ${micOn ? 'on' : ''}`}
          disabled={mic.status === 'requesting'}
          onClick={() => (micOn ? mic.stop() : void mic.start())}
        >
          {micOn ? <MicOff size={18} aria-hidden="true" /> : <Mic size={18} aria-hidden="true" />}
          {micOn ? 'Matikan mikrofon' : mic.status === 'requesting' ? 'Meminta izin…' : 'Nyalakan mikrofon'}
        </button>

        <div className="level" aria-hidden="true">
          <div className="level-fill" style={{ transform: `scaleX(${Math.min(mic.level * 4, 1)})` }} />
        </div>

        <h2>Mood</h2>
        <div className="grid">
          {MOODS.map((m, i) => (
            <button
              key={m}
              type="button"
              className={`btn ${m === mood ? 'selected' : ''}`}
              aria-pressed={m === mood}
              onClick={() => setMood(m)}
            >
              <kbd>{i + 1}</kbd> {MOOD_LABEL[m]}
            </button>
          ))}
        </div>

        <h2>Aksi</h2>
        <div className="grid">
          {ACTIONS.map((a, i) => (
            <button key={a} type="button" className="btn" onClick={() => runAction(a)}>
              <kbd>{'QWE'[i]}</kbd> {ACTION_LABEL[a]}
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}
