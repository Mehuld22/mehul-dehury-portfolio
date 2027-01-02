/* The home page: warm paper, big grotesk type and monospace text, with each case study
   given a full screen in its own deep colour. */
import { Fragment, useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, PenTool, Rocket, SearchCheck, Sparkles } from 'lucide-react'

const SERVICE_ICONS = { strategy: Rocket, interface: PenTool, branding: Sparkles, research: SearchCheck }
import clsx from 'clsx'
import * as C from './content.js'
import { EASE_OUT, FadeUp, RollText, img, scrollToTarget, setScrollLocked } from './motion.jsx'
import { caseStudies } from './caseStudies.js'
import { showcases } from './showcases.js'
import { DeviceStage, Logo, thumb } from './App.jsx'
import { INDIA, INDIA_PATH } from './indiaShape.js'
import AnchorGame from './Game.jsx'

export const SAND = '#eeece6'
export const CHAR = '#141414'

const pillDark =
  'group inline-flex h-11 items-center gap-2 rounded-full bg-char px-5 font-mono text-[13px] text-sand transition-colors hover:bg-ember'
const pillLine = (light) =>
  clsx(
    'group inline-flex h-11 items-center gap-2 rounded-full border px-5 font-mono text-[13px] transition-colors',
    light ? 'border-white/40 text-white hover:border-white hover:bg-white hover:text-char' : 'border-char/30 text-char hover:border-char hover:bg-char hover:text-sand',
  )
const label = 'font-mono text-[12.5px] text-char/55'
/** a tiny haptic tick, only once the visitor has touched the page */
const buzz = (p) => navigator.userActivation?.hasBeenActive && navigator.vibrate?.(p)

