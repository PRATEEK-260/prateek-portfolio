import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { Loader } from './components/Loader.jsx'
import { Reveal } from './components/Reveal.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { About, Work, Contact, Footer } from './components/Sections.jsx'
import { prefersReducedMotion } from './hooks.js'
import { site } from './content.js'

// The red copy only makes sense with a mouse and room for the text to keep its line breaks.
const canReveal = () => window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)').matches

export default function App() {
  const [started, setStarted] = useState(false)
  const [reveal] = useState(canReveal)
  const lenis = useRef(null)
  const revealFrame = useRef(null)

  useEffect(() => {
    const l = prefersReducedMotion() ? null : new Lenis({ lerp: 0.09 })
    l?.stop()
    lenis.current = l
    let raf
    const loop = (t) => {
      l?.raf(t)
      revealFrame.current?.()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      l?.destroy()
      lenis.current = null
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', !started)
    if (started) lenis.current?.start()
  }, [started])

  const navigate = (target) => {
    if (lenis.current) lenis.current.scrollTo(target, { offset: 0, duration: 1.4 })
    else if (target === 0) window.scrollTo({ top: 0 })
    else document.querySelector(target)?.scrollIntoView()
  }

  return (
    <>
      <Loader onDone={() => setStarted(true)} />
      <Header onNavigate={navigate} />
      <div className="page">
        <main id="top">
          <Hero name={site.name} role={site.role} lines={site.heroLines} play={started} />
          <div className="container">
            <About />
            <Work />
            <Contact />
          </div>
        </main>
        <Footer />
        {reveal && started && (
          <Reveal frame={revealFrame}>
            <Hero name={site.name} role={site.altRole} lines={site.altHeroLines} play alt />
            <div className="container">
              <About alt />
              <Work alt />
              <Contact alt />
            </div>
            <Footer />
          </Reveal>
        )}
      </div>
    </>
  )
}
