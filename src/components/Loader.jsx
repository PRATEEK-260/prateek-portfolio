import { useEffect, useRef, useState } from 'react'
import { Logo } from './Logo.jsx'

const DURATION = 900

// A short ring that fills while the fonts arrive, then opens the page by itself.
export function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const done = useRef(onDone)

  useEffect(() => {
    let raf
    let timer
    let fonts = false
    const begin = performance.now()
    document.fonts.ready.then(() => (fonts = true))
    const tick = (now) => {
      const elapsed = now - begin
      setProgress(Math.min(100, Math.max(0, Math.round((elapsed / DURATION) * 100))))
      // Never hold the page more than 2.5 s for a slow font.
      if (elapsed >= DURATION && (fonts || elapsed > 2500)) {
        setLeaving(true)
        done.current()
        timer = setTimeout(() => setGone(true), 900)
      } else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`loader${leaving ? ' is-leaving' : ''}`}>
      <div className="loader_inner">
        <svg className="loader_ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="56" pathLength="100" style={{ strokeDashoffset: 100 - progress }} />
        </svg>
        <Logo className="loader_logo" />
        <span className="loader_count">{progress}%</span>
      </div>
    </div>
  )
}