/** A deep, still-saturated version of a project's colour, for its full-screen panel. */
export function deepTone(hex, l = 0.17) {
  const n = parseInt(hex.slice(1), 16)
  let [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  if (max !== min) {
    const d = max - min
    h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
    h *= 60
  }
  const s = Math.max(0.42, max === min ? 0 : (max - min) / (1 - Math.abs(max + min - 1)))
  return `hsl(${Math.round((h + 360) % 360)} ${Math.round(s * 100 * 0.9)}% ${Math.round(l * 100)}%)`
}

const deep = deepTone

/* ============================== hero ============================== */

const MAP_GRID = 15 // spacing of the map's dots, in map units

/** Every dot position inside India's outline, worked out once. */
let mapDots = null
function getMapDots() {
  if (mapDots) return mapDots
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')
  const p = new Path2D(INDIA_PATH)
  const out = []
  for (let y = MAP_GRID / 2; y < INDIA.h; y += MAP_GRID)
    for (let x = MAP_GRID / 2 + ((y / MAP_GRID) % 2) * (MAP_GRID / 2); x < INDIA.w; x += MAP_GRID)
      if (ctx.isPointInPath(p, x, y)) out.push([x, y])
  mapDots = out
  return out
}

/**
 * A field of dots rolling like a swell, which gathers itself into a map of India,
 * with New Delhi lit in ember and its local time beside it.
 */
function DotIndia({ className }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    const COLS = 110
    const ROWS = 42
    const N = COLS * ROWS
    const map = getMapDots()
    const M = map.length
    // each map dot pulls from a spread-out dot of the swell; the rest fade away as the map forms
    const pts = []
    for (let i = 0; i < N; i++) pts.push({ u: (i % COLS) / (COLS - 1), v: Math.floor(i / COLS) / (ROWS - 1), m: -1, red: false })
    for (let j = 0; j < M; j++) {
      const p = pts[Math.floor((j * N) / M)]
      p.m = j
      p.red = Math.random() < 0.035
    }
    const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let on = true
    const start = performance.now()
    const mouse = { x: -1, y: -1, k: 0, on: false }
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
    }
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
    const draw = (now) => {
      const t = (now - start) / 1000
      const wide = w >= 768
      // where the map sits: the right of the hero on wide screens, above the headline on phones
      const box = wide ? { x: w * 0.55, y: h * 0.1, w: w * 0.42, h: h * 0.84 } : { x: w * 0.14, y: h * 0.09, w: w * 0.72, h: h * 0.29 }
      const s = Math.min(box.w / INDIA.w, box.h / INDIA.h)
      const ox = box.x + (box.w - INDIA.w * s) / 2
      const oy = box.y + (box.h - INDIA.h * s) / 2
      const raw = reduce ? 1 : Math.min(1, Math.max(0, (t - 1.2) / 2.6))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      mouse.k += ((mouse.on ? 1 : 0) - mouse.k) * 0.06
      const dot = Math.max(1.1, s * 5.2)
      for (const p of pts) {
        // the swell
        const x = p.u * 2 - 1
        const z = p.v
        const y = Math.sin(x * 2.6 + t * 0.55) * 0.16 + Math.cos(z * 4.6 - t * 0.7) * 0.11 + Math.sin((x - z) * 3.4 + t * 0.35) * 0.07
        const depth = 0.42 + z * 1.15
        const wx = w / 2 + x * w * 0.62 * depth
        const wy = h * 0.04 + z * h * (wide ? 0.6 : 0.36) + y * h * (wide ? 0.34 : 0.2) * depth
        const wa = 0.14 + z * 0.62
        const ws = 0.8 + z * 1.5
        // each dot sets off a little after its left-hand neighbour, so the map sweeps in
        const k = ease(Math.min(1, Math.max(0, raw * 1.5 - p.u * 0.5)))
        let sx
        let sy
        let a
        let sz
        if (p.m < 0) {
          if (k >= 1) continue
          sx = wx
          sy = wy
          a = wa * (1 - k)
          sz = ws
        } else {
          const [mx, my] = map[p.m]
          const breathe = Math.sin(mx * 0.02 + t * 1.1) * Math.cos(my * 0.018 - t * 0.8) * 2.2
          const tx = ox + mx * s
          const ty = oy + my * s + breathe
          sx = wx + (tx - wx) * k
          sy = wy + (ty - wy) * k
          a = wa + (0.78 - wa) * k
          sz = ws + (dot - ws) * k
        }
        if (mouse.k > 0.01) {
          const dx = sx - mouse.x
          const dy = sy - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 14000) {
            const f = (1 - d2 / 14000) * 14 * mouse.k
            const d = Math.sqrt(d2) || 1
            sx += (dx / d) * f
            sy += (dy / d) * f
          }
        }
        ctx.fillStyle = p.red ? `rgba(224,60,36,${Math.min(1, a + 0.15)})` : `rgba(20,20,20,${a})`
        ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz)
      }
      // new delhi, once the map has formed
      const arrive = reduce ? 1 : Math.min(1, Math.max(0, (t - 3.4) / 0.8))
      if (arrive > 0) {
        const dx = ox + INDIA.delhi[0] * s
        const dy = oy + INDIA.delhi[1] * s
        const pulse = (t * 0.6) % 1
        ctx.globalAlpha = arrive
        ctx.strokeStyle = `rgba(224,60,36,${0.6 * (1 - pulse)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(dx, dy, 5 + pulse * 22, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = '#e03c24'
        ctx.beginPath()
        ctx.arc(dx, dy, 4.5, 0, Math.PI * 2)
        ctx.fill()
        // a leader line out to the right, then the label on a paper chip so the dots don't crowd it
        const lx = dx + (wide ? 64 : 44)
        ctx.strokeStyle = 'rgba(20,20,20,0.5)'
        ctx.beginPath()
        ctx.moveTo(dx + 8, dy)
        ctx.lineTo(lx, dy)
        ctx.stroke()
        ctx.font = `500 ${wide ? 12 : 11}px "Geist Mono", ui-monospace, monospace`
        ctx.textAlign = 'left'
        const time = `${clock.format(new Date())} ist`
        const tw = Math.max(ctx.measureText('new delhi').width, ctx.measureText(time).width)
        ctx.fillStyle = 'rgba(238,236,230,0.94)'
        ctx.fillRect(lx + 2, dy - 17, tw + 16, 36)
        ctx.strokeStyle = 'rgba(20,20,20,0.18)'
        ctx.strokeRect(lx + 2.5, dy - 16.5, tw + 15, 35)
        ctx.fillStyle = 'rgba(20,20,20,0.9)'
        ctx.fillText('new delhi', lx + 10, dy - 3)
        ctx.fillStyle = 'rgba(20,20,20,0.5)'
        ctx.fillText(time, lx + 10, dy + 12)
        ctx.globalAlpha = 1
      }
      if (on && !reduce) raf = requestAnimationFrame(draw)
    }
    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(performance.now())
    })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting
      cancelAnimationFrame(raf)
      if (on) raf = requestAnimationFrame(draw)
    })
    io.observe(cv)
    const move = (e) => {
      const b = cv.getBoundingClientRect()
      mouse.x = e.clientX - b.left
      mouse.y = e.clientY - b.top
      mouse.on = mouse.y > 0 && mouse.y < b.height
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', move)
    const lift = (e) => e.pointerType !== 'mouse' && setTimeout(() => (mouse.on = false), 500)
    window.addEventListener('pointerup', lift)
    raf = requestAnimationFrame(draw)
    // reduced motion still shows the clock ticking
    const tick = reduce ? setInterval(() => draw(performance.now()), 1000) : 0
    return () => {
      cancelAnimationFrame(raf)
      clearInterval(tick)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      window.removeEventListener('pointerup', lift)
    }
  }, [reduce])
  return <canvas ref={ref} aria-hidden className={className} />
}


/**
 * The phone's own hero: the map rains in dot by dot, then answers the hand holding it.
 * Swipe through it and the dots scatter like sand; tap and a shockwave rolls out;
 * tap delhi for a hello; tilt the phone and the map moves in depth.
 */
function PhoneIndia({ className }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const tilt = useRef({ x: 0, y: 0, sx: 0, sy: 0, base: null })
  const [tiltState, setTiltState] = useState('idle') // idle | on | none
  const [hint, setHint] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) setTiltState('none')
  }, [])

  const onOrient = useRef((e) => {
    if (e.beta == null || e.gamma == null) return
    const t = tilt.current
    if (!t.base) t.base = { b: e.beta, g: e.gamma }
    t.x = Math.max(-1, Math.min(1, (e.gamma - t.base.g) / 25))
    t.y = Math.max(-1, Math.min(1, (e.beta - t.base.b) / 25))
  })
  const enableTilt = async () => {
    try {
      const D = window.DeviceOrientationEvent
      if (D && typeof D.requestPermission === 'function') {
        const res = await D.requestPermission()
        if (res !== 'granted') return setTiltState('none')
      }
      window.addEventListener('deviceorientation', onOrient.current)
      setTiltState('on')
    } catch {
      setTiltState('none')
    }
  }
  useEffect(() => () => window.removeEventListener('deviceorientation', onOrient.current), [])

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    const map = getMapDots()
    const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })
    const dots = map.map(([mx, my]) => ({
      mx,
      my,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      z: 0.35 + Math.random() * 1.1,
      red: Math.random() < 0.035,
      delay: reduce ? 0 : 0.15 + Math.random() * 0.9 + (my / INDIA.h) * 0.9,
      live: reduce,
    }))
    const shocks = []
    const finger = { x: 0, y: 0, vx: 0, vy: 0, on: false, downX: 0, downY: 0, downT: 0, moved: 0 }
    let hello = 0
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let on = true
    let geo = { ox: 0, oy: 0, s: 1 }
    const start = performance.now()
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
      // the canvas is only the top 46svh of the hero, so the map can never run into the text below it
      const box = { x: w * 0.08, y: h * 0.163, w: w * 0.84, h: h * 0.652 }
      const s = Math.min(box.w / INDIA.w, box.h / INDIA.h)
      geo = { s, ox: box.x + (box.w - INDIA.w * s) / 2, oy: box.y + (box.h - INDIA.h * s) / 2 }
      // before they fall, every dot waits somewhere above the screen
      for (const d of dots) if (!d.live) {
        d.x = (Math.random() - 0.5) * w * 0.6
        d.y = -h * (0.35 + Math.random() * 0.5)
      }
    }
    const delhi = () => [geo.ox + INDIA.delhi[0] * geo.s, geo.oy + INDIA.delhi[1] * geo.s]

    const draw = (now) => {
      const t = (now - start) / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const tl = tilt.current
      tl.sx += (tl.x - tl.sx) * 0.08
      tl.sy += (tl.y - tl.sy) * 0.08
      const dot = Math.max(1.6, geo.s * 5.4)
      const [px, py] = delhi()
      for (const d of dots) {
        if (!d.live && t > d.delay) d.live = true
        const hx = geo.ox + d.mx * geo.s + tl.sx * d.z * 16
        const hy = geo.oy + d.my * geo.s + tl.sy * d.z * 12
        if (d.live) {
          const sx = hx + d.x
          const sy = hy + d.y
          // the finger ploughs through, dragging dots along its path
          if (finger.on) {
            const dx = sx - finger.x
            const dy = sy - finger.y
            const d2 = dx * dx + dy * dy
            if (d2 < 3600) {
              const k = 1 - d2 / 3600
              const dl = Math.sqrt(d2) || 1
              d.vx += (dx / dl) * k * 1.1 + finger.vx * k * 0.12
              d.vy += (dy / dl) * k * 1.1 + finger.vy * k * 0.12
            }
          }
          for (const sh of shocks) {
            const age = (now - sh.t0) / 1000
            const r = age * sh.speed
            const dx = sx - sh.x
            const dy = sy - sh.y
            const dl = Math.sqrt(dx * dx + dy * dy) || 1
            const band = Math.abs(dl - r)
            if (band < 22) {
              const f = (1 - band / 22) * sh.power * Math.max(0, 1 - age / 1.4)
              d.vx += (dx / dl) * f
              d.vy += (dy / dl) * f
            }
          }
          d.vx += -d.x * 0.05
          d.vy += -d.y * 0.05
          d.vx *= 0.84
          d.vy *= 0.84
          d.x += d.vx
          d.y += d.vy
        }
        const sx = hx + d.x
        const sy = hy + d.y
        const lift = Math.min(1, Math.hypot(d.x, d.y) / 40)
        const sz = dot * (0.85 + d.z * 0.25) * (1 + lift * 0.4)
        const a = d.live ? 0.5 + d.z * 0.3 : 0
        ctx.fillStyle = d.red || lift > 0.9 ? `rgba(224,60,36,${Math.min(1, a + 0.15)})` : `rgba(20,20,20,${a})`
        ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz)
      }
      for (let i = shocks.length - 1; i >= 0; i--) {
        const sh = shocks[i]
        const age = (now - sh.t0) / 1000
        if (age > 1.4) {
          shocks.splice(i, 1)
          continue
        }
        ctx.strokeStyle = `rgba(224,60,36,${0.35 * (1 - age / 1.4)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(sh.x, sh.y, age * sh.speed, 0, Math.PI * 2)
        ctx.stroke()
      }
      // delhi
      const arrive = reduce ? 1 : Math.min(1, Math.max(0, (t - 2.2) / 0.6))
      if (arrive > 0) {
        const pulse = (t * 0.6) % 1
        ctx.globalAlpha = arrive
        ctx.strokeStyle = `rgba(224,60,36,${0.6 * (1 - pulse)})`
        ctx.beginPath()
        ctx.arc(px, py, 6 + pulse * 22, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = '#e03c24'
        ctx.beginPath()
        ctx.arc(px, py, 5.5, 0, Math.PI * 2)
        ctx.fill()
        const lx = px + 40
        ctx.strokeStyle = 'rgba(20,20,20,0.5)'
        ctx.beginPath()
        ctx.moveTo(px + 9, py)
        ctx.lineTo(lx, py)
        ctx.stroke()
        ctx.font = '500 11px "Geist Mono", ui-monospace, monospace'
        ctx.textAlign = 'left'
        const greet = now - hello < 2600
        const top = greet ? 'namaste from' : 'new delhi'
        const bottom = greet ? 'new delhi 👋' : `${clock.format(new Date())} ist`
        const tw = Math.max(ctx.measureText(top).width, ctx.measureText(bottom).width)
        ctx.fillStyle = greet ? 'rgba(224,60,36,0.96)' : 'rgba(238,236,230,0.94)'
        ctx.fillRect(lx + 2, py - 17, tw + 16, 36)
        ctx.strokeStyle = 'rgba(20,20,20,0.18)'
        ctx.strokeRect(lx + 2.5, py - 16.5, tw + 15, 35)
        ctx.fillStyle = greet ? '#fff' : 'rgba(20,20,20,0.9)'
        ctx.fillText(top, lx + 10, py - 3)
        ctx.fillStyle = greet ? 'rgba(255,255,255,0.8)' : 'rgba(20,20,20,0.5)'
        ctx.fillText(bottom, lx + 10, py + 12)
        ctx.globalAlpha = 1
      }
      finger.vx *= 0.6
      finger.vy *= 0.6
      if (on) raf = requestAnimationFrame(draw)
    }

    const pos = (e) => {
      const b = cv.getBoundingClientRect()
      return [e.clientX - b.left, e.clientY - b.top]
    }
    const down = (e) => {
      const [x, y] = pos(e)
      Object.assign(finger, { x, y, vx: 0, vy: 0, on: true, downX: x, downY: y, downT: performance.now(), moved: 0 })
      setHint(false)
    }
    const move = (e) => {
      if (!finger.on) return
      const [x, y] = pos(e)
      finger.vx = x - finger.x
      finger.vy = y - finger.y
      finger.moved += Math.hypot(finger.vx, finger.vy)
      finger.x = x
      finger.y = y
    }
    const up = () => {
      if (!finger.on) return
      finger.on = false
      // a tap, not a swipe: roll out a shockwave, a bigger one (and a hello) on delhi
      if (finger.moved < 10 && performance.now() - finger.downT < 350) {
        const [px, py] = delhi()
        const onDelhi = Math.hypot(finger.x - px, finger.y - py) < 34
        shocks.push({ x: onDelhi ? px : finger.x, y: onDelhi ? py : finger.y, t0: performance.now(), speed: onDelhi ? 380 : 280, power: onDelhi ? 1.1 : 0.7 })
        if (onDelhi) hello = performance.now()
        buzz(onDelhi ? [10, 40, 10] : 8)
      }
    }
    const cancel = () => (finger.on = false)
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting
      cancelAnimationFrame(raf)
      if (on) raf = requestAnimationFrame(draw)
    })
    io.observe(cv)
    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerup', up)
    cv.addEventListener('pointercancel', cancel)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      cv.removeEventListener('pointerdown', down)
      cv.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerup', up)
      cv.removeEventListener('pointercancel', cancel)
    }
  }, [reduce])

  return (
    <>
      <canvas ref={ref} aria-hidden className={clsx(className, 'touch-pan-y')} />
      <div className="absolute inset-x-5 top-[39.5svh] z-10 flex items-center justify-between gap-3">
        <AnimatePresence>
          {hint && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 2.6 }}
              className="pointer-events-none flex items-center gap-2 font-mono text-[11.5px] text-char/55">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
              </span>
              swipe the map · tap delhi
            </motion.p>
          )}
        </AnimatePresence>
        {tiltState !== 'none' && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
            onClick={() => (tiltState === 'on' ? ((tilt.current.base = null), setTiltState('on')) : enableTilt())}
            className={clsx(
              'ml-auto inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 font-mono text-[11.5px] transition-colors',
              tiltState === 'on' ? 'border-char bg-char text-sand' : 'border-char/25 text-char/75',
            )}>
            <span aria-hidden>↻</span> {tiltState === 'on' ? 'tilting · recentre' : 'tilt to play'}
          </motion.button>
        )}
      </div>
    </>
  )
}

