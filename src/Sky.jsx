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

/** Light glints scattered over the water, in pool units (-1..1). `path` packs them into a moonlit column. */
function makeGlints(n, seed, path = false) {
  const rnd = seeded(seed)
  return Array.from({ length: n }, () => {
    const a = rnd() * Math.PI * 2
    const r = Math.sqrt(rnd())
    return {
      u: path ? (rnd() - 0.5) * (0.06 + rnd() * 0.16) : Math.cos(a) * r,
      v: path ? rnd() * 1.9 - 0.95 : Math.sin(a) * r,
      len: path ? 0.05 + rnd() * 0.1 : 0.03 + rnd() * 0.07,
      ph: rnd() * Math.PI * 2,
      sp: 0.0012 + rnd() * 0.0025,
      drift: (rnd() - 0.5) * 0.000012,
      bright: path ? 0.8 : 0.5,
    }
  })
}

const VARIANTS = {
  // one drop near the middle every few seconds
  single: { every: [2200, 3400], size: [1, 1], spread: 0.08, fall: 0.62, cy: 0.64, glints: 110 },
  // a light rain of smaller drops anywhere on the water
  rain: { every: [450, 1300], size: [0.45, 0.85], spread: 0.8, fall: 0.5, cy: 0.5, glints: 120 },
}

/**
 * Dark water seen from above at an angle. Glints of light shimmer on the surface; drops fall, throw
 * a small crown of spray and send out rings that bend the light as they pass. Tap to drop one.
 */
