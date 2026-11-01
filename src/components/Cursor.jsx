import { useEffect, useRef } from 'react'

const SIZES = { '': 11, extend: 130, contract: 0, hidden: 0 }

// Canvas blob cursor: trails the pointer, stretches with velocity, and grows over
// [data-cursor="extend"] / hides over [data-cursor="contract"]. Uses difference
// blending so it inverts whatever it covers.
export function Cursor() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const root = document.documentElement
    const color = getComputedStyle(root).getPropertyValue('--fg').trim() || '#b7ab98'
    const target = { x: -200, y: -200 }
    const pos = { x: -200, y: -200 }
    let radius = 0
    let goal = 0
    let active = false
    let raf
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
    }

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
      goal = SIZES[e.target.closest?.('[data-cursor]')?.dataset.cursor || '']
    }
    const onLeave = () => (goal = 0)
    const onDown = () => (radius *= 0.75)

    const tick = () => {
      const dx = target.x - pos.x
      const dy = target.y - pos.y
      pos.x += dx * 0.2
      pos.y += dy * 0.2
      radius += (goal - radius) * 0.12

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      if (radius > 0.3) {
        const speed = Math.hypot(dx, dy)
        const stretch = Math.min(speed / 120, 0.45) * (radius < 40 ? 1 : 0.35)
        ctx.translate(pos.x, pos.y)
        ctx.rotate(Math.atan2(dy, dx))
        ctx.beginPath()
        ctx.ellipse(0, 0, radius * (1 + stretch), radius * (1 - stretch * 0.6), 0, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
      root.classList.remove('has-custom-cursor')
    }
  }, [])

  return <canvas className="cursor" ref={ref} aria-hidden="true" />
}