export function Hero() {
  const wide = useWide()
  const title = C.hero.title.replaceAll('*', '')
  const words = title.split(' ')
  return (
    <section id="top" className="on-paper relative min-h-[100svh] overflow-hidden bg-sand text-char">
      {wide ? <DotIndia className="absolute inset-0 size-full" /> : <PhoneIndia className="absolute inset-x-0 top-0 h-[46svh] w-full" />}
      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-10 pt-[46svh] md:px-10 md:pb-14 md:pt-32">
        <motion.p className={clsx(label, 'pointer-events-auto')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          (mehul dehury) — product &amp; communication designer
        </motion.p>
        <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.6rem,5.6vw,6rem)] font-medium leading-[0.98] tracking-[-0.05em] text-char md:max-w-[12ch]">
          {words.map((w, i) => (
            <Fragment key={i}>
              {/* the extra room below keeps the tails of g, p and y from being clipped */}
              <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.35 + i * 0.04 }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 && ' '}
            </Fragment>
          ))}
        </h1>
        <motion.div
          className="pointer-events-auto mt-8 grid gap-7 border-t border-char/25 pt-6 md:mt-10 md:border-t-0 md:grid-cols-[minmax(0,26rem)_1fr] md:items-end md:gap-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.9 }}
        >
          <p className="font-mono text-[13.5px] leading-[1.75] text-char/75">
            {C.hero.headline} based in new delhi, working with teams anywhere.
          </p>
          <div className="flex flex-wrap items-center gap-4 md:justify-end">
            <a href={C.links.getInTouch} target="_blank" rel="noreferrer" className={pillDark}>
              <RollText text="get in touch" /> <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              onClick={(e) => (e.preventDefault(), scrollToTarget('#work'))}
              className="border-b border-char/40 pb-0.5 font-mono text-[13px] text-char transition-colors hover:border-ember hover:text-ember"
            >
              see the work
            </a>
          </div>
        </motion.div>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-[12px] text-char/55 md:grid-cols-4">
          {C.hero.meta.map((m) => (
            <p key={m.k}>
              <span className="text-char/35">{m.k}</span>
              <br />
              <span className="text-char/80">{m.v}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================== clients ============================== */

export function Clients() {
  return (
    <section aria-label="Clients" className="on-paper bg-sand px-5 py-20 text-char md:px-10 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[18ch] font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-[1.02] tracking-[-0.04em] text-char">
            {C.clients.heading}
          </h2>
          <p className={label}>clients · {String(C.clients.logos.length).padStart(2, '0')}</p>
        </div>
        <div role="list" className="mt-10 grid grid-cols-2 gap-2.5 md:mt-12 md:grid-cols-3 md:gap-4">
          {C.clients.logos.map((logo, i) => (
            <FlipTile key={logo.name} logo={logo} i={i} />
          ))}
        </div>
        <p className="mt-5 font-mono text-[12px] text-char/45">
          <span className="md:hidden">tap a logo to see what i did there</span>
          <span className="hidden md:inline">hover a logo to see what i did there</span>
        </p>
      </div>
    </section>
  )
}

/** A client's logo that turns over to say what the work was; it tilts toward the pointer on the way. */
function FlipTile({ logo, i }) {
  const [open, setOpen] = useState(false)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 220, damping: 20 })
  const sry = useSpring(ry, { stiffness: 220, damping: 20 })
  const reduce = useReducedMotion()
  const tilt = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const b = e.currentTarget.getBoundingClientRect()
    rx.set(((e.clientY - b.top) / b.height - 0.5) * -10)
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 10)
  }
  const Back = logo.href ? 'a' : 'div'
  return (
    <FadeUp delay={i * 0.06}>
      <div
        role="listitem"
        className="relative h-44 [perspective:1000px] md:h-56"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
        onPointerMove={tilt}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setOpen(false)
          rx.set(0)
          ry.set(0)
        }}>
        <motion.div className="relative size-full" style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}>
          <motion.div
            className="relative size-full"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: open ? 180 : 0 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 160, damping: 20 }}>
            {/* front */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={`${logo.name}: what i did there`}
              className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-char/12 bg-[#f6f4ef] p-4 text-left [backface-visibility:hidden] md:p-5">
              <span className="flex items-center justify-between font-mono text-[11.5px] text-char/40">
                {String(i + 1).padStart(2, '0')}
                <span aria-hidden className="text-base leading-none text-char/30">↻</span>
              </span>
              <span className="grid flex-1 place-items-center brightness-0 opacity-75">
                <Logo logo={logo} />
              </span>
              <span className="font-mono text-[12px] text-char/60">{logo.name.toLowerCase()}</span>
            </button>
            {/* back */}
            <Back
              {...(logo.href ? { href: logo.href } : {})}
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              onClick={logo.href ? undefined : () => setOpen(false)}
              className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-char p-4 text-sand [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-5">
              <span className="flex items-center justify-between font-mono text-[11.5px] text-sand/50">
                {logo.via}
                {logo.href && <ArrowUpRight className="size-4 text-ember" />}
              </span>
              <span className="text-[15px] font-medium leading-snug tracking-[-0.02em] !text-sand md:text-[19px]">{logo.note}</span>
              <span className="font-mono text-[12px] text-ember">{logo.name.toLowerCase()}</span>
            </Back>
          </motion.div>
        </motion.div>
      </div>
    </FadeUp>
  )
}
/* ============================== statement ============================== */

function Word({ children, progress, range }) {
  const color = useTransform(progress, range, ['rgba(20,20,20,0.16)', 'rgba(20,20,20,1)'])
  return <motion.span style={{ color }}>{children}</motion.span>
}

/** Words darken one by one as the section scrolls past. */
function InkWords({ text, className }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Fragment key={i}>
            <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </p>
  )
}

export function Approach() {
  return (
    <section id="intro" className="on-paper bg-sand px-5 pb-24 pt-10 text-char md:px-10 md:pb-36">
      <div className="mx-auto grid max-w-[1400px] gap-8 border-t border-char/20 pt-8 md:grid-cols-[14rem_1fr]">
        <p className={label}>the approach</p>
        <div>
          <InkWords
            text={`i design at the intersection of ${C.approach.left} and ${C.approach.right} — starting with research, ending with screens people can actually use.`}
            className="max-w-[24ch] font-display text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.045em]"
          />
        </div>
      </div>
    </section>
  )
}

/* ============================== case studies ============================== */

function ProjectPanel({ project, index, total }) {
  const ref = useRef(null)
  const study = caseStudies[project.slug]
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['18%', '-62%'])
  const scale = useTransform(scrollYProgress, [0.15, 0.45], [0.84, 1])
  const rotate = useTransform(scrollYProgress, [0.15, 0.45], [-2.5, 0])
  const bg = deep(project.tint)
  const year = study?.meta.find((m) => m.label === 'year')?.value.split(' ')[0]
  const words = `${project.title} · `.repeat(3)
  return (
    <div ref={ref} className="relative h-[165vh] md:h-[190vh]" style={{ background: bg }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-14 md:justify-start md:pt-0">
        <p className="relative z-10 mx-auto w-full max-w-[1400px] px-5 font-mono text-[12.5px] text-white/55 md:px-10 md:pt-28">
          selected work · {index + 1} / {total}
        </p>
        <motion.p
          aria-hidden
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-[62%] whitespace-nowrap font-display text-[clamp(8rem,24vw,24rem)] font-medium leading-none tracking-[-0.06em] text-sand/90"
          style={{ x }}
        >
          {words}
        </motion.p>
        <motion.a
          href={`#/work/${project.slug}`}
          data-cursor="view"
          data-cursor-label="view"
          aria-label={`${project.title} — read the case study`}
          className="group relative z-10 mx-auto mt-4 block w-[min(90vw,calc(100svh-360px))] overflow-hidden md:mt-6 sm:w-[min(880px,90vw,calc((100svh-330px)*1.6))] rounded-2xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
          style={{ scale, rotate, background: deep(project.tint, 0.11) }}
        >
          <DeviceStage project={project} theme={study?.theme} className="aspect-square sm:aspect-[16/10]" />
        </motion.a>
        <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1400px] flex-col gap-5 px-5 md:mt-auto md:flex-row md:items-end md:justify-between md:px-10 md:pb-10">
          <div className="max-w-2xl">
            <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.04em] text-white">{project.title}</h3>
            <p className="mt-3 font-mono text-[12.5px] text-white/60">
              {project.tags.join(' · ')}
              {year && ` · ${year}`}
            </p>
            <p className="mt-2 line-clamp-2 font-mono text-[12.5px] leading-relaxed text-white/75 md:line-clamp-none">{project.description}</p>
          </div>
          <a href={`#/work/${project.slug}`} className={clsx(pillLine(true), 'w-full shrink-0 justify-center md:w-fit md:justify-start')}>
            <RollText text="read case study" /> <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}


/**
 * The case studies as a carousel: the chosen project sits large in the middle, its neighbours
 * angle away on either side, the page floods with its colour and its name drifts past behind.
 * Drag or swipe the stage, use the arrows or keys, or pick a project on the timeline; it moves on by itself
 * while it's on screen and nobody is touching it.
 */