export function Droplet({ className, variant = 'single', moonlight = false, label }) {
  const cfg = VARIANTS[variant]
  const st = useRef(null)
  if (!st.current) {
    st.current = {
      w: 0, h: 0, t: 0, drops: [], spray: [], rings: [], next: 600,
      glints: [...makeGlints(cfg.glints, 11), ...(moonlight ? makeGlints(60, 23, true) : [])],
    }
  }
  const canvasRef = useCanvas((w, h) => {
    st.current.w = w
    st.current.h = h
    draw()
  })

  const pool = () => {
    const s = st.current
    const rx = Math.min(s.w * 0.48, (s.h * 0.42) / TILT)
    return { cx: s.w / 2, cy: s.h * cfg.cy, rx, ry: rx * TILT }
  }
  const between = ([lo, hi]) => lo + Math.random() * (hi - lo)

  const spawn = (x, y, size) => {
    const s = st.current
    s.drops.push({ x, ty: y, y: y - s.h * cfg.fall, v: 0, size })
  }

  const splash = (x, y, size) => {
    const s = st.current
    s.rings.push({ x, y, t: 0, size, life: 1600 + 2400 * size })
    if (size < 0.4) return
    const n = Math.round(5 + size * 5)
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = (0.025 + Math.random() * 0.05) * size
      s.spray.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * TILT, vz: (0.1 + Math.random() * 0.12) * Math.sqrt(size), t: 0, r: 0.8 + Math.random() * size })
    }
  }

  function drawDrop(ctx, x, y, r, stretch) {
    const body = ctx.createLinearGradient(x - r, y - r * stretch, x + r, y + r)
    body.addColorStop(0, '#2e2e2e')
    body.addColorStop(1, '#020202')
    ctx.beginPath()
    ctx.moveTo(x, y - r * stretch)
    ctx.quadraticCurveTo(x + r * 1.02, y - r * 0.7, x + r, y)
    ctx.arc(x, y, r, 0, Math.PI)
    ctx.quadraticCurveTo(x - r * 1.02, y - r * 0.7, x, y - r * stretch)
    ctx.closePath()
    ctx.fillStyle = body
    ctx.fill()
    ctx.lineWidth = 0.9
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x - r * 0.38, y - r * 0.15, Math.max(0.8, r * 0.22), 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    ctx.fill()
  }

  /** Wavefront radii of a ring at its age, with how strongly each still shows. */
  const fronts = (ring, speed) => {
    const out = []
    for (let i = 0; i < 4; i++) {
      const t = ring.t - i * 150
      if (t <= 0) continue
      const p = t / ring.life
      if (p >= 1) continue
      out.push({ r: 2 + t * speed * (1 - i * 0.1), p, k: (1 - p) ** 2 * ring.size * (1 - i * 0.22) })
    }
    return out
  }

  function draw() {
    const s = st.current
    const canvas = canvasRef.current
    if (!canvas || !s.w) return
    const ctx = canvas.getContext('2d')
    const { cx, cy, rx, ry } = pool()
    const speed = (rx * 0.9) / 3600
    ctx.clearRect(0, 0, s.w, s.h)

    // the body of water: darker than the page, with a sheen on the far side
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(1, TILT)
    const deep = ctx.createRadialGradient(0, 0, 0, 0, 0, rx)
    deep.addColorStop(0, 'rgba(0,0,0,0.55)')
    deep.addColorStop(0.75, 'rgba(0,0,0,0.3)')
    deep.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = deep
    ctx.beginPath()
    ctx.arc(0, 0, rx, 0, Math.PI * 2)
    ctx.fill()
    const sheen = ctx.createRadialGradient(0, -rx * 0.45, 0, 0, -rx * 0.45, rx * 0.8)
    sheen.addColorStop(0, `rgba(255,255,255,${moonlight ? 0.1 : 0.08})`)
    sheen.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = sheen
    ctx.fill()
    ctx.restore()

    const wave = s.rings.map((ring) => ({ ring, fronts: fronts(ring, speed) }))

    // glints: short streaks of light that shimmer, and lift and flare as a ring passes under them
    for (const g of s.glints) {
      const edge = 1 - (g.u * g.u + g.v * g.v)
      if (edge <= 0) continue
      const x = cx + g.u * rx
      const y = cy + g.v * ry
      const depth = 0.5 + 0.5 * ((g.v + 1) / 2)
      let lift = 0
      let flare = 0
      for (const { ring, fronts: fs } of wave) {
        const d = Math.hypot(x - ring.x, (y - ring.y) / TILT)
        for (const f of fs) {
          const w = Math.exp(-(((d - f.r) / 12) ** 2)) * f.k
          flare += w
          lift += Math.sin((d - f.r) / 4) * w
        }
      }
      const shimmer = (0.5 + 0.5 * Math.sin(s.t * g.sp + g.ph)) ** 2
      const a = Math.min(0.9, (shimmer * g.bright + flare * 0.6) * edge * depth)
      if (a < 0.01) continue
      const len = g.len * rx * depth * (1 + flare * 0.6)
      ctx.fillStyle = `rgba(255,255,255,${a})`
      ctx.fillRect(x - len / 2, y - lift * 3 * TILT, len, depth > 0.75 ? 1.4 : 1)
    }

    // rings: a lit crest with a dark trough just inside it
    for (const { ring, fronts: fs } of wave) {
      for (const f of fs) {
        const fade = f.k * Math.max(0, 1 - f.r / (rx * 1.05))
        ctx.lineWidth = 2 * (1 - f.p) + 0.5
        ctx.beginPath()
        ctx.ellipse(ring.x, ring.y, f.r, f.r * TILT, 0, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255,255,255,${Math.min(0.85, 0.8 * fade)})`
        ctx.stroke()
        if (f.r > 4) {
          ctx.beginPath()
          ctx.ellipse(ring.x, ring.y + 1.2, f.r - 3.5, (f.r - 3.5) * TILT, 0, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(0,0,0,${0.85 * fade})`
          ctx.stroke()
        }
      }
      // the flash where the drop went in
      if (ring.t < 260) {
        const k = 1 - ring.t / 260
        ctx.beginPath()
        ctx.ellipse(ring.x, ring.y, 7 * ring.size, 7 * ring.size * TILT, 0, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${0.5 * k * ring.size})`
        ctx.fill()
      }
    }

    // falling drops, each with a reflection rising to meet it
    for (const d of s.drops) {
      const r = 5.6 * d.size
      const near = Math.max(0, 1 - (d.ty - d.y) / (s.h * cfg.fall))
      ctx.beginPath()
      ctx.ellipse(d.x, d.ty + (d.ty - d.y) * TILT * 0.4, r * 0.9, r * 0.9 * TILT, 0, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255,255,255,${0.18 * near * near})`
      ctx.fill()
      drawDrop(ctx, d.x, d.y, r, 2.4 + d.v * 2)
    }

    // spray
    for (const p of s.spray) {
      const z = p.vz * p.t - 0.0009 * p.t * p.t * 0.5
      ctx.beginPath()
      ctx.arc(p.x + p.vx * p.t, p.y + p.vy * p.t - z, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255,255,255,0.75)'
      ctx.fill()
    }
  }

  const frame = useRef(() => {})
  frame.current = (dt) => {
    const s = st.current
    const still = reduceMotion()
    const { cx, cy } = pool()
    if (!still) {
      s.t += dt
      s.next -= dt
      if (s.next <= 0) {
        const a = Math.random() * Math.PI * 2
        const r = Math.sqrt(Math.random()) * cfg.spread
        const { rx, ry } = pool()
        spawn(cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry, between(cfg.size))
        s.next = between(cfg.every)
      }
      for (const g of s.glints) {
        g.u += g.drift * dt
        if (g.u > 1) g.u = -1
        if (g.u < -1) g.u = 1
      }
    }
    for (const d of s.drops) {
      d.v += 0.0016 * dt
      d.y += d.v * dt
      if (d.y >= d.ty) {
        d.dead = true
        splash(d.x, d.ty, d.size)
      }
    }
    for (const p of s.spray) {
      p.t += dt
      if (p.vz * p.t - 0.00045 * p.t * p.t < 0 && p.t > 20) {
        p.dead = true
        s.rings.push({ x: p.x + p.vx * p.t, y: p.y + p.vy * p.t, t: 0, size: 0.22, life: 900 })
      }
    }
    for (const r of s.rings) r.t += dt
    s.drops = s.drops.filter((d) => !d.dead)
    s.spray = s.spray.filter((p) => !p.dead)
    s.rings = s.rings.filter((r) => r.t < r.life + 600)
    draw()
  }
  useVisibleLoop(canvasRef, frame)

  const onPointerDown = (e) => {
    const s = st.current
    if (s.drops.length > 8) return
    const box = e.currentTarget.getBoundingClientRect()
    const { cx, cy, rx, ry } = pool()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    const inside = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
    spawn(inside ? x : cx + (x - cx) * 0.5, inside ? y : cy, variant === 'rain' ? 0.8 : 0.9)
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label ?? 'drops of water falling into still, dark water; tap to drop another'}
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
