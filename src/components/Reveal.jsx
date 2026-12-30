import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks.js'

const RADIUS = { '': 11, extend: 210, contract: 0 }

// The cursor is a round window onto a red copy of the page with different words.
// It grows over [data-cursor="extend"] and closes over [data-cursor="contract"].
// `frame` is called by the app's animation loop right after scrolling, so the window never lags the page.
export function Reveal({ frame, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const layer = ref.current
    const root = document.documentElement
    const instant = prefersReducedMotion()
    const target = { x: 0, y: 0 }
    const pos = { x: 0, y: 0 }
    let radius = 0
    let goal = 0
    let active = false
    let last = ''

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      if (!active) {
        active = true
        root.classList.add('has-custom-cursor')
        pos.x = e.clientX
        pos.y = e.clientY
      }
      target.x = e.clientX
      target.y = e.clientY
      goal = RADIUS[e.target.closest?.('[data-cursor]')?.dataset.cursor || '']
    }
    const onLeave = () => (goal = 0)
    const onDown = () => (radius *= 0.8)

    frame.current = () => {
      if (!active) return
      const follow = instant ? 1 : 0.2
      const grow = instant ? 1 : 0.13
      pos.x += (target.x - pos.x) * follow
      pos.y += (target.y - pos.y) * follow
      radius += (goal - radius) * grow
      const clip = radius < 0.4
        ? 'circle(0px at 0 0)'
        : `circle(${radius.toFixed(1)}px at ${pos.x.toFixed(1)}px ${(pos.y + window.scrollY).toFixed(1)}px)`
      if (clip !== last) layer.style.clipPath = last = clip
    }

    window.addEventListener('pointermove', onMove)
    // Fires when scrolling slides a new element under a still mouse.
    window.addEventListener('pointerover', onMove)
    window.addEventListener('pointerdown', onDown)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      frame.current = null
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onMove)
      window.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointerleave', onLeave)
      root.classList.remove('has-custom-cursor')
    }
  }, [frame])

  return <div className="reveal" ref={ref} aria-hidden="true" inert>{children}</div>
}