function CaseCarousel({ projects }) {
  const n = projects.length
  const [active, setActive] = useState(0)
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [hold, setHold] = useState(false)
  const [size, setSize] = useState({ w: 1200, card: 620 })
  const stage = useRef(null)
  const press = useRef({ x: 0, moved: 0, id: null })
  const wide = useWide()
  const reduce = useReducedMotion()
  const inView = useInView(stage, { amount: 0.45 })
  const p = projects[active]
  const study = caseStudies[p.slug]
  const year = study?.meta.find((m) => m.label === 'year')?.value.split(' ')[0]
  const step = size.card * (wide ? 0.82 : 0.9)
  const AUTO = 6500
  const playing = inView && !hold && !dragging && !reduce

  useEffect(() => {
    const el = stage.current
    const measure = () => {
      const w = el.clientWidth
      setSize({ w, card: wide ? Math.min(900, w * 0.54) : w * 0.8 })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [wide])

  const go = (k) => setActive(((k % n) + n) % n)
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => go(active + 1), AUTO)
    return () => clearTimeout(t)
  }, [playing, active])

  const onDown = (e) => {
    press.current = { x: e.clientX, moved: 0, id: e.pointerId }
    setDragging(true)
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onMove = (e) => {
    if (!dragging) return
    const dx = e.clientX - press.current.x
    press.current.moved = Math.max(press.current.moved, Math.abs(dx))
    setDrag(dx)
  }
  const onUp = () => {
    if (!dragging) return
    setDragging(false)
    if (Math.abs(drag) > step * 0.18) go(active + (drag < 0 ? 1 : -1))
    setDrag(0)
  }

  const cardH = size.card / (wide ? 1.6 : 0.8)
  const words = `${p.title} — `.repeat(4)

  return (
    <motion.div
      className="relative overflow-hidden pb-10 pt-20 md:pb-14 md:pt-24"
      animate={{ backgroundColor: deep(p.tint) }}
      transition={{ duration: 0.9, ease: EASE_OUT }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHold(false)}>
      {/* the project's name, drifting past behind the cards */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={p.slug}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}>
          <p className="flex w-max animate-[logo-drift_38s_linear_infinite] whitespace-nowrap font-display text-[clamp(7rem,22vw,22rem)] font-medium leading-none tracking-[-0.06em] text-sand/[0.88]">
            <span>{words}</span>
            <span>{words}</span>
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex max-w-[1400px] items-center justify-between px-5 font-mono text-[12.5px] text-white/60 md:px-10">
        <span>
          selected work · {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <span className="hidden md:inline">drag, or use ← →</span>
        <span className="md:hidden">swipe →</span>
      </div>

      {/* the stage */}
      <div
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label="case studies"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(active + 1)
          if (e.key === 'ArrowLeft') go(active - 1)
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={clsx('relative z-10 mt-8 touch-pan-y select-none outline-none [perspective:1600px]', dragging ? 'cursor-grabbing' : 'cursor-grab')}
        style={{ height: cardH + 40 }}>
        {projects.map((proj, k) => {
          let d = k - active
          if (d > n / 2) d -= n
          if (d < -n / 2) d += n
          const off = d + drag / step
          const a = Math.abs(off)
          const front = d === 0
          const st = caseStudies[proj.slug]
          return (
            <motion.div
              key={proj.slug}
              className="absolute left-1/2 top-5"
              style={{ width: size.card, marginLeft: -size.card / 2, zIndex: 20 - Math.round(a * 4) }}
              animate={{
                x: off * step,
                rotateY: reduce ? 0 : Math.max(-40, Math.min(40, -off * 24)),
                scale: 1 - Math.min(a, 2) * 0.14,
                opacity: a > 1.7 ? 0 : 1 - Math.min(a, 1.5) * 0.35,
                filter: `brightness(${1 - Math.min(a, 1) * 0.35})`,
              }}
              transition={dragging ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 26 }}>
              <a
                href={`#/work/${proj.slug}`}
                draggable={false}
                tabIndex={front ? 0 : -1}
                aria-label={front ? `${proj.title} — read the case study` : `show ${proj.title}`}
                data-cursor={front ? 'view' : undefined}
                data-cursor-label={front ? 'view' : undefined}
                onClick={(e) => {
                  if (press.current.moved > 6) return e.preventDefault()
                  if (!front) {
                    e.preventDefault()
                    go(k)
                  }
                }}
                className="block overflow-hidden rounded-2xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/10 md:rounded-[22px]"
                style={{ background: deep(proj.tint, 0.11) }}>
                <DeviceStage project={proj} theme={st?.theme} className={wide ? 'aspect-[16/10]' : 'aspect-[4/5]'} />
              </a>
            </motion.div>
          )
        })}
      </div>

      {/* what it is */}
      <div className="relative z-10 mx-auto mt-6 grid max-w-[1400px] gap-6 px-5 md:mt-10 md:grid-cols-[1fr_auto] md:items-end md:px-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="max-w-2xl">
            <h3 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.045em] text-white">{p.title}</h3>
            <p className="mt-3 font-mono text-[12.5px] text-white/60">
              {p.tags.join(' · ')}
              {year && ` · ${year}`}
            </p>
            <p className="mt-2 line-clamp-2 font-mono text-[12.5px] leading-relaxed text-white/75 md:line-clamp-none">{p.description}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="previous case study"
            onClick={() => go(active - 1)}
            className="grid size-12 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-char">
            <ArrowRight className="size-4 rotate-180" />
          </button>
          <button
            type="button"
            aria-label="next case study"
            onClick={() => go(active + 1)}
            className="grid size-12 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-char">
            <ArrowRight className="size-4" />
          </button>
          <a href={`#/work/${p.slug}`} className={clsx(pillLine(true), 'h-12 flex-1 justify-center md:flex-none')}>
            <RollText text="read case study" /> <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>

      {/* the timeline: every project, the current one filling up until the carousel moves on */}
      <div className="relative z-10 mx-auto mt-8 grid max-w-[1400px] grid-cols-4 gap-2 px-5 md:mt-12 md:gap-4 md:px-10">
        {projects.map((proj, k) => (
          <button key={proj.slug} type="button" onClick={() => go(k)} className="group text-left" aria-label={`show ${proj.title}`} aria-current={k === active}>
            <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/20">
              {k === active && (
                <motion.span
                  key={`${proj.slug}-${playing}`}
                  className="absolute inset-y-0 left-0 bg-white"
                  initial={{ width: playing ? '0%' : '100%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: playing ? AUTO / 1000 : 0, ease: 'linear' }}
                />
              )}
            </span>
            <span className={clsx('mt-2.5 hidden font-mono text-[12px] transition-colors md:block', k === active ? 'text-white' : 'text-white/45 group-hover:text-white/75')}>
              {String(k + 1).padStart(2, '0')} · {proj.title}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}

export function CaseStudies() {
  const group = C.work.caseStudies
  return (
    <section id="work" className="scroll-mt-0">
      <div className="on-paper bg-sand px-5 pb-16 pt-4 text-char md:px-10 md:pb-20">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 border-t border-char/20 pt-8 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-medium leading-[0.9] tracking-[-0.055em] text-char">selected work</h2>
          <p className="max-w-sm font-mono text-[13px] leading-[1.7] text-char/65">{group.sub}</p>
        </div>
      </div>
      {group.projects.map((p, i) => (
        <ProjectPanel key={p.slug} project={p} index={i} total={group.projects.length} />
      ))}
    </section>
  )
}

/* ============================== client work ============================== */

export function ClientWork() {
  const group = C.work.realWork
  const rail = useRef(null)
  const [cur, setCur] = useState(0)
  // on phones the cards are a swipeable rail: track which one is centred
  const onScroll = () => {
    const el = rail.current
    if (!el || !el.children.length) return
    const w = el.children[0].getBoundingClientRect().width
    setCur(Math.max(0, Math.min(group.projects.length - 1, Math.round(el.scrollLeft / (w + 16)))))
  }
  const go = (k) => {
    const el = rail.current
    const c = el?.children[k]
    if (c) el.scrollTo({ left: c.offsetLeft - el.offsetLeft - 20, behavior: 'smooth' })
  }
  return (
    <section id={group.id} className="on-paper scroll-mt-20 bg-sand px-5 py-24 text-char md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.045em] text-char">{group.heading}</h2>
          <p className="max-w-sm font-mono text-[13px] leading-[1.7] text-char/65">{group.sub}</p>
        </div>
        <div
          ref={rail}
          onScroll={onScroll}
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] md:mx-0 md:mt-14 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {group.projects.map((p, i) => (
            <FadeUp key={p.slug} delay={i * 0.08} className="h-full w-[86%] shrink-0 snap-start md:w-auto">
              <ClientCard p={p} i={i} />
            </FadeUp>
          ))}
        </div>
        {/* phone only: where you are in the rail */}
        <div className="mt-5 flex items-center justify-between md:hidden">
          <div className="flex gap-2">
            {group.projects.map((p, k) => (
              <button
                key={p.slug}
                type="button"
                aria-label={`show ${p.title}`}
                onClick={() => go(k)}
                className="grid h-8 place-items-center"
              >
                <span
                  className="block h-1.5 rounded-full transition-all duration-300"
                  style={{ width: k === cur ? 28 : 8, background: k === cur ? p.tint : 'rgba(20,20,20,.25)' }}
                />
              </button>
            ))}
          </div>
          <span className="font-mono text-[12.5px] text-char/60">
            {String(cur + 1).padStart(2, '0')} / {String(group.projects.length).padStart(2, '0')} · swipe
          </span>
        </div>
      </div>
    </section>
  )
}

/** One client project: its real screens play in a browser window, with the numbers that describe the work. */
function ClientCard({ p, i }) {
  const sc = showcases[p.slug]
  const href = sc ? `#/work/${p.slug}` : p.href
  const reel = p.reel ?? []
  const stats = (sc?.stats ?? []).slice(0, 3)
  const screens = sc?.stats?.find((s) => s.label === 'screens')?.value
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()
  const [at, setAt] = useState(0)
  const [hold, setHold] = useState(false)
  const playing = inView && !hold && !reduce && reel.length > 1
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setAt((a) => (a + 1) % reel.length), 2800)
    return () => clearTimeout(t)
  }, [playing, at, reel.length])
  const bg = deepTone(p.tint, 0.13)
  return (
    <article
      ref={ref}
      className="group relative flex h-full flex-col overflow-hidden rounded-[22px] text-white md:rounded-[28px]"
      style={{ background: bg }}
    >
      {/* the brand colour glows behind the window */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-60"
        style={{ background: p.tint }}
      />
      <div className="relative flex items-center justify-between gap-4 px-5 pt-5 font-mono text-[12.5px] text-white/70 md:px-8 md:pt-8">
        <span>
          {String(i + 1).padStart(2, '0')} <span className="text-white/40">·</span> {p.client}
        </span>
        <span className="hidden sm:inline">{p.tags.join(' · ')}</span>
      </div>
      <a href={href} className="relative px-5 pt-3 md:px-8 md:pt-4">
        <h3 className="font-display text-[clamp(2.6rem,5.4vw,5rem)] font-medium leading-[0.92] tracking-[-0.055em] text-white">{p.title}</h3>
      </a>

      {/* the browser window */}
      <div
        className="relative mx-5 mt-6 md:mx-8 md:mt-8"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
        onPointerLeave={() => setHold(false)}
      >
        <a href={href} aria-label={`see the ${p.title} screens`} className="block overflow-hidden rounded-xl bg-black/40 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/15">
          <div className="flex items-center gap-3 border-b border-white/10 px-3.5 py-2.5">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="size-2.5 rounded-full bg-white/25" />
            </span>
            <span className="mx-auto truncate rounded-md bg-white/10 px-3 py-0.5 font-mono text-[11.5px] text-white/70">{p.url}</span>
            <span className="w-[42px]" />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-black">
            {reel.map((r, k) => (
              <motion.img
                key={r.src}
                src={img(r.src)}
                alt={k === at ? `${p.title}: ${r.label}` : ''}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="absolute inset-0 size-full object-cover object-top"
                initial={false}
                animate={{ opacity: k === at ? 1 : 0, scale: k === at ? 1 : 1.04 }}
                transition={{ duration: 0.7, ease: EASE_OUT }}
              />
            ))}
            <AnimatePresence mode="wait">
              <motion.span
                key={at}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1.5 font-mono text-[11.5px] text-white backdrop-blur-sm"
              >
                {reel[at]?.label}
              </motion.span>
            </AnimatePresence>
          </div>
        </a>
        {/* one segment per flow: it fills while that flow plays, and a tap jumps to it */}
        <div className="mt-3 flex gap-1.5">
          {reel.map((r, k) => (
            <button
              key={r.src}
              type="button"
              aria-label={`show ${r.label}`}
              onClick={() => setAt(k)}
              className="relative h-6 flex-1"
            >
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15">
                <motion.span
                  key={`${k}-${at}-${playing}`}
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ background: p.tint }}
                  initial={{ width: k < at ? '100%' : '0%' }}
                  animate={{ width: k <= at ? '100%' : '0%' }}
                  transition={{ duration: k === at && playing ? 2.8 : 0.3, ease: 'linear' }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* the work, in numbers */}
      {stats.length > 0 && (
        <dl className="relative mx-5 mt-5 grid grid-cols-3 border-t border-white/15 md:mx-8">
          {stats.map((s, k) => (
            <div key={s.label} className={clsx('pt-4', k > 0 && 'border-l border-white/15 pl-4 md:pl-6')}>
              <dd className="font-display text-[clamp(1.9rem,3vw,2.8rem)] font-medium leading-none tracking-[-0.045em] tabular-nums text-white">{s.value}</dd>
              <dt className="mt-1.5 font-mono text-[12px] text-white/60">{s.label}</dt>
            </div>
          ))}
        </dl>
      )}

      <div className="relative mt-auto flex flex-col gap-5 px-5 pb-5 pt-6 md:px-8 md:pb-8 md:pt-8">
        <p className="max-w-[44ch] text-[15px] leading-[1.6] text-white/75">{p.description}</p>
        <a
          href={href}
          className="inline-flex w-full items-center justify-between gap-4 rounded-full bg-white px-6 py-3.5 font-mono text-[13px] font-medium transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto sm:self-start"
          style={{ color: bg }}
        >
          {screens ? `see all ${screens} screens` : 'see the screens'}
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
        </a>
      </div>
    </article>
  )
}

/* ============================== services ============================== */

const SERVICE_TONES = ['#e03024', '#141414', '#2f5d50', '#c98a2b']

/** Services as a switchboard: one row open at a time, flooding with its own colour. */
export function Services() {
  const items = C.services.items
  const [open, setOpen] = useState(0)
  return (
    <section id="services" className="on-paper scroll-mt-20 bg-sand px-5 py-24 text-char md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px] border-t border-char/20 pt-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <h2 className="font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.055em] text-char">what i do</h2>
          <InkWords
            text={`${C.services.sub} four services, one aim: people understand the product and want to use it.`}
            className="max-w-md font-display text-[clamp(1.2rem,1.7vw,1.5rem)] leading-snug tracking-[-0.02em]"
          />
        </div>
        <ul className="mt-14 border-t border-char md:mt-20">
          {items.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon] ?? PenTool
            const on = open === i
            const tone = SERVICE_TONES[i % SERVICE_TONES.length]
            return (
              <li key={s.title} className="border-b border-char">
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
                  className="relative block w-full overflow-hidden text-left"
                >
                  {/* the colour floods up from the bottom */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 origin-bottom"
                    style={{ background: tone }}
                    initial={false}
                    animate={{ scaleY: on ? 1 : 0 }}
                    transition={{ duration: 0.55, ease: EASE_OUT }}
                  />
                  <span
                    className={clsx(
                      'relative grid grid-cols-[auto_1fr_auto] items-center gap-4 px-1 py-6 transition-colors duration-300 md:gap-8 md:px-4 md:py-8',
                      on ? 'text-white' : 'text-char',
                    )}
                  >
                    <span className={clsx('font-mono text-[12.5px] tabular-nums', on ? 'text-white/70' : 'text-char/45')}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[clamp(1.9rem,4.6vw,4.2rem)] font-medium leading-none tracking-[-0.05em]">
                      <span className={on ? 'text-white' : 'text-char'}>{s.title}</span>
                    </span>
                    <motion.span
                      className={clsx('grid size-11 place-items-center rounded-full border md:size-14', on ? 'border-white/40' : 'border-char/25')}
                      animate={{ rotate: on ? 0 : -45 }}
                      transition={{ duration: 0.5, ease: EASE_OUT }}
                    >
                      <Icon className="size-4 md:size-5" strokeWidth={1.6} />
                    </motion.span>
                  </span>
                  <motion.span
                    className="relative block overflow-hidden"
                    initial={false}
                    animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: EASE_OUT }}
                  >
                    <span className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 px-1 pb-7 md:grid-cols-[auto_1fr_auto] md:gap-x-8 md:px-4 md:pb-9">
                      <span aria-hidden className="invisible font-mono text-[12.5px]">00</span>
                      <span className="max-w-xl font-mono text-[13.5px] leading-[1.7] text-white/85">{s.line}</span>
                      <span className="col-start-2 font-mono text-[12px] text-white/60 md:col-start-auto">
                        service {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                      </span>
                    </span>
                  </motion.span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ============================== coca-cola ============================== */

const COKE = '#a3121a'

function CountTo({ to, className, style }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} className={className} style={style}>
      {n}
    </span>
  )
}

/** A wall of campaign posters that drifts sideways as the page scrolls; any poster opens large. */
function PosterWall({ items, onOpen }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rowA = useTransform(scrollYProgress, [0, 1], ['4%', '-22%'])
  const rowB = useTransform(scrollYProgress, [0, 1], ['-24%', '2%'])
  const half = Math.ceil(items.length / 2)
  const rows = [items.slice(0, half), items.slice(half)]
  return (
    <div ref={ref} className="relative -mx-5 flex flex-col gap-4 overflow-hidden py-2 md:-mx-10 md:gap-6">
      {rows.map((row, r) => (
        <motion.ul key={r} className="flex w-max gap-4 pl-5 md:gap-6 md:pl-10" style={{ x: r ? rowB : rowA }}>
          {[...row, ...row].map((it, k) => (
            <li key={`${it.src}-${k}`} className={clsx('shrink-0', (k + r) % 2 ? 'mt-6' : '')}>
              <button
                type="button"
                onClick={() => onOpen(it.i)}
                data-cursor="view"
                data-cursor-label="view"
                aria-label={`${it.title} — ${it.kind}, open larger`}
                className="group block text-left"
                tabIndex={k >= row.length ? -1 : 0}
              >
                <span
                  className="relative block h-[230px] overflow-hidden rounded-md bg-black/30 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-transform duration-500 group-hover:-translate-y-1.5 md:h-[330px]"
                  style={{ aspectRatio: `${it.w} / ${it.h}`, rotate: `${((k * 7 + r * 3) % 5) - 2}deg` }}
                >
                  <img src={thumb(it.src)} alt={`${it.title} — ${it.kind}`} loading="lazy" decoding="async" className="size-full object-cover object-top" />
                  {it.motion && (
                    <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11px] text-white">
                      <span className="size-1.5 animate-pulse rounded-full bg-ember" /> animated
                    </span>
                  )}
                </span>
                <span className="mt-3 block max-w-[220px] font-mono text-[11.5px] leading-snug text-white/55">
                  {it.phase} · {it.kind}
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
      ))}
    </div>
  )
}

/** The brand's sweep of ribbon behind the band, drawn in as it comes into view. */
function Ribbon() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  return (
    <svg ref={ref} aria-hidden viewBox="0 0 1440 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[6%] h-[46%] w-full">
      <path d="M-40 420 C 260 180, 520 520, 820 330 S 1260 120, 1480 260" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="90" strokeLinecap="round" />
      <motion.path
        d="M-40 470 C 260 230, 520 570, 820 380 S 1260 170, 1480 310"
        fill="none"
        stroke="white"
        strokeOpacity="0.55"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: inView ? 1 : 0 }}
        transition={{ duration: 2.2, ease: EASE_OUT }}
      />
    </svg>
  )
}

/** The headline number set in a crown cap, with fizz rising behind it. */
function BottleCap({ value, label }) {
  const teeth = 21
  const pts = []
  for (let k = 0; k < teeth * 2; k++) {
    const r = k % 2 ? 188 : 200
    const t = (k / (teeth * 2)) * Math.PI * 2
    pts.push(`${(200 + r * Math.cos(t)).toFixed(1)},${(200 + r * Math.sin(t)).toFixed(1)}`)
  }
  return (
    <div className="relative mx-auto w-[min(78vw,400px)] md:ml-auto md:mr-0">
      {/* fizz */}
      <div aria-hidden className="pointer-events-none absolute inset-x-6 -top-10 bottom-0">
        {Array.from({ length: 14 }, (_, k) => (
          <span
            key={k}
            className="fizz absolute bottom-0 rounded-full border border-white/60"
            style={{ left: `${(k * 37) % 100}%`, width: 6 + ((k * 5) % 12), height: 6 + ((k * 5) % 12), animationDelay: `${(k * 0.53) % 4}s`, animationDuration: `${3.2 + ((k * 7) % 10) / 4}s` }}
          />
        ))}
      </div>
      <motion.div
        className="relative"
        initial={{ rotate: -40, scale: 0.85, opacity: 0 }}
        whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ type: 'spring', stiffness: 90, damping: 14 }}
      >
        <svg viewBox="0 0 400 400" className="block w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]">
          <polygon points={pts.join(' ')} fill="#fff" />
          <circle cx="200" cy="200" r="160" fill="none" stroke={COKE} strokeOpacity="0.18" strokeWidth="2" />
          <circle cx="200" cy="200" r="150" fill="none" stroke={COKE} strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 6" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <CountTo to={value} className="block font-display text-[clamp(5.5rem,13vw,9.5rem)] font-medium leading-[0.8] tracking-[-0.07em] tabular-nums" style={{ color: COKE }} />
          <p className="mt-3 max-w-[16ch] font-mono text-[12px] leading-snug text-black/65">{label}</p>
        </div>
      </motion.div>
    </div>
  )
}

