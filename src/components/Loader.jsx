import { useEffect, useState } from 'react'
import { Logo } from './Logo.jsx'
import { SoundToggle } from './SoundToggle.jsx'

export function Loader({ onStart, soundOn, onToggleSound }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const ready = progress >= 100

  useEffect(() => {
    let value = 0
    const id = setInterval(() => {
      value = Math.min(100, value + Math.ceil(Math.random() * 9))
      setProgress(value)
      if (value >= 100) clearInterval(id)
    }, 60)
    return () => clearInterval(id)
  }, [])

  const start = () => {
    setLeaving(true)
    onStart()
    setTimeout(() => setGone(true), 900)
  }

  if (gone) return null

  return (
    <div className={`loader${leaving ? ' is-leaving' : ''}${ready ? ' is-ready' : ''}`}>
      <div className="loader_inner">
        <svg className="loader_ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="56" pathLength="100" style={{ strokeDashoffset: 100 - progress }} />
        </svg>
        <Logo className="loader_logo" />
        <span className="loader_count">{progress}%</span>
        <button className="loader_start" onClick={start} disabled={!ready} data-cursor="contract">
          Start
        </button>
      </div>
      <div className="loader_sound">
        <SoundToggle on={soundOn} onToggle={onToggleSound} />
      </div>
    </div>
  )
}
