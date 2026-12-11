import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'


const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Size a canvas to its box at up to 2× pixel density; calls `onSize(w, h)` on every change. */
function useCanvas(onSize) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
      onSize(width, height)
    })
    ro.observe(canvas)
    return () => ro.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return ref
}

/** Run `frame(dt)` every animation frame, but only while the element is on screen and the tab is visible. */
function useVisibleLoop(ref, frame) {
  useEffect(() => {
    let raf = 0
    let visible = false
    let last = 0
    const loop = (t) => {
      const dt = last ? Math.min(64, t - last) : 16
      last = t
      frame.current(dt)
      raf = requestAnimationFrame(loop)
    }
    const sync = () => {
      const on = visible && document.visibilityState === 'visible'
      if (on && !raf) {
        last = 0
        raf = requestAnimationFrame(loop)
      } else if (!on && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }
    const io = new IntersectionObserver(([e]) => ((visible = e.isIntersecting), sync()))
    io.observe(ref.current)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      cancelAnimationFrame(raf)
    }
  }, [ref, frame])
}

/* ============================== droplet ============================== */

const TILT = 0.32 // how flat the water looks: 1 = straight down, 0 = edge-on

/**
 * Dark, still water seen from above at an angle. A drop falls every few seconds; rings spread and
 * fade, and a small rebound drop makes a second, softer ripple. Tap the water to drop one.
 */