/** One campaign phase: what it was for on the left, the pieces made for it on the right. */
function PhaseRow({ phase, n, items, onOpen }) {
  return (
    <li className="grid gap-5 border-t border-white/25 py-8 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-10 md:py-10">
      <div>
        <div className="flex items-center gap-3 font-mono text-[12px] text-white/70">
          <span className="grid size-7 place-items-center rounded-full bg-white font-medium" style={{ color: COKE }}>{n}</span>
          <span>phase {String(n).padStart(2, '0')} · {String(items.length).padStart(2, '0')} pieces</span>
        </div>
        <h4 className="mt-4 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-none tracking-[-0.04em] text-white">{phase.label}</h4>
        <p className="mt-3 max-w-[30ch] font-mono text-[12.5px] leading-[1.7] text-white/75">{phase.note}</p>
      </div>
      <ul className="-mx-5 flex snap-x gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
        {items.map((it, k) => (
          <motion.li
            key={it.src}
            className="shrink-0 snap-start"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: k * 0.06, ease: EASE_OUT }}
          >
            <button
              type="button"
              onClick={() => onOpen(it.i)}
              data-cursor="view"
              data-cursor-label="view"
              aria-label={`${it.title} — ${it.kind}, open larger`}
              className="group block text-left"
            >
              <span
                className="relative block h-[230px] overflow-hidden rounded-lg bg-black/30 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] ring-1 ring-white/15 transition-transform duration-500 group-hover:-translate-y-1.5 md:h-[270px]"
                style={{ aspectRatio: `${it.w} / ${it.h}`, maxWidth: '78vw' }}
              >
                <img src={thumb(it.src)} alt={`${it.title} — ${it.kind}`} loading="lazy" decoding="async" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                {it.motion && (
                  <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11px] text-white">
                    <span className="size-1.5 animate-pulse rounded-full bg-ember" /> animated
                  </span>
                )}
              </span>
              <span className="mt-3 block max-w-[220px] font-mono text-[11.5px] leading-snug text-white/70">{it.kind}</span>
            </button>
          </motion.li>
        ))}
      </ul>
    </li>
  )
}

