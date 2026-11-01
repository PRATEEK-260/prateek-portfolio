import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { Loader } from './components/Loader.jsx'
import { Cursor } from './components/Cursor.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { About, Work, Contact, Footer } from './components/Sections.jsx'
import { SoundToggle } from './components/SoundToggle.jsx'
import { prefersReducedMotion } from './hooks.js'
import { getPlayer } from './audio.js'
import { site } from './content.js'

export default function App() {
  const [started, setStarted] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const lenis = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const l = new Lenis({ lerp: 0.09 })
    l.stop()
    lenis.current = l
    let raf
    const loop = (t) => {
      l.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      l.destroy()
      lenis.current = null
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', !started)
    if (started) lenis.current?.start()
  }, [started])

  const start = () => {
    setStarted(true)
    if (soundOn) getPlayer(site.music).play()
  }

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    // Before Start, only remember the choice; audio needs the Start click to begin.
    if (!started) return
    if (next) getPlayer(site.music).play()
    else getPlayer(site.music).pause()
  }

  const navigate = (target) => {
    if (lenis.current) lenis.current.scrollTo(target, { offset: 0, duration: 1.4 })
    else if (target === 0) window.scrollTo({ top: 0 })
    else document.querySelector(target)?.scrollIntoView()
  }

  return (
    <>
      <Loader onStart={start} soundOn={soundOn} onToggleSound={toggleSound} />
      <Cursor />
      <Header onNavigate={navigate} />
      <main id="top">
        <Hero name={site.name} role={site.role} lines={site.heroLines} play={started} />
        <div className="container">
          <About />
          <Work />
          <Contact />
        </div>
      </main>
      <Footer />
      {started && <SoundToggle on={soundOn} onToggle={toggleSound} className="sound--fixed" />}
    </>
  )
}
