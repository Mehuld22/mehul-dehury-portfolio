/* The home page: warm paper, big grotesk type and monospace text, with each case study
   given a full screen in its own deep colour. */
import { Children, Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, PenTool, Rocket, SearchCheck, Sparkles } from 'lucide-react'

const SERVICE_ICONS = { strategy: Rocket, interface: PenTool, branding: Sparkles, research: SearchCheck }
import clsx from 'clsx'
import * as C from './content.js'
import { EASE_OUT, FadeUp, RevealWords, RollText, img, scrollToTarget, setScrollLocked } from './motion.jsx'
import { caseStudies } from './caseStudies.js'
import { showcases } from './showcases.js'
import { DeviceStage, Logo, thumb } from './App.jsx'
import { INDIA, INDIA_PATH } from './indiaShape.js'
import { MapPlaces } from './Play.jsx'
import { BottleStack, BottleStage, COKE_RED } from './Showpieces.jsx'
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
      const box = wide ? { x: w * 0.55, y: h * 0.13, w: w * 0.42, h: h * 0.62 } : { x: w * 0.14, y: h * 0.09, w: w * 0.72, h: h * 0.29 }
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
      {wide && <MapPlaces />}
      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-10 pt-[46svh] md:px-10 md:pb-14 md:pt-32">
        <motion.p className={clsx(label, 'pointer-events-auto')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          (mehul dehury) — product &amp; communication designer
        </motion.p>
        <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.6rem,5.6vw,6rem)] font-medium leading-[0.98] tracking-[-0.05em] text-char md:max-w-[12ch]">
          {words.map((w, i) => (
            <Fragment key={i}>
              {/* the extra room below keeps the tails of g, p and y from being clipped */}
              <span className="-mx-[0.08em] -mb-[0.14em] inline-block overflow-hidden px-[0.08em] pb-[0.14em] align-top">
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
          <RevealWords as="h2" text={C.clients.heading} className="max-w-[18ch] font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-[1.02] tracking-[-0.04em] text-char" />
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

function ProjectPanel({ project, index, total, panelRef }) {
  const ref = useRef(null)
  const study = caseStudies[project.slug]
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['18%', '-62%'])
  const scale = useTransform(scrollYProgress, [0.15, 0.45], [0.84, 1])
  const rotate = useTransform(scrollYProgress, [0.15, 0.45], [-2.5, 0])
  const year = study?.meta.find((m) => m.label === 'year')?.value.split(' ')[0]
  const words = `${project.title} · `.repeat(3)
  return (
    <div
      ref={(el) => {
        ref.current = el
        panelRef?.(el)
      }}
      data-i={index}
      className="relative z-10 h-[165vh] md:h-[190vh]"
    >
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
          <RevealWords as="h2" text="selected work" className="font-display text-[clamp(3rem,8vw,8rem)] font-medium leading-[0.9] tracking-[-0.055em] text-char" />
          <p className="max-w-sm font-mono text-[13px] leading-[1.7] text-char/65">{group.sub}</p>
        </div>
      </div>
      <CaseFlow projects={group.projects} />
    </section>
  )
}

/**
 * The panels share one background that sits behind them all; as each project reaches the middle of
 * the screen the whole page fades to its colour, instead of the colours cutting at the panel edges.
 */
function CaseFlow({ projects }) {
  const [active, setActive] = useState(0)
  const panels = useRef([])
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    panels.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <div className="relative">
      <div
        aria-hidden
        className="sticky top-0 z-0 -mb-[100svh] h-[100svh] transition-[background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ backgroundColor: deep(projects[active].tint) }}
      />
      {projects.map((p, i) => (
        <ProjectPanel key={p.slug} project={p} index={i} total={projects.length} panelRef={(el) => (panels.current[i] = el)} />
      ))}
    </div>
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
          <RevealWords as="h2" text={group.heading} className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.045em] text-char" />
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

/**
 * Phones only: a row of cards you swipe through, snapping one at a time, with the next card peeking
 * in, dots you can tap and a counter. Desktop never renders it.
 */
export function PhoneSwipe({ children, label, tone = '#141414', className, cardClass = 'w-[84%]', dark = false, focus = false, onChange, apiRef, header, auto = 0, fit = false }) {
  const row = useRef(null)
  const box = useRef(null)
  const items = Children.toArray(children)
  // cards sit centred, with the same peek of their neighbours on both sides
  const share = parseFloat(cardClass.match(/w-\[([\d.]+)%\]/)?.[1] ?? '84') / 100
  const [rw, setRw] = useState(0)
  useLayoutEffect(() => {
    const el = row.current
    if (!el) return
    const m = () => setRw(el.clientWidth)
    m()
    const ro = new ResizeObserver(m)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const cardW = rw ? Math.round(rw * share) : `${share * 100}%`
  const edge = rw ? Math.round((rw - rw * share) / 2) : 20
  const [at, setAt] = useState(0)
  const [touched, setTouched] = useState(false)
  const inView = useInView(box, { amount: 0.5 })
  const reduce = useReducedMotion()
  // fit: the row takes the height of the card on screen, so a short card leaves no gap under it
  const [rowH, setRowH] = useState(null)
  useLayoutEffect(() => {
    if (!fit) return
    const el = row.current
    const card = el?.children[at]?.firstElementChild
    if (!card) return
    const measure = () => setRowH(card.offsetHeight + 36)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(card)
    return () => ro.disconnect()
  }, [fit, at])
  const onScroll = () => {
    const el = row.current
    if (!el) return
    const mid = el.scrollLeft + el.clientWidth / 2
    let i = 0
    let best = Infinity
    ;[...el.children].forEach((c, k) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid)
      if (d < best) (best = d), (i = k)
    })
    if (i !== at) {
      setAt(i)
      onChange?.(i)
    }
  }
  const go = (i) => {
    const el = row.current
    const card = el?.children[i]
    if (card) el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior: 'smooth' })
  }
  if (apiRef) apiRef.current = { go: (i) => (setTouched(true), go(i)) }
  // moves on by itself while on screen, until someone touches it
  useEffect(() => {
    if (!auto || !inView || touched || reduce) return
    const t = setTimeout(() => go((at + 1) % items.length), auto)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, inView, touched, reduce, at])
  return (
    <div ref={box} className={clsx('min-w-0 md:hidden', className)}>
      {header?.(at, (i) => (setTouched(true), go(i)))}
      <div
        ref={row}
        onScroll={onScroll}
        onTouchStart={() => setTouched(true)}
        role="region"
        aria-label={label}
        className={clsx('relative -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', fit && 'items-start overflow-y-hidden transition-[height] duration-500 ease-out')}
        style={{ paddingInline: edge, ...(fit && rowH ? { height: rowH } : {}) }}
      >
        {items.map((c, i) => (
          <div
            key={i}
            className="shrink-0 snap-center transition-[transform,opacity] duration-500 ease-out"
            style={{ width: cardW, ...(focus ? { transform: i === at ? 'none' : 'scale(0.94)', opacity: i === at ? 1 : 0.5, transformOrigin: i < at ? 'right top' : 'left top' } : {}) }}
          >
            {c}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {items.map((_, i) => (
            <button key={i} type="button" aria-label={`go to ${i + 1}`} onClick={() => (setTouched(true), go(i))} className="grid h-6 place-items-center">
              <span className="block h-1.5 overflow-hidden rounded-full transition-all duration-300" style={{ width: i === at ? 22 : 6, background: dark ? 'rgba(255,255,255,0.35)' : 'rgba(20,20,20,0.2)' }}>
                {i === at && (
                  <motion.span
                    key={`${at}-${touched}`}
                    className="block h-full rounded-full"
                    style={{ background: tone }}
                    initial={{ width: auto && !touched && !reduce ? '0%' : '100%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: auto && !touched && !reduce ? auto / 1000 : 0, ease: 'linear' }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <span className={clsx('font-mono text-[12px] tabular-nums', dark ? 'text-[#ffffffb3]' : 'text-char/55')}>
          {String(at + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · swipe
        </span>
      </div>
    </div>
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
          <RevealWords as="h2" text="what i do" className="font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.055em] text-char" />
          <InkWords
            text={`${C.services.sub} four services, one aim: people understand the product and want to use it.`}
            className="max-w-md font-display text-[clamp(1.2rem,1.7vw,1.5rem)] leading-snug tracking-[-0.02em]"
          />
        </div>
        <PhoneSwipe label="services" className="mt-12">
          {items.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon] ?? PenTool
            const tone = SERVICE_TONES[i % SERVICE_TONES.length]
            return (
              <article key={s.title} className="relative flex min-h-[300px] flex-col overflow-hidden rounded-[22px] p-6 text-[#fff]" style={{ background: tone }}>
                <span aria-hidden className="pointer-events-none absolute -right-6 -top-10 font-display text-[9rem] font-medium leading-none tracking-[-0.06em] text-[#ffffff1a]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="grid size-12 place-items-center rounded-full border border-[#ffffff59]">
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-auto pt-10 font-display text-[2.3rem] font-medium leading-[0.95] tracking-[-0.05em]" style={{ color: '#fff' }}>{s.title}</h3>
                <p className="mt-3 font-mono text-[13px] leading-[1.7] text-[#ffffffd9]">{s.line}</p>
                <p className="mt-5 font-mono text-[11.5px] text-[#ffffff99]">
                  service {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </p>
              </article>
            )
          })}
        </PhoneSwipe>
        <ul className="mt-14 hidden border-t border-char md:mt-20 md:block">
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
const COKE_LIT = '#e3262f' // the red as an accent on the dark band
const COKE_INK = '#140d0d'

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
      <path d="M-40 420 C 260 180, 520 520, 820 330 S 1260 120, 1480 260" fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="90" strokeLinecap="round" />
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
    <div className="relative mx-auto w-[min(64vw,300px)] md:ml-auto md:mr-0">
      <motion.div
        className="relative"
        initial={{ scale: 0.92, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      >
        <svg viewBox="0 0 400 400" className="block w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]">
          <polygon points={pts.join(' ')} fill="#fff" />
          <circle cx="200" cy="200" r="160" fill="none" stroke={COKE} strokeOpacity="0.18" strokeWidth="2" />
          <circle cx="200" cy="200" r="150" fill="none" stroke={COKE} strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 6" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <CountTo to={value} className="block font-display text-[clamp(4.2rem,9vw,7rem)] font-medium leading-[0.8] tracking-[-0.07em] tabular-nums" style={{ color: COKE }} />
          <p className="mt-2.5 max-w-[19ch] font-mono text-[11.5px] leading-snug text-black/65">{label}</p>
        </div>
      </motion.div>
    </div>
  )
}

/**
 * One campaign phase as a deck of its posters: stacked and slightly askew at rest, fanning out
 * in an arc on hover (or a first tap), so every piece of the phase shows; click one to open it.
 */
function PhaseDeck({ phase, n, items, onOpen }) {
  const [fan, setFan] = useState(false)
  const reduce = useReducedMotion()
  const wide = useWide()
  const k = items.length
  const mid = (k - 1) / 2
  const lead = items.find((it) => it.highlight) ?? items[0]
  // the lead poster sits on top of the stack
  const order = [...items.filter((it) => it !== lead), lead]
  return (
    <motion.li
      className="flex flex-col"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: n * 0.08, ease: EASE_OUT }}
    >
      <div
        className="relative h-[300px] md:h-[360px]"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setFan(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setFan(false)}
      >
        {order.map((it, i) => {
          const d = i - mid
          const spread = wide ? Math.min(64, 250 / Math.max(1, k - 1)) : Math.min(30, 110 / Math.max(1, k - 1))
          const at = fan
            ? { x: d * spread, y: Math.abs(d) * (wide ? 10 : 6) - 6, rotate: d * (wide ? 7 : 5), scale: wide ? 0.86 : 0.8 }
            : { x: (i - (k - 1)) * 4, y: (i - (k - 1)) * -3, rotate: i === k - 1 ? 0 : ((i * 5) % 9) - 4, scale: 1 }
          return (
            <motion.button
              key={it.src}
              type="button"
              onClick={(e) => {
                // on touch, the first tap fans the deck; the next opens a poster
                if (!fan) return setFan(true)
                e.stopPropagation()
                onOpen(it.i)
              }}
              data-cursor="view"
              data-cursor-label="view"
              aria-label={`${phase.label}: ${it.title}, open larger`}
              className="absolute left-1/2 top-1/2 block h-[88%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-black ring-1 ring-black/20 shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)]"
              style={{ aspectRatio: `${Math.min(it.w / it.h, 0.9)}`, zIndex: i }}
              initial={false}
              animate={at}
              whileHover={fan ? { y: at.y - 18, scale: 0.92, zIndex: 50 } : undefined}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 22, delay: fan ? i * 0.02 : 0 }}
            >
              <img src={thumb(it.src)} alt={`${it.title} — ${it.kind}`} loading="lazy" decoding="async" draggable={false} className="size-full object-cover object-top" />
              {it.motion && (
                <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[10.5px] text-white">
                  <span className="size-1.5 animate-pulse rounded-full bg-ember" /> animated
                </span>
              )}
            </motion.button>
          )
        })}
        <span className="pointer-events-none absolute bottom-0 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-white px-3 py-1.5 font-mono text-[11.5px] shadow-lg" style={{ color: COKE_RED }}>
          {fan ? 'pick one to open' : `${k} ${k === 1 ? 'piece' : 'pieces'} · ${'ontouchstart' in globalThis ? 'tap' : 'hover'} to fan`}
        </span>
      </div>
      <p className="mt-6 font-mono text-[12px] text-white/70">phase {String(n).padStart(2, '0')}</p>
      <h4 className="mt-1.5 font-display text-[clamp(1.5rem,2vw,1.9rem)] font-medium leading-none tracking-[-0.04em] text-white">{phase.label}</h4>
      <p className="mt-2.5 max-w-[34ch] font-mono text-[12.5px] leading-[1.7] text-white/75">{phase.note}</p>
    </motion.li>
  )
}

/** One campaign phase: its lead poster, what the phase was for, and how many pieces it held. */
function PhaseCard({ phase, n, items, onOpen }) {
  const lead = items.find((it) => it.highlight) ?? items[0]
  return (
    <motion.li
      className="flex flex-col"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: n * 0.08, ease: EASE_OUT }}
    >
      <button
        type="button"
        onClick={() => onOpen(lead.i)}
        data-cursor="view"
        data-cursor-label="view"
        aria-label={`${phase.label}: ${lead.title}, open larger`}
        className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-black/40 ring-1 ring-white/10"
      >
        <img src={thumb(lead.src)} alt={`${lead.title} — ${lead.kind}`} loading="lazy" decoding="async" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 font-mono text-[11.5px]" style={{ color: COKE_RED }}>
          {items.length} {items.length === 1 ? 'piece' : 'pieces'} →
        </span>
        {lead.motion && (
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11px] text-white">
            <span className="size-1.5 animate-pulse rounded-full bg-ember" /> animated
          </span>
        )}
      </button>
      <p className="mt-5 font-mono text-[12px] text-white/70">phase {String(n).padStart(2, '0')}</p>
      <h4 className="mt-1.5 font-display text-[clamp(1.5rem,2vw,1.9rem)] font-medium leading-none tracking-[-0.04em] text-white">{phase.label}</h4>
      <p className="mt-2.5 max-w-[34ch] font-mono text-[12.5px] leading-[1.7] text-white/75">{phase.note}</p>
    </motion.li>
  )
}

export function Campaign() {
  const E = C.experience
  const wide = useWide()
  const reduce = useReducedMotion()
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
    <section id="experience" aria-label="Recent experience" className="relative scroll-mt-0 overflow-x-clip py-24 text-white md:py-32" style={{ background: COKE_RED }}>
      <Ribbon />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 font-mono text-[12.5px] text-white/70">
          <span className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-white" />
            </span>
            now playing · experience
          </span>
          <span className="flex items-center gap-3">
            udaipur — coca-cola all hands — 2026
          </span>
        </div>

        {/* the campaign identity, given its own stage */}
        <motion.div
          className="relative mt-10 grid items-center gap-8 overflow-hidden rounded-[28px] bg-[#170404] p-6 ring-1 ring-white/10 md:mt-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 size-[520px] -translate-y-1/2 rounded-full opacity-60 blur-3xl" style={{ background: `radial-gradient(circle, ${COKE_RED} 0%, transparent 65%)` }} />
          <motion.div
            className="relative grid place-items-center rounded-2xl border border-white/10 bg-black/30 px-6 py-10 md:py-14"
            initial={{ scale: 0.92 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease: EASE_OUT }}
          >
            <img src={img('coca-cola-gameplan.svg')} alt="Coca-Cola India & Southwest Asia — Gameplan: ignite, adapt, celebrate" width={412} height={219} loading="lazy" className="relative h-auto w-[78%] max-w-[420px] drop-shadow-[0_0_30px_rgba(228,30,38,0.45)]" />
            <span className="absolute left-4 top-4 font-mono text-[11px] text-white/50">campaign identity</span>
            <span className="absolute bottom-4 right-4 font-mono text-[11px] text-white/50">ahm ’26</span>
          </motion.div>
          <div className="relative">
            <p className="font-mono text-[12px] text-white/60">the theme</p>
            <h3 className="mt-2 font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[0.92] tracking-[-0.05em] text-white">gameplan</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {['ignite', 'adapt', 'celebrate'].map((w, k) => (
                <motion.li
                  key={w}
                  className="rounded-full px-4 py-2 font-mono text-[12.5px] text-white"
                  style={{ background: k === 0 ? COKE_RED : 'rgba(255,255,255,0.1)' }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + k * 0.12 }}
                >
                  {w}
                </motion.li>
              ))}
            </ul>
            <p className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-white/75">
              the theme of the coca-cola india &amp; southwest asia all hands, udaipur 2026 — the mark behind all 162 creatives.
            </p>
          </div>
        </motion.div>

      </div>

      {/* the bottle: the cap pops and every fact pours out of it */}
      <div className="relative mt-10 md:mt-6">{wide && !reduce ? <BottleStage /> : <div className="px-5"><BottleStack /></div>}</div>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        {/* the campaign as it ran: each phase with the work made for it */}
        <div className="mt-16 flex flex-wrap items-end justify-between gap-4 md:mt-24">
          <h3 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-medium leading-none tracking-[-0.045em] text-white">three phases, {flat.length} finals</h3>
          <p className="font-mono text-[12px] text-white/70">fan a phase open, then pick a poster</p>
        </div>
        <PhoneSwipe label="campaign phases" className="mt-10" tone="#fff" dark cardClass="w-[86%]">
          {E.phases.map((p, i) => (
            <PhaseDeck key={p.id} phase={p} n={i + 1} items={items.filter((it) => it.phase === p.label)} onOpen={setOpen} />
          ))}
        </PhoneSwipe>
        <ol className="mt-10 hidden gap-14 md:grid md:grid-cols-3 md:gap-8">
          {E.phases.map((p, i) => (
            <PhaseDeck key={p.id} phase={p} n={i + 1} items={items.filter((it) => it.phase === p.label)} onOpen={setOpen} />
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

/** One degree as a tall photo card: the campus fills it, the degree sits on top, and it opens up on hover. */
function DegreeCard({ e, i, now }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const city = i === 0 ? 'jabalpur' : 'new delhi'
  return (
    <motion.article
      ref={ref}
      className="group relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[24px] bg-char text-white md:min-h-[560px]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: EASE_OUT }}
    >
      <motion.img src={img(e.image)} alt={e.school} loading="lazy" className="absolute inset-0 -z-10 h-[116%] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" style={{ y }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      <div className="absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[12px] md:inset-x-7 md:top-7">
        <span className="rounded-full bg-white/15 px-3 py-1.5 text-white backdrop-blur-md">{e.years}</span>
        <span className={clsx('flex items-center gap-2 rounded-full px-3 py-1.5 backdrop-blur-md', now ? 'bg-white text-char' : 'bg-black/35 text-white/85')}>
          {now && <span className="size-2 animate-pulse rounded-full bg-ember" />}
          {now ? 'in progress' : 'graduated'}
        </span>
      </div>
      <div className="p-5 md:p-8">
        <p className="font-mono text-[12px] text-white/65">
          {String(i + 1).padStart(2, '0')} · {city}
        </p>
        <h3 className="mt-2 font-display text-[clamp(2rem,3.4vw,3.2rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white">
          {e.degree.replace(/,$/, '')}
        </h3>
        <p className="mt-2 text-[17px] tracking-[-0.01em] text-white/85">{e.field.replace('multi- disciplinary', 'multidisciplinary')}</p>
        {/* the school slides up out of the card on hover (always shown on touch) */}
        <div className="grid transition-[grid-template-rows] duration-500 ease-out [grid-template-rows:1fr] md:[grid-template-rows:0fr] md:group-hover:[grid-template-rows:1fr]">
          <div className="overflow-hidden">
            <p className="mt-4 border-t border-white/20 pt-4 font-mono text-[12.5px] leading-relaxed text-white/75">{e.school.toLowerCase()}</p>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export function Education() {
  const list = C.education
  const thisYear = 2027
  const route = useRef(null)
  const inView = useInView(route, { once: true, amount: 0.6 })
  return (
    <section id="education" className="on-paper scroll-mt-20 bg-sand px-5 pb-24 text-char md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1400px] border-t border-char/20 pt-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <RevealWords as="h2" text={C.educationHeading} className="font-display text-[clamp(2.6rem,5.4vw,5rem)] font-medium leading-[0.92] tracking-[-0.05em] text-char" />
          {/* the route between the two schools, drawn in as it comes into view */}
          <div ref={route} className="flex items-center gap-3 font-mono text-[12px] text-char/60">
            <span>jabalpur · 2020</span>
            <svg width="120" height="18" viewBox="0 0 120 18" aria-hidden className="overflow-visible">
              <motion.path d="M2 14 C 40 -4, 80 -4, 118 14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" initial={{ pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 1.4, ease: EASE_OUT }} />
              {inView && (
                <circle r="3.5" fill="#e03c24">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path="M2 14 C 40 -4, 80 -4, 118 14" />
                </circle>
              )}
            </svg>
            <span className="text-char">new delhi · now</span>
          </div>
        </div>

        <PhoneSwipe label="degrees" className="mt-10" tone="#e03c24" cardClass="w-[86%]">
          {list.map((e, i) => (
            <DegreeCard key={e.school} e={e} i={i} now={Number(e.years.split('–')[1]) >= thisYear} />
          ))}
        </PhoneSwipe>
        <div className="mt-14 hidden gap-6 md:grid md:grid-cols-2">
          {list.map((e, i) => (
            <DegreeCard key={e.school} e={e} i={i} now={Number(e.years.split('–')[1]) >= thisYear} />
          ))}
        </div>

        <div className="mt-20 flex items-end justify-between gap-6">
          <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.04em] text-char">certifications</h3>
          <span className={label}>{String(C.certifications.length).padStart(2, '0')} · 2022 – 2024</span>
        </div>
        <PhoneSwipe label="certifications" className="mt-8" cardClass="w-[78%]">
          {C.certifications.map((c) => (
            <div key={c.title} className="flex h-full min-h-[150px] flex-col rounded-2xl border border-char/10 bg-[#f6f4ef] p-5">
              <span className="grid size-12 place-items-center rounded-xl bg-white ring-1 ring-char/10">
                {c.logo && <img src={img(c.logo)} alt="" loading="lazy" className="max-h-7 max-w-8 object-contain" />}
              </span>
              <span className="mt-auto block pt-5 text-[15.5px] leading-snug tracking-[-0.01em] text-char">{c.title}</span>
              <span className="mt-1.5 block font-mono text-[11.5px] text-char/55">
                {c.issuer} · {c.date}
              </span>
            </div>
          ))}
        </PhoneSwipe>
        <ul className="mt-8 hidden border-t border-char/15 md:grid md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
          {C.certifications.map((c, k) => (
            <motion.li
              key={c.title}
              className="flex cursor-default items-start gap-4 border-b border-char/15 py-5"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: (k % 3) * 0.06, ease: EASE_OUT }}
            >
              <span className="grid h-8 w-9 shrink-0 place-items-center pt-0.5">
                {c.logo && <img src={img(c.logo)} alt="" loading="lazy" className="max-h-6 max-w-8 object-contain" />}
              </span>
              <span className="min-w-0">
                <span className="block text-[15.5px] leading-snug tracking-[-0.01em] text-char">{c.title}</span>
                <span className="mt-1.5 block font-mono text-[11.5px] text-char/55">
                  {c.issuer} · {c.date}
                </span>
              </span>
            </motion.li>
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

function yearsOf(r) {
  const a = 2022 + Math.floor(r.start / 12)
  const b = 2022 + Math.floor(r.end / 12)
  if (r.now) return `${a}–now`
  return a === b ? String(a) : `${a}–${String(b).slice(2)}`
}

/**
 * A company's mark on one plate: every plate is the same white card, and the mark sits inside
 * at one optical size, keeping its own colours (badge-style marks keep their own little tile).
 */
function CoMark({ r, className }) {
  const filled = r.fit && (r.full || r.logo)
  const plate = clsx(
    'relative grid shrink-0 place-items-center overflow-hidden rounded-xl shadow-[0_1px_0_rgba(20,20,20,0.04),0_8px_20px_-14px_rgba(20,20,20,0.45)]',
    filled ? 'ring-1 ring-black/10' : 'bg-white ring-1 ring-char/10',
    className,
  )
  let mark
  if (r.mark)
    mark = (
      <span className="grid aspect-square h-[62%] place-items-center rounded-lg font-display text-[15px] font-semibold lowercase tracking-[-0.04em] text-white" style={{ background: r.tone }}>
        {r.mark}
      </span>
    )
  else if (r.full)
    // a square badge logo (higlent): shown as its own rounded tile
    // a square badge logo (higlent): the tile becomes the badge, the mark centred large
    mark = <img src={img(r.logo)} alt="" loading="lazy" className="absolute left-1/2 top-1/2 h-[112%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2" />
  else if (r.fit)
    // a wordmark printed on its own colour (verdis): shown as a small badge
    // a wordmark printed on its own colour (verdis): the tile takes that colour edge to edge
    mark = <img src={img(r.logo)} alt="" loading="lazy" className="max-h-full w-[92%] object-contain" />
  else
    mark = (
      <img
        src={img(r.logo)}
        alt=""
        loading="lazy"
        className={clsx('max-h-[52%] max-w-[74%] object-contain', r.darken && 'brightness-0')}
        style={r.zoom ? { transform: `scale(${Math.min(r.zoom, 1.25)})` } : undefined}
      />
    )
  return (
    <span className={plate} style={filled ? { background: r.fit } : undefined}>
      {mark}
    </span>
  )
}

/** One role as a card: logo, company, role, dates and place, what happened, the numbers and tags. */
function RoleCard({ r, on, className, still = false }) {
  return (
    <motion.article
      className={clsx(className, 'rounded-2xl border bg-[#f6f4ef] p-5 transition-[border-color,box-shadow] duration-500 md:p-7', on ? 'border-char/25 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.35)]' : 'border-char/10')}
      initial={still ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
    >
      <header className="flex flex-wrap items-start gap-4 md:flex-nowrap md:gap-5">
        <CoMark r={r} className="h-12 w-24 md:h-14 md:w-28" />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-none tracking-[-0.045em] text-char">{r.company.toLowerCase()}</h3>
          <p className="mt-2 font-mono text-[12.5px] leading-snug" style={{ color: r.tone }}>{r.role}</p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[11.5px] md:w-auto md:flex-col md:flex-nowrap md:items-end md:gap-1.5">
          <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-char/15 bg-white px-2.5 py-1 text-char/75">
            {r.now && <span className="size-1.5 animate-pulse rounded-full" style={{ background: r.tone }} />}
            {r.dates}
          </span>
          <span className="text-char/50">{r.place} · {r.kind}</span>
        </div>
      </header>

      <p className="mt-5 max-w-[62ch] text-[15px] leading-relaxed text-char/80">{r.summary}</p>
      {r.extra && <p className="mt-3 max-w-[62ch] text-[14px] leading-relaxed text-char/60">{r.extra}</p>}

      {r.points.length > 0 && (
        <ul className="mt-6 grid gap-5 border-t border-char/12 pt-5 sm:grid-cols-2">
          {r.points.map((pt) => (
            <li key={pt.text} className="flex items-start gap-4">
              <span className="shrink-0 font-display text-[2.4rem] font-medium leading-none tracking-[-0.045em] text-char">
                <CountTo to={pt.n} />
                {pt.suffix}
              </span>
              <span className="pt-1 text-[13px] leading-snug text-char/65">{pt.text}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {r.tags.map((t) => (
            <span key={t} className="rounded-full border border-char/15 px-3 py-1.5 font-mono text-[11.5px] text-char/70">{t}</span>
          ))}
        </div>
        {r.link && (
          <a
            href={r.link.href}
            {...(r.link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            onClick={(e) => {
              if (r.link.href.startsWith('#') && !r.link.href.startsWith('#/')) {
                e.preventDefault()
                scrollToTarget(r.link.href)
              }
            }}
            className="inline-flex items-center gap-1.5 border-b border-char/40 pb-0.5 font-mono text-[12.5px] text-char hover:border-ember hover:text-ember"
          >
            {r.link.label} {r.link.href.startsWith('http') ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5" />}
          </a>
        )}
      </div>
    </motion.article>
  )
}

export function Career() {
  const roles = C.career.roles
  const n = roles.length
  const [active, setActive] = useState(0)
  const list = useRef(null)
  const cards = useRef([])
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })
  // the role nearest the middle of the screen is the one the side panel follows
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    cards.current.forEach((c) => c && io.observe(c))
    return () => io.disconnect()
  }, [])
  const cur = roles[active]
  const span = 60 // months from jan 2022 to the end of 2026
  const go = (i) => {
    const el = cards.current[i]
    if (el) scrollToTarget(el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3)
  }
  return (
    <section id="career" className="on-paper scroll-mt-20 bg-sand px-5 py-24 text-char md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 border-t border-char/20 pt-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] md:gap-16">
        {/* the side panel: heading, where you are now, and the years at a glance */}
        <div className="md:sticky md:top-28 md:self-start">
          <RevealWords as="h2" text={C.career.heading} className="font-display text-[clamp(3rem,6vw,6rem)] font-medium leading-[0.9] tracking-[-0.055em] text-char" />
          <p className="mt-5 max-w-[34ch] font-mono text-[12.5px] leading-[1.7] text-char/60">
            {String(n).padStart(2, '0')} teams since 2022 — product, campaigns, teaching and consulting. newest first.
          </p>

          <div className="mt-8 hidden rounded-2xl border border-char/12 bg-[#f6f4ef] p-5 md:block">
            <p className="flex items-center gap-2 font-mono text-[11.5px] text-char/50">
              <span className="size-2 animate-pulse rounded-full" style={{ background: roles[0].tone }} /> now
            </p>
            <p className="mt-1.5 text-[17px] font-medium leading-snug tracking-[-0.02em] text-char">
              {roles[0].role} · {roles[0].company.toLowerCase()}
            </p>

            {/* the years, with each role as a bar; the one you're reading lights up */}
            <div className="mt-6 border-t border-char/12 pt-5">
              <div className="flex justify-between font-mono text-[11px] text-char/45">
                {[2022, 2023, 2024, 2025, 2026].map((y) => (
                  <span key={y}>{y}</span>
                ))}
              </div>
              <ul className="mt-3 space-y-2">
                {roles.map((r, i) => {
                  const on = i === active
                  return (
                    <li key={r.company}>
                      <button type="button" onClick={() => go(i)} className="group flex w-full items-center gap-3 text-left" aria-label={`jump to ${r.company}`}>
                        <span className="relative h-2 flex-1 rounded-full bg-char/8">
                          <motion.span
                            className="absolute inset-y-0 rounded-full"
                            style={{ left: `${(r.start / span) * 100}%`, width: `${Math.max(2.5, ((r.end - r.start + 1) / span) * 100)}%`, background: r.tone }}
                            animate={{ opacity: on ? 1 : 0.3, scaleY: on ? 1.5 : 1 }}
                            transition={{ duration: 0.3 }}
                          />
                        </span>
                        <span className={clsx('w-[7.5rem] shrink-0 truncate font-mono text-[11.5px] transition-colors', on ? 'text-char' : 'text-char/45 group-hover:text-char/75')}>
                          {r.company.toLowerCase()}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* the role being read */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="mt-6 flex items-center gap-3 border-t border-char/12 pt-5"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <CoMark r={cur} className="h-10 w-20" />
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] text-char/45">
                    reading {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                  </span>
                  <span className="block truncate text-[15px] font-medium tracking-[-0.02em] text-char">{cur.company.toLowerCase()}</span>
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* the roles, on a line that fills as you read down */}
        <PhoneSwipe
          label="roles"
          tone="#e03c24"
          cardClass="w-[88%]"
          focus
          fit
          header={(at, jump) => (
            <div className="relative mb-5 overflow-hidden rounded-2xl border border-char/12 bg-[#f6f4ef] p-4">
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(20,20,20,0.08)_1px,transparent_1px)] [background-size:18px_18px]" />
              <div className="relative flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-[11px] text-char/55">
                  <span className="size-2 animate-pulse rounded-full" style={{ background: roles[at].tone }} />
                  {roles[at].now ? 'now' : roles[at].dates}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-char/45">
                  {String(at + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                </span>
              </div>
              {/* the years, each role a bar; the one on screen lights up, tap one to go there */}
              <div className="relative mt-3 flex justify-between font-mono text-[10.5px] text-char/40">
                {[2022, 2023, 2024, 2025, 2026].map((y) => (
                  <span key={y}>{String(y).slice(2)}</span>
                ))}
              </div>
              <ul className="relative mt-2 space-y-1.5">
                {roles.map((r, i) => (
                  <li key={r.company}>
                    <button type="button" onClick={() => jump(i)} aria-label={`go to ${r.company}`} className="relative block h-3.5 w-full rounded-full bg-char/[0.06]">
                      <motion.span
                        className="absolute inset-y-0 rounded-full"
                        style={{ left: `${(r.start / span) * 100}%`, width: `${Math.max(3, ((r.end - r.start + 1) / span) * 100)}%`, background: r.tone }}
                        animate={{ opacity: i === at ? 1 : 0.28 }}
                        transition={{ duration: 0.3 }}
                      />
                      {i === at && (
                        <motion.span layoutId="role-pin" className="absolute -top-0.5 size-[18px] rounded-full border-2 bg-white shadow" style={{ borderColor: r.tone, left: `calc(${(r.start / span) * 100}% - 9px)` }} />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              <AnimatePresence mode="wait">
                <motion.p
                  key={at}
                  className="relative mt-3 truncate text-[14px] font-medium tracking-[-0.02em] text-char"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                >
                  {roles[at].company.toLowerCase()} <span className="font-mono text-[11.5px] font-normal text-char/50">· {roles[at].place}</span>
                </motion.p>
              </AnimatePresence>
            </div>
          )}
        >
          {roles.map((r) => (
            <RoleCard key={r.company} r={r} on still />
          ))}
        </PhoneSwipe>
        <ol ref={list} className="relative hidden md:block">
          <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-char/15 md:left-[23px]" />
          <motion.span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-char md:left-[23px]" style={{ scaleY: fill }} />
          {roles.map((r, i) => {
            const on = i === active
            return (
              <li key={r.company} ref={(el) => (cards.current[i] = el)} data-i={i} className="relative pb-6 pl-12 last:pb-0 md:pb-8 md:pl-16">
                {/* the node on the line */}
                <span
                  aria-hidden
                  className="absolute left-[12px] top-9 grid size-[15px] place-items-center rounded-full border-2 bg-sand transition-transform duration-300 md:left-4"
                  style={{ borderColor: r.tone, transform: on ? 'scale(1.25)' : 'scale(1)' }}
                >
                  {on && <span className="size-[5px] rounded-full" style={{ background: r.tone }} />}
                </span>
                <RoleCard r={r} on={on} />
              </li>
            )
          })}
        </ol>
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
            <RevealWords as="h2" text="anchor point" className="mt-5 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.05em] text-char" />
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