export function Campaign() {
  const E = C.experience
  const flat = E.phases.flatMap((p) => p.items.map((it) => ({ ...it, phase: p.label })))
  const items = flat.map((it, i) => ({ ...it, i }))
  const [open, setOpen] = useState(-1)
  const close = () => setOpen(-1)
  const step = (d) => setOpen((i) => (i + d + flat.length) % flat.length)
  useEffect(() => {
    if (open < 0) return
    setScrollLocked(true)
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1)
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % flat.length)
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + flat.length) % flat.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, flat.length])
  return (
    <section id="experience" aria-label="Recent experience" className="relative scroll-mt-0 overflow-hidden px-5 py-24 text-white md:px-10 md:py-32" style={{ background: COKE }}>
      <Ribbon />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/25 pb-5 font-mono text-[12.5px] text-white/75">
          <span className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-white" />
            </span>
            now playing · experience
          </span>
          <span>udaipur — coca-cola all hands — 2026</span>
        </div>

        {/* who, what, and the one number */}
        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-16">
          <div>
            <p className="font-mono text-[12.5px] text-white/65">{E.lead}</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-medium leading-[0.95] tracking-[-0.05em] text-white">{E.role}</h2>
            <p className="mt-6 max-w-xl font-mono text-[13.5px] leading-[1.75] text-white/85">{E.body}</p>
          </div>
          <BottleCap value={E.designed} label="creatives made for the campaign" />
        </div>

        {/* the facts on a white label, read in one line */}
        <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] md:mt-20 md:grid-cols-[auto_repeat(4,minmax(0,1fr))]">
          <div className="col-span-2 flex items-center gap-4 bg-[#1a0606] px-5 py-5 md:col-span-1 md:px-7">
            <img src={img('coca-cola-gameplan.svg')} alt="Coca-Cola India & Southwest Asia — Gameplan: ignite, adapt, celebrate" width={412} height={219} loading="lazy" className="h-auto w-[120px] md:w-[136px]" />
            <span className="font-mono text-[11.5px] leading-snug text-white/70 md:hidden">the gameplan campaign</span>
          </div>
          {E.stats.map((st, k) => (
            <div key={st.label} className={clsx('px-5 py-5 md:px-7 md:py-6', k % 2 && 'border-l border-black/10', k > 1 && 'border-t border-black/10 md:border-t-0', 'md:border-l md:border-black/10')}>
              <dd className="font-display text-[clamp(2rem,3.4vw,2.8rem)] font-medium leading-none tracking-[-0.045em] tabular-nums" style={{ color: COKE }}>{st.value}</dd>
              <dt className="mt-2 max-w-[20ch] font-mono text-[11.5px] leading-snug text-black/65">{st.label}</dt>
            </div>
          ))}
        </div>

        {/* the campaign as it ran: each phase with the work made for it */}
        <div className="mt-16 flex flex-wrap items-end justify-between gap-4 md:mt-24">
          <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-medium leading-none tracking-[-0.045em] text-white">the campaign, phase by phase</h3>
          <p className="font-mono text-[12px] text-white/65">{flat.length} finals · tap any to see it full size</p>
        </div>
        <ol className="mt-8 border-b border-white/25">
          {E.phases.map((p, i) => (
            <PhaseRow key={p.id} phase={p} n={i + 1} items={items.filter((it) => it.phase === p.label)} onOpen={setOpen} />
          ))}
        </ol>
      </div>

      <AnimatePresence>
        {open >= 0 && flat[open] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={flat[open].title}
            data-lenis-prevent
            className="fixed inset-0 z-[90] flex flex-col bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 font-mono text-[12.5px] text-white/60 md:px-8">
              <span>
                <span className="text-white">{String(open + 1).padStart(2, '0')}</span> / {String(flat.length).padStart(2, '0')} · {flat[open].phase} · {flat[open].kind}
              </span>
              <button type="button" onClick={close} className="shrink-0 rounded-full border border-white/25 px-3 py-1.5 text-white hover:bg-white hover:text-black">
                close · esc
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-14 pb-4 md:px-24">
              <motion.img
                key={flat[open].src}
                src={img(flat[open].src)}
                alt={`${flat[open].title} — ${flat[open].kind}`}
                className="max-h-full max-w-full rounded-md object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                onClick={(e) => e.stopPropagation()}
              />
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d < 0 ? 'previous' : 'next'}
                  onClick={(e) => (e.stopPropagation(), step(d))}
                  className={clsx(
                    'absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 font-mono text-white transition-colors hover:bg-white hover:text-black md:size-12',
                    d < 0 ? 'left-2 md:left-6' : 'right-2 md:right-6',
                  )}
                >
                  {d < 0 ? '←' : '→'}
                </button>
              ))}
            </div>
            <p className="px-5 pb-6 text-center font-display text-lg font-medium tracking-[-0.03em] text-white md:text-xl">{flat[open].title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ============================== education ============================== */

export function Education() {
  const [hover, setHover] = useState(null)
  return (
    <section id="education" className="on-paper scroll-mt-20 bg-sand px-5 pb-24 text-char md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1400px] border-t border-char/20 pt-10">
        <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.045em] text-char">{C.educationHeading}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_22rem] md:gap-12">
          <ul className="border-t border-char/40">
            {C.education.map((e, i) => (
              <li
                key={e.school}
                onPointerEnter={() => setHover(i)}
                className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-char/15 py-6 md:grid-cols-[8rem_1fr_15rem] md:items-baseline"
              >
                <img src={img(e.image)} alt={e.school} loading="lazy" className="col-span-2 mb-3 aspect-[16/9] w-full rounded-lg object-cover md:hidden" />
                <span className="font-mono text-[12.5px] text-char/50">{e.years}</span>
                <span className="col-span-2 font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium leading-tight tracking-[-0.03em] md:col-span-1">
                  {e.degree} {e.field}
                </span>
                <span className="col-span-2 font-mono text-[12.5px] text-char/60 md:col-span-1 md:text-right">{e.school.toLowerCase()}</span>
              </li>
            ))}
          </ul>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-xl md:block">
            {C.education.map((e, i) => (
              <img
                key={e.image}
                src={img(e.image)}
                alt={e.school}
                className={clsx('absolute inset-0 size-full object-cover transition-opacity duration-700', i === (hover ?? 0) ? 'opacity-100' : 'opacity-0')}
              />
            ))}
          </div>
        </div>

        <div className="mt-20 flex items-end justify-between gap-6">
          <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.04em] text-char">certifications</h3>
          <span className={label}>{String(C.certifications.length).padStart(2, '0')} · 2022 – 2024</span>
        </div>
        <ul className="mt-8 border-t border-char/40">
          {C.certifications.map((c) => (
            <li key={c.title} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-char/15 py-5 md:grid-cols-[1fr_18rem_7rem]">
              <span className="text-[16px] leading-snug text-char md:text-[17px]">{c.title}</span>
              <span className="order-3 col-span-2 font-mono text-[12.5px] text-char/55 md:order-none md:col-span-1">{c.issuer}</span>
              <span className="font-mono text-[12.5px] text-char/55 md:text-right">{c.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ============================== contact ============================== */

export function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  return (
    <section id="contact" className="scroll-mt-0 bg-char px-5 py-24 text-sand md:px-10 md:py-36">
      <div ref={ref} className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
        <h2 className="font-display text-[clamp(3rem,7.6vw,7.6rem)] font-medium leading-[0.9] tracking-[-0.055em] text-sand">
          {['let’s build better,', 'together.'].map((line, i) => (
            <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>
        <div>
          <p className="font-mono text-[13.5px] leading-[1.75] text-sand/70">{C.contact.body}</p>
          <div className="mt-8 grid grid-cols-2 gap-3 md:flex md:flex-wrap md:items-center">
            <a href={C.links.getInTouch} target="_blank" rel="noreferrer" className="group inline-flex h-12 justify-center md:h-11 md:justify-start items-center gap-2 rounded-full bg-sand px-5 font-mono text-[13px] text-char transition-colors hover:bg-ember hover:text-white">
              <RollText text="get in touch" /> <ArrowRight className="size-3.5" />
            </a>
            <a href={C.links.linkedin} target="_blank" rel="noreferrer" className="group inline-flex h-12 justify-center md:h-11 md:justify-start items-center gap-2 rounded-full border border-sand/30 px-5 font-mono text-[13px] text-sand transition-colors hover:border-sand">
              <RollText text="linkedin" /> <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================== phones ============================== */

/** True on screens at least `min` wide; read straight away so only one layout ever mounts. */
export function useWide(min = 768) {
  const q = `(min-width: ${min}px)`
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setWide(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [q])
  return wide
}

/** The phone menu: a full sheet of paper with the sections in big type, each a thumb-sized target. */
export function MobileMenu({ open, onClose, onCase }) {
  useEffect(() => {
    if (!open) return
    setScrollLocked(true)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])
  const go = (href) => (e) => {
    onClose()
    if (onCase) return
    e.preventDefault()
    setTimeout(() => scrollToTarget(href), 380)
  }
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className="on-paper fixed inset-0 z-[80] flex flex-col bg-sand px-5 pb-8 pt-24 text-char md:hidden"
          initial={{ clipPath: 'inset(0 0 100% 0 round 0 0 28px 28px)' }}
          animate={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }}
          exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 28px 28px)' }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <nav aria-label="Sections" className="flex flex-1 flex-col border-t border-char/20">
            {[{ label: 'home', href: '#top' }, ...C.nav].map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={go(item.href === '#top' ? 0 : item.href)}
                className="flex items-center justify-between border-b border-char/15 py-4 active:bg-char/5"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.15 + i * 0.05 }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[12px] text-char/40">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[2.6rem] font-medium leading-none tracking-[-0.05em] text-char">{item.label}</span>
                </span>
                <ArrowRight className="size-5 text-char/50" />
              </motion.a>
            ))}
          </nav>
          <motion.div
            className="mt-8 grid grid-cols-2 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <a href={C.links.getInTouch} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-char font-mono text-[13px] text-sand active:scale-[0.97]">
              get in touch <ArrowUpRight className="size-3.5" />
            </a>
            <a href={C.links.linkedin} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full border border-char/25 font-mono text-[13px] text-char active:scale-[0.97]">
              linkedin <ArrowUpRight className="size-3.5" />
            </a>
          </motion.div>
          <p className="mt-6 flex items-center justify-between font-mono text-[12px] text-char/50">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-ember" /> available for work
            </span>
            <span>new delhi, india</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Case studies on a phone: a deck you swipe through, the page taking on each project's colour. */
function SwipeProjects({ projects }) {
  const track = useRef(null)
  const [at, setAt] = useState(0)
  const [swiped, setSwiped] = useState(false)
  const onScroll = () => {
    const el = track.current
    const card = el.firstElementChild
    if (!card) return
    const i = Math.round(el.scrollLeft / (card.offsetWidth + 12))
    if (i !== at) setAt(Math.max(0, Math.min(projects.length - 1, i)))
    if (el.scrollLeft > 20) setSwiped(true)
  }
  const goTo = (i) => {
    const el = track.current
    const card = el.children[i]
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 20, behavior: 'smooth' })
  }
  return (
    <motion.div className="relative overflow-hidden pb-10 pt-8 text-white" animate={{ backgroundColor: deep(projects[at].tint) }} transition={{ duration: 0.6 }}>
      <div className="flex items-center justify-between px-5 font-mono text-[12.5px] text-white/60">
        <span>
          selected work · {String(at + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
        <motion.span animate={{ opacity: swiped ? 0 : 1, x: swiped ? 10 : [0, 6, 0] }} transition={swiped ? { duration: 0.3 } : { duration: 1.4, repeat: Infinity }}>
          swipe →
        </motion.span>
      </div>
      <div
        ref={track}
        onScroll={onScroll}
        className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p, i) => {
          const study = caseStudies[p.slug]
          const year = study?.meta.find((m) => m.label === 'year')?.value.split(' ')[0]
          return (
            <motion.article
              key={p.slug}
              className="w-[86%] shrink-0 snap-start overflow-hidden rounded-2xl ring-1 ring-white/10"
              style={{ background: deep(p.tint, 0.11) }}
              animate={{ scale: i === at ? 1 : 0.94, opacity: i === at ? 1 : 0.6 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
            >
              <a href={`#/work/${p.slug}`} aria-label={`${p.title} — read the case study`} className="block active:opacity-90">
                <DeviceStage project={p} theme={study?.theme} className="aspect-[4/3.6]" />
              </a>
              <div className="p-5">
                <p className="font-mono text-[12px] text-white/50">
                  {String(i + 1).padStart(2, '0')} · {p.tags.join(' · ')}
                  {year && ` · ${year}`}
                </p>
                <h3 className="mt-2 font-display text-[2.2rem] font-medium leading-none tracking-[-0.05em] text-white">{p.title}</h3>
                <p className="mt-3 line-clamp-3 font-mono text-[12.5px] leading-[1.7] text-white/70">{p.description}</p>
                <a
                  href={`#/work/${p.slug}`}
                  className="mt-5 flex h-12 items-center justify-between rounded-full bg-white px-5 font-mono text-[13px] text-black active:scale-[0.98]"
                >
                  read case study <ArrowRight className="size-4" />
                </a>
              </div>
            </motion.article>
          )
        })}
      </div>
      {/* where you are in the deck: tap a dash to jump */}
      <div className="mt-5 flex items-center gap-3 px-5">
        <div className="flex flex-1 gap-1.5">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={`show ${p.title}`}
              onClick={() => goTo(i)}
              className="flex h-8 flex-1 items-center"
            >
              <span className={clsx('h-1 w-full rounded-full transition-colors duration-500', i === at ? 'bg-white' : 'bg-white/25')} />
            </button>
          ))}
        </div>
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            aria-label={d < 0 ? 'previous project' : 'next project'}
            disabled={d < 0 ? at === 0 : at === projects.length - 1}
            onClick={() => goTo(at + d)}
            className="grid size-11 place-items-center rounded-full border border-white/25 font-mono text-white transition-opacity active:bg-white active:text-black disabled:opacity-30"
          >
            {d < 0 ? '←' : '→'}
          </button>
        ))}
      </div>
    </motion.div>
  )
}