export function Droplet({ className }) {
  const st = useRef({ w: 0, h: 0, drops: [], jets: [], rings: [], next: 700 })
  const canvasRef = useCanvas((w, h) => {
    st.current.w = w
    st.current.h = h
    draw()
  })

  const pool = () => {
    const s = st.current
    const rx = s.w * 0.48
    return { cx: s.w / 2, cy: s.h * 0.64, rx, ry: rx * TILT }
  }

  const spawn = (x, y, size = 1) => {
    const s = st.current
    s.drops.push({ x, ty: y, y: y - s.h * 0.62, v: 0, size })
  }

  function teardrop(ctx, x, y, r, stretch) {
    ctx.beginPath()
    ctx.moveTo(x, y - r * stretch)
    ctx.quadraticCurveTo(x + r * 1.02, y - r * 0.7, x + r, y)
    ctx.arc(x, y, r, 0, Math.PI)
    ctx.quadraticCurveTo(x - r * 1.02, y - r * 0.7, x, y - r * stretch)
    ctx.closePath()
  }

  function draw() {
    const s = st.current
    const canvas = canvasRef.current
    if (!canvas || !s.w) return
    const ctx = canvas.getContext('2d')
    const { cx, cy, rx } = pool()
    ctx.clearRect(0, 0, s.w, s.h)

    // the water: a soft pool of light that fades out to the page
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(1, TILT)
    const water = ctx.createRadialGradient(0, 0, 0, 0, 0, rx)
    water.addColorStop(0, 'rgba(255,255,255,0.085)')
    water.addColorStop(0.6, 'rgba(255,255,255,0.035)')
    water.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = water
    ctx.beginPath()
    ctx.arc(0, 0, rx, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // ripples: each impact sends out three wavefronts, a lit crest with a dark trough inside it
    const speed = (rx * 0.95) / 3600
    for (const ring of s.rings) {
      for (let i = 0; i < 3; i++) {
        const t = ring.t - i * 200
        if (t <= 0) continue
        const p = t / 3600
        if (p >= 1) continue
        const r = 2 + t * speed * (1 - i * 0.12)
        const fade = (1 - p) ** 2 * Math.max(0, 1 - r / rx) * ring.size * (1 - i * 0.28)
        ctx.lineWidth = 1.4 * (1 - p) + 0.4
        ctx.beginPath()
        ctx.ellipse(ring.x, ring.y, r, r * TILT, 0, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255,255,255,${0.5 * fade})`
        ctx.stroke()
        if (r > 4) {
          ctx.beginPath()
          ctx.ellipse(ring.x, ring.y + 1, r - 3, (r - 3) * TILT, 0, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(0,0,0,${0.7 * fade})`
          ctx.stroke()
        }
      }
    }

    // falling drops, with a faint reflection rising to meet them
    for (const d of s.drops) {
      const r = 5.6 * d.size
      const near = Math.max(0, 1 - (d.ty - d.y) / (s.h * 0.62))
      ctx.beginPath()
      ctx.ellipse(d.x, d.ty + (d.ty - d.y) * TILT * 0.5, r * 0.8, r * 0.8 * TILT, 0, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255,255,255,${0.12 * near * near})`
      ctx.fill()
      drawDrop(ctx, d.x, d.y, r, 2.4 + d.v * 2)
    }
    for (const j of s.jets) {
      const h = Math.sin((Math.PI * j.t) / 560) * s.h * 0.07 * j.size
      drawDrop(ctx, j.x, j.y - h, 2.6 * j.size, 1.6)
    }
  }

  function drawDrop(ctx, x, y, r, stretch) {
    const body = ctx.createLinearGradient(x - r, y - r * stretch, x + r, y + r)
    body.addColorStop(0, '#2a2a2a')
    body.addColorStop(1, '#030303')
    teardrop(ctx, x, y, r, stretch)
    ctx.fillStyle = body
    ctx.fill()
    ctx.lineWidth = 0.8
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x - r * 0.38, y - r * 0.15, Math.max(0.7, r * 0.22), 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.fill()
  }

  const frame = useRef(() => {})
  frame.current = (dt) => {
    const s = st.current
    const { cx, cy } = pool()
    if (!reduceMotion()) {
      s.next -= dt
      if (s.next <= 0) {
        spawn(cx + (Math.random() - 0.5) * s.w * 0.1, cy + (Math.random() - 0.5) * 6)
        s.next = 3400 + Math.random() * 1800
      }
    }
    for (const d of s.drops) {
      d.v += 0.0016 * dt
      d.y += d.v * dt
      if (d.y >= d.ty) {
        d.dead = true
        s.rings.push({ x: d.x, y: d.ty, t: 0, size: d.size })
        if (d.size > 0.6) s.jets.push({ x: d.x, y: d.ty, t: 0, size: d.size * 0.5 })
      }
    }
    for (const j of s.jets) {
      j.t += dt
      if (j.t >= 560) {
        j.dead = true
        s.rings.push({ x: j.x, y: j.y, t: 0, size: 0.45 })
      }
    }
    for (const r of s.rings) r.t += dt
    s.drops = s.drops.filter((d) => !d.dead)
    s.jets = s.jets.filter((j) => !j.dead)
    s.rings = s.rings.filter((r) => r.t < 4000)
    draw()
  }
  useVisibleLoop(canvasRef, frame)

  const onPointerDown = (e) => {
    const s = st.current
    const box = e.currentTarget.getBoundingClientRect()
    const { cx, cy, rx, ry } = pool()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    const inside = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
    if (s.drops.length > 6) return
    spawn(inside ? x : cx + (x - cx) * 0.5, inside ? y : cy, 0.85)
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="a drop of water falling into still, dark water; tap to drop another"
      className={clsx('block size-full cursor-pointer touch-pan-y select-none', className)}
      onPointerDown={onPointerDown}
    />
  )
}

/* ============================== moon ============================== */

const SYNODIC = 29.530588853
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14) // a known new moon

/** 0 = new, 0.25 = first quarter, 0.5 = full, 0.75 = last quarter. */
export function moonPhase(date = new Date()) {
  const days = (date.getTime() - NEW_MOON) / 86400000
  return (((days / SYNODIC) % 1) + 1) % 1
}

export function phaseName(p) {
  const names = ['new moon', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full moon', 'waning gibbous', 'last quarter', 'waning crescent']
  return names[Math.round(p * 8) % 8]
}

const illumination = (p) => (1 - Math.cos(2 * Math.PI * p)) / 2

/** Seeded random, so the craters are the same on every visit. */
function seeded(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

/** Paint the moon's surface once: grey disc, dark maria, small craters with lit rims. */
function paintSurface(size) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  const r = size / 2
  const rnd = seeded(7)
  ctx.beginPath()
  ctx.arc(r, r, r, 0, Math.PI * 2)
  ctx.clip()
  const base = ctx.createRadialGradient(r * 0.8, r * 0.75, r * 0.1, r, r, r)
  base.addColorStop(0, '#f2f2f0')
  base.addColorStop(1, '#b9b9b6')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, size, size)
  // maria
  const maria = [[0.38, 0.34, 0.2], [0.58, 0.3, 0.16], [0.47, 0.52, 0.22], [0.66, 0.56, 0.12], [0.3, 0.6, 0.13], [0.55, 0.72, 0.1]]
  for (const [x, y, s] of maria) {
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      ctx.arc((x + (rnd() - 0.5) * 0.08) * size, (y + (rnd() - 0.5) * 0.08) * size, s * size * (0.5 + rnd() * 0.5), 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(80,80,78,0.18)'
      ctx.fill()
    }
  }
  // craters
  for (let i = 0; i < 70; i++) {
    const cr = size * (0.006 + rnd() ** 3 * 0.05)
    const x = rnd() * size
    const y = rnd() * size
    ctx.beginPath()
    ctx.arc(x, y, cr, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(60,60,58,0.22)'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(x - cr * 0.15, y - cr * 0.15, cr, Math.PI * 0.9, Math.PI * 1.6)
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'
    ctx.lineWidth = Math.max(0.6, cr * 0.18)
    ctx.stroke()
  }
  return c
}

/**
 * The moon in tonight's real phase. Drag across it (or use the arrow keys) to move through the
 * month; let go and it eases back to tonight. Drawn only when something changes.
 */
export function Moon({ className, onPhase }) {
  const today = useRef(moonPhase()).current
  const s = useRef({ w: 0, h: 0, p: today, target: today, drag: null, surface: null, raf: 0 })
  const canvasRef = useCanvas((w, h) => {
    s.current.w = w
    s.current.h = h
    s.current.surface = null
    draw()
  })
  const [phase, setPhase] = useState(today)

  function draw() {
    const st = s.current
    const canvas = canvasRef.current
    if (!canvas || !st.w) return
    const ctx = canvas.getContext('2d')
    const r = Math.min(st.w, st.h) / 2 - 24
    const cx = st.w / 2
    const cy = st.h / 2
    const dpr = canvas.width / st.w
    if (!st.surface) st.surface = paintSurface(Math.round(r * 2 * dpr))
    ctx.clearRect(0, 0, st.w, st.h)

    const p = st.p
    const lit = illumination(p)

    // glow grows with the lit fraction
    const glow = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.5)
    glow.addColorStop(0, `rgba(255,255,255,${0.05 + lit * 0.14})`)
    glow.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, st.w, st.h)

    // earthshine: the dark side stays faintly visible
    ctx.save()
    ctx.globalAlpha = 0.09
    ctx.drawImage(st.surface, cx - r, cy - r, r * 2, r * 2)
    ctx.restore()

    // the lit part: a half-disc on the sunward side plus the terminator ellipse
    const waxing = p < 0.5
    const k = Math.cos(2 * Math.PI * p) // 1 at new, -1 at full
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, !waxing)
    ctx.ellipse(cx, cy, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, waxing ? k > 0 : k < 0)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(st.surface, cx - r, cy - r, r * 2, r * 2)
    ctx.restore()

    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // ease toward the target phase, then stop drawing
  const animate = () => {
    const st = s.current
    if (st.raf) return
    const step = () => {
      let d = st.target - st.p
      d -= Math.round(d)
      st.p = (st.p + d * 0.12 + 1) % 1
      draw()
      setPhase(st.p)
      if (Math.abs(d) > 0.0008) st.raf = requestAnimationFrame(step)
      else {
        st.p = st.target
        draw()
        setPhase(st.p)
        st.raf = 0
      }
    }
    st.raf = requestAnimationFrame(step)
  }
  useEffect(() => () => cancelAnimationFrame(s.current.raf), [])
  useEffect(() => onPhase?.(phase, phase === today), [phase, today, onPhase])

  const setTarget = (p) => {
    s.current.target = ((p % 1) + 1) % 1
    animate()
  }
  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    s.current.drag = { x: e.clientX, from: s.current.target }
  }
  const onPointerMove = (e) => {
    const st = s.current
    if (!st.drag) return
    setTarget(st.drag.from + (e.clientX - st.drag.x) / (st.w * 1.2))
  }
  const onPointerUp = () => {
    if (!s.current.drag) return
    s.current.drag = null
    setTimeout(() => !s.current.drag && setTarget(today), 1400)
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      setTarget(s.current.target + (e.key === 'ArrowRight' ? 1 / 29.5 : -1 / 29.5))
    } else if (e.key === 'Home') setTarget(today)
  }

  return (
    <canvas
      ref={canvasRef}
      role="slider"
      tabIndex={0}
      aria-label="moon phase — drag or use the arrow keys"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(illumination(phase) * 100)}
      aria-valuetext={`${phaseName(phase)}, ${Math.round(illumination(phase) * 100)}% lit`}
      data-cursor="view"
      data-cursor-label="drag"
      className={clsx('block size-full cursor-ew-resize touch-pan-y select-none rounded-full outline-none focus-visible:ring-1 focus-visible:ring-white/40', className)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    />
  )
}

export { illumination }
