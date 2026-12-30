import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks.js'

const VERTEX = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`

// A slow landscape drawn as contour lines, like a signal map. The mouse pushes the
// ground up and lights it. The middle stays dark so the title is easy to read.
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 size; uniform vec2 mouse; uniform float time; uniform float force;
out vec4 color;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .6 + noise(p * 2.03 + 7.1) * .28 + noise(p * 4.1 + 3.7) * .1; }
float ground(vec2 p) {
  vec2 d = p - mouse;
  vec2 q = p * .85 + vec2(time * .035, -time * .02);
  float warp = noise(q * 1.1 + time * .05);
  return fbm(q + warp * .9) + force * .3 * exp(-dot(d, d) * 3.2);
}
void main() {
  vec2 p = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y);
  float h = ground(p), e = .012;
  vec2 slope = vec2(ground(p + vec2(e, 0)) - h, ground(p + vec2(0, e)) - h) / e;
  vec3 n = normalize(vec3(-slope * .9, 1.));
  float side = max(dot(n, normalize(vec3(-.7, .6, .35))), 0.);
  float d = length(p - mouse);
  float glow = exp(-d * d * 1.7) * force;
  float level = h * 17.;
  float line = 1. - smoothstep(0., 1.5, abs(fract(level) - .5) / max(fwidth(level), 1e-4));
  vec3 sand = vec3(.72, .67, .6), ember = vec3(.92, .35, .22);
  vec3 c = vec3(.051);
  c += vec3(.20, .125, .075) * pow(side, 2.2) * .75;
  c += ember * glow * (.05 + .22 * pow(side, 2.));
  c += mix(sand * .2, ember * .75, clamp(glow * 1.5, 0., 1.)) * line * (.35 + side * .8);
  vec2 s = gl_FragCoord.xy / size - .5;
  c = mix(c, vec3(.051), .5 * exp(-dot(s * vec2(2.7, 2.1), s * vec2(2.7, 2.1)) * 1.6));
  c = mix(vec3(.051), c, smoothstep(0., .3, gl_FragCoord.y / size.y));
  // Keep the menu corner calm.
  c = mix(c, vec3(.051), .85 * (1. - smoothstep(.08, .24, length((s - vec2(.5, .42)) * vec2(1., .9)))));
  color = vec4(c + (hash(gl_FragCoord.xy) - .5) / 160., 1.);
}`

function createProgram(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

// Without WebGL 2 nothing is drawn and the soft glows underneath stay visible.
export function HeroScene() {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' })
    const program = gl && createProgram(gl)
    if (!program) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const at = Object.fromEntries(['size', 'mouse', 'time', 'force'].map((n) => [n, gl.getUniformLocation(program, n)]))

    const still = prefersReducedMotion()
    const mouse = { x: 0.9, y: 0.5 }
    const target = { x: 0.9, y: 0.5 }
    let force = still ? 0.6 : 0
    let touched = false
    let quality = 1
    let raf = 0
    let time = 20
    let previous = 0
    let slowFrames = 0

    const draw = () => {
      gl.uniform2f(at.size, canvas.width, canvas.height)
      gl.uniform2f(at.mouse, mouse.x, mouse.y)
      gl.uniform1f(at.time, time)
      gl.uniform1f(at.force, force)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.25) * quality
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw()
    }
    const tick = (now) => {
      const gap = previous ? now - previous : 16
      previous = now
      time += Math.min(gap, 50) / 1000
      // Slow device: draw fewer pixels instead of dropping frames.
      slowFrames = gap > 24 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5)
      if (slowFrames > 20 && quality > 0.4) {
        quality *= 0.7
        slowFrames = 0
        resize()
      }
      // Until the mouse moves (and always on touch) the light wanders by itself.
      if (!touched) {
        const reach = Math.max(1, canvas.width / canvas.height) * 0.75
        target.x = Math.cos(time * 0.22) * reach
        target.y = Math.sin(time * 0.31) * 0.6
      }
      mouse.x += (target.x - mouse.x) * 0.06
      mouse.y += (target.y - mouse.y) * 0.06
      force += (1 - force) * 0.02
      draw()
      raf = requestAnimationFrame(tick)
    }
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      touched = true
      const box = canvas.getBoundingClientRect()
      const unit = Math.min(box.width, box.height)
      target.x = ((e.clientX - box.left) * 2 - box.width) / unit
      target.y = -((e.clientY - box.top) * 2 - box.height) / unit
    }

    // Only animate while the hero is on screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      previous = 0
      if (entry.isIntersecting && !still) raf = requestAnimationFrame(tick)
    })
    const sized = new ResizeObserver(resize)
    const onLost = () => {
      visible.disconnect()
      sized.disconnect()
      cancelAnimationFrame(raf)
      setReady(false)
    }

    resize()
    setReady(true)
    visible.observe(canvas)
    sized.observe(canvas)
    canvas.addEventListener('webglcontextlost', onLost)
    if (!still) window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      visible.disconnect()
      sized.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas className={`hero_scene${ready ? ' is-ready' : ''}`} ref={ref} />
}