/** Campaign posters on a phone: one row you swipe, with a counter. */
function PosterSwipe({ items, onOpen }) {
  const track = useRef(null)
  const [at, setAt] = useState(0)
  const onScroll = () => {
    const el = track.current
    const kids = [...el.children]
    const mid = el.scrollLeft + el.clientWidth / 3
    const i = kids.findIndex((k) => k.offsetLeft + k.offsetWidth > mid)
    if (i >= 0 && i !== at) setAt(i)
  }
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[12px] text-white/60">
        <span>swipe the posters · tap to enlarge</span>
        <span className="tabular-nums">
          {String(at + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
      </div>
      <ul
        ref={track}
        onScroll={onScroll}
        className="-mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it) => (
          <li key={it.src} className="shrink-0 snap-start">
            <button type="button" onClick={() => onOpen(it.i)} aria-label={`${it.title} — ${it.kind}, open larger`} className="block text-left active:scale-[0.98]">
              <span className="relative block h-[300px] overflow-hidden rounded-lg bg-black/30 ring-1 ring-white/10" style={{ aspectRatio: `${it.w} / ${it.h}`, maxWidth: '78vw' }}>
                <img src={thumb(it.src)} alt={`${it.title} — ${it.kind}`} loading="lazy" decoding="async" className="size-full object-cover object-top" />
                {it.motion && (
                  <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11px] text-white">
                    <span className="size-1.5 animate-pulse rounded-full bg-ember" /> animated
                  </span>
                )}
              </span>
              <span className="mt-2.5 block max-w-[200px] font-mono text-[11.5px] leading-snug text-white/60">
                {it.phase} · {it.kind}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-white/20">
        <motion.div className="h-full bg-white" animate={{ width: `${((at + 1) / items.length) * 100}%` }} transition={{ duration: 0.4 }} />
      </div>
    </div>
  )
}

/* ============================== experience ============================== */

const SPAN = 62 // months on the timeline: jan 2022 → feb 2027

function yearsOf(r) {
  const a = 2022 + Math.floor(r.start / 12)
  const b = 2022 + Math.floor(r.end / 12)
  if (r.now) return `${a}–now`
  return a === b ? String(a) : `${a}–${String(b).slice(2)}`
}

function months(r) {
  return r.end - r.start + 1
}

/** A company's mark: its real logo where the site has one, otherwise a lettermark in its colour. */
function CoMark({ r, className }) {
  if (r.wordmark)
    return (
      <span className={clsx('grid shrink-0 place-items-center rounded-xl bg-white ring-1 ring-char/10', className)}>
        <span className="font-display text-[0.8rem] font-medium tracking-[0.28em]" style={{ color: r.tone, textTransform: 'uppercase' }}>
          {r.wordmark}
        </span>
      </span>
    )
  if (r.full) return <img src={img(r.logo)} alt="" className={clsx('shrink-0 rounded-xl object-cover', className)} />
  if (r.fit)
    return (
      <span className={clsx('grid shrink-0 place-items-center overflow-hidden rounded-xl', className)} style={{ background: r.fit }}>
        <img src={img(r.logo)} alt="" className="w-[84%] object-contain" />
      </span>
    )
  if (r.mark)
    return (
      <span
        className={clsx('grid shrink-0 place-items-center rounded-xl font-display font-semibold lowercase tracking-[-0.04em] text-white', className)}
        style={{ background: r.tone }}>
        {r.mark}
      </span>
    )
  const known = C.clients.logos.find((l) => l.image === r.logo)
  return (
    <span className={clsx('grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-char/10', className)}>
      {known ? (
        <span className={clsx('scale-[0.8]', r.logo !== 'logo-91wheels.png' && 'brightness-0')}>
          <Logo logo={known} />
        </span>
      ) : (
        <img src={img(r.logo)} alt="" className="w-[82%] object-contain" />
      )}
    </span>
  )
}

/** The years 2022–2026 as a track; every role is a bar, and dragging the handle along it picks a role. */
function CareerTrack({ roles, active, onPick }) {
  const ref = useRef(null)
  const dragging = useRef(false)
  const r = roles[active]
  const centre = ((r.start + r.end + 1) / 2 / SPAN) * 100

  const pickAt = (clientX) => {
    const box = ref.current.getBoundingClientRect()
    const m = ((clientX - box.left) / box.width) * SPAN
    let best = 0
    let bestD = Infinity
    roles.forEach((x, k) => {
      const d = m < x.start ? x.start - m : m > x.end + 1 ? m - x.end - 1 : 0
      if (d < bestD) {
        bestD = d
        best = k
      }
    })
    if (best !== active) onPick(best)
  }

  return (
    <div className="select-none">
      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label="experience timeline"
        aria-valuemin={1}
        aria-valuemax={roles.length}
        aria-valuenow={active + 1}
        aria-valuetext={`${r.company}, ${r.dates}`}
        onPointerDown={(e) => {
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          pickAt(e.clientX)
        }}
        onPointerMove={(e) => dragging.current && pickAt(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') onPick(Math.min(roles.length - 1, active + 1))
          if (e.key === 'ArrowRight') onPick(Math.max(0, active - 1))
        }}
        className="relative h-20 cursor-grab touch-none rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-char/40 active:cursor-grabbing">
        {/* years */}
        {[0, 1, 2, 3, 4, 5].map((y) => (
          <span key={y} className="absolute inset-y-0 border-l border-char/15" style={{ left: `${(y * 12 * 100) / SPAN}%` }}>
            <span className={clsx('absolute bottom-0 font-mono text-[11.5px] text-char/45', y === 5 ? 'right-1.5' : 'left-2')}>{2022 + y}</span>
          </span>
        ))}
        {/* roles */}
        {roles.map((x, k) => (
          <span
            key={x.company}
            className="absolute top-7 h-3 rounded-full transition-[background-color,transform] duration-300"
            style={{
              left: `${(x.start / SPAN) * 100}%`,
              width: `max(14px, ${(months(x) / SPAN) * 100}%)`,
              background: k === active ? x.tone : 'rgba(20,20,20,0.18)',
              transform: k === active ? 'scaleY(1.5)' : 'none',
            }}
          />
        ))}
        {/* handle */}
        <motion.span
          className="pointer-events-none absolute top-0 z-10 -ml-px flex h-[60%] w-0.5 flex-col items-center"
          animate={{ left: `${centre}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          style={{ background: r.tone }}>
          <span
            className="absolute -top-3 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[11.5px] text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]"
            style={{ background: r.tone, transform: `translateX(${centre > 80 ? '-85%' : centre < 15 ? '-15%' : '-50%'})`, left: 0 }}>
            {r.company.toLowerCase()}
          </span>
          <span className="absolute top-[26px] h-4 w-4 rounded-full border-2 border-sand shadow" style={{ background: r.tone }} />
        </motion.span>
      </div>
    </div>
  )
}

function CareerCard({ r, front }) {
  return (
    <article
      className="relative overflow-hidden rounded-[22px] border border-char/10 bg-[#f8f6f1] p-6 shadow-[0_24px_50px_-28px_rgba(20,20,20,0.35)] md:rounded-[28px] md:p-9"
      aria-hidden={!front}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-1.5" style={{ background: r.tone }} />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-[0.14] blur-3xl"
        style={{ background: r.tone }}
      />
      <div className="relative flex items-start justify-between gap-4">
        <CoMark r={r} className={clsx(r.mark || r.full ? 'h-14 w-14 text-xl md:h-16 md:w-16 md:text-2xl' : 'h-14 w-28 md:h-16 md:w-32')} />
        <div className="text-right font-mono text-[12.5px] leading-relaxed text-char/55">
          <p className="flex items-center justify-end gap-2 text-char">
            {r.now && <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: r.tone }} />}
            {r.dates}
          </p>
          <p>{`${months(r)} month${months(r) > 1 ? 's' : ''} · ${r.kind}`}</p>
          <p>{r.place}</p>
        </div>
      </div>
      <h3 className="relative mt-7 font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[0.98] tracking-[-0.045em] text-char">
        {r.company.toLowerCase()}
      </h3>
      <p className="relative mt-2 font-mono text-[13px]" style={{ color: r.tone }}>
        {r.role}
      </p>
      <p className="relative mt-5 max-w-[52ch] text-[15px] leading-relaxed text-char/75 md:text-base">{r.summary}</p>

      {r.points.length > 0 && (
        <ul className={clsx('relative mt-7 grid gap-x-6 gap-y-5 border-t border-char/10 pt-6', r.points.length > 2 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2')}>
          {r.points.map((p) => (
            <li key={p.text}>
              <span className="block font-display text-[2.4rem] font-medium leading-none tracking-[-0.04em]" style={{ color: r.tone }}>
                {front ? <CountTo to={p.n} /> : p.n}
                {p.suffix}
              </span>
              <span className="mt-2 block text-[13px] leading-snug text-char/65">{p.text}</span>
            </li>
          ))}
        </ul>
      )}
      {r.extra && <p className="relative mt-6 text-[14px] leading-relaxed text-char/65">{r.extra}</p>}

      <div className="relative mt-7 flex flex-wrap items-center gap-2">
        {r.tags.map((t) => (
          <span key={t} className="rounded-full border border-char/15 px-3 py-1.5 font-mono text-[12px] text-char/70">
            {t}
          </span>
        ))}
        {r.link && (
          <a
            href={r.link.href}
            onClick={(e) => {
              if (r.link.href.startsWith('#') && !r.link.href.startsWith('#/')) {
                e.preventDefault()
                scrollToTarget(r.link.href)
              }
            }}
            tabIndex={front ? 0 : -1}
            className="ml-auto inline-flex h-11 items-center gap-2 rounded-full px-4 font-mono text-[12.5px] text-white transition-transform hover:-translate-y-0.5"
            style={{ background: r.tone }}>
            {r.link.label}
            <ArrowRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  )
}

/** The deck: the chosen role in front, the next two fanned behind it; swipe or tap a card behind to move. */
function CareerDeck({ roles, active, onPick }) {
  const n = roles.length
  const reduce = useReducedMotion()
  return (
    <div className="relative pt-10">
      {roles.map((r, k) => {
        const d = (k - active + n) % n
        const front = d === 0
        return (
          <motion.div
            key={r.company}
            className={clsx(
              front ? 'relative' : 'absolute inset-x-0 bottom-0 top-10 cursor-pointer overflow-hidden rounded-[22px] md:rounded-[28px]',
            )}
            style={{ zIndex: n - d, transformOrigin: '50% 0%' }}
            initial={false}
            animate={{
              y: d === 0 ? 0 : d < 3 ? -d * 18 : -36,
              scale: 1 - Math.min(d, 3) * 0.045,
              rotate: reduce ? 0 : d === 0 ? 0 : d % 2 ? 1.4 : -1.2,
              opacity: d < 3 ? 1 - d * 0.18 : 0,
            }}
            transition={{ type: 'spring', stiffness: 240, damping: 28 }}
            drag={front ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) onPick((active + 1) % n)
              else if (info.offset.x > 70) onPick((active - 1 + n) % n)
            }}
            onClick={() => !front && onPick(k)}>
            <div className={clsx(!front && 'pointer-events-none')}>
              <CareerCard r={r} front={front} />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

export function Career() {
  const roles = C.career.roles
  const [active, setActive] = useState(0)
  const n = roles.length
  const r = roles[active]
  return (
    <section id="career" className="on-paper relative overflow-hidden bg-sand px-5 py-20 text-char md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-6 border-t border-char/20 pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className={label}>(experience)</p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.05em] text-char">
              {C.career.heading}
            </h2>
            <p className="mt-5 max-w-[46ch] font-mono text-[13px] leading-relaxed text-char/60">{C.career.sub}</p>
          </div>
          <div className="flex items-end gap-6 md:text-right">
            <p>
              <span className="block font-display text-6xl font-medium leading-none tracking-[-0.05em] md:text-7xl">
                {String(n).padStart(2, '0')}
              </span>
              <span className={label}>teams</span>
            </p>
            <p>
              <span className="block font-display text-6xl font-medium leading-none tracking-[-0.05em] text-char/25 md:text-7xl">’22</span>
              <span className={label}>since</span>
            </p>
          </div>
        </div>

        <div className="mt-14">
          <CareerTrack roles={roles} active={active} onPick={setActive} />
        </div>

        <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          {/* the list (desktop) */}
          <ol className="hidden self-start md:block">
            {roles.map((x, k) => {
              const on = k === active
              return (
                <li key={x.company}>
                  <button
                    type="button"
                    onClick={() => setActive(k)}
                    onMouseEnter={() => setActive(k)}
                    aria-pressed={on}
                    className="group relative flex w-full items-center gap-4 border-b border-char/15 py-5 text-left">
                    <motion.span
                      aria-hidden
                      className="absolute inset-y-3 -left-3 w-1 rounded-full"
                      animate={{ opacity: on ? 1 : 0, scaleY: on ? 1 : 0.3 }}
                      style={{ background: x.tone }}
                    />
                    <span className="w-7 font-mono text-[12px] text-char/40">{String(k + 1).padStart(2, '0')}</span>
                    <CoMark r={x} className={clsx(x.mark || x.full ? 'h-10 w-10 text-sm' : 'h-10 w-20', 'transition-transform duration-300 group-hover:scale-105')} />
                    <span className="min-w-0 flex-1">
                      <span
                        className={clsx('block font-display text-[1.6rem] font-medium leading-none tracking-[-0.04em] transition-colors', on ? 'text-char' : 'text-char/40 group-hover:text-char/70')}>
                        {x.company.toLowerCase()}
                      </span>
                      <span className="mt-1.5 block truncate font-mono text-[12px] text-char/50">{x.role}</span>
                    </span>
                    <span className="font-mono text-[12px] text-char/45">{yearsOf(x)}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div>
            <CareerDeck roles={roles} active={active} onPick={setActive} />
            {/* phone controls */}
            <div className="mt-6 flex items-center justify-between md:hidden">
              <span className="font-mono text-[12.5px] text-char/55">
                {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')} · swipe the card
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="previous company"
                  onClick={() => setActive((active - 1 + n) % n)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-char/20">
                  <ArrowRight className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="next company"
                  onClick={() => setActive((active + 1) % n)}
                  className="grid h-11 w-11 place-items-center rounded-full text-white"
                  style={{ background: r.tone }}>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================== a break ============================== */

export function Playground() {
  return (
    <section id="play" aria-label="A small game" className="on-paper bg-sand px-5 py-20 text-char md:px-10 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-6 border-t border-char/20 pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className={label}>(take a break)</p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.05em] text-char">
              anchor point
            </h2>
            <p className="mt-5 max-w-[46ch] font-mono text-[13px] leading-relaxed text-char/60">
              a tiny game. you’re the pen tool’s anchor — tap, click or press space to keep it flying between the frames.
            </p>
          </div>
          <ul className="flex gap-6 font-mono text-[12px] text-char/55 md:flex-col md:gap-1.5 md:text-right">
            <li>tap · fly</li>
            <li>frames · points</li>
            <li>edges · game over</li>
          </ul>
        </div>
        <div className="mt-10 md:mt-14">
          <AnchorGame />
        </div>
      </div>
    </section>
  )
}
