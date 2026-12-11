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

/* ============================== galaxy ============================== */

const sprites = new Map()
/** A small soft halo in a star's colour, drawn once and reused. */
function glowSprite(color) {
  if (!sprites.has(color)) {
    const c = document.createElement('canvas')
    c.width = c.height = 32
    const g = c.getContext('2d')
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
    grad.addColorStop(0, `rgba(${color},0.9)`)
    grad.addColorStop(0.25, `rgba(${color},0.25)`)
    grad.addColorStop(1, `rgba(${color},0)`)
    g.fillStyle = grad
    g.fillRect(0, 0, 32, 32)
    sprites.set(color, c)
  }
  return sprites.get(color)
}

/** Gaussian-ish random from a seeded uniform one. */
const gauss = (rnd) => (rnd() + rnd() + rnd() - 1.5) / 1.5

/**
 * Build the galaxy once: a barred spiral with two major arms and two minor ones, a bulging core,
 * a thin disc of field stars and soft haze along the arms. Radii are in units of the disc radius.
 */
function buildGalaxy(count) {
  const rnd = seeded(2027)
  const stars = []
  const haze = []
  const PITCH = Math.tan((21 * Math.PI) / 180)
  const arm = (r, k) => k * (Math.PI / 2) + Math.log(Math.max(r, 0.2) / 0.2) / PITCH
  for (let i = 0; i < count; i++) {
    const kind = rnd()
    let r
    let th
    let lift = 0
    let warm = 0
    if (kind < 0.12) {
      // the bulge: dense, round-ish, warm
      r = Math.abs(gauss(rnd)) * 0.2
      th = rnd() * Math.PI * 2
      lift = gauss(rnd) * 0.05
      warm = 1
    } else if (kind < 0.19) {
      // the bar through the middle
      r = Math.abs(gauss(rnd)) * 0.26
      th = (rnd() < 0.5 ? 0 : Math.PI) + gauss(rnd) * 0.18
      warm = 0.7
    } else if (kind < 0.8) {
      // the arms: two strong, two faint
      const k = rnd() < 0.72 ? (rnd() < 0.5 ? 0 : 2) : rnd() < 0.5 ? 1 : 3
      r = 0.1 + rnd() ** 0.8 * 0.9
      th = arm(r, k) + gauss(rnd) * (0.16 + 0.22 * (1 - r))
      r += gauss(rnd) * 0.02
      warm = 0.15
    } else {
      // the thin disc between the arms
      r = 0.08 + rnd() ** 0.7 * 0.95
      th = rnd() * Math.PI * 2
      warm = 0.3
    }
    // most stars are faint; a few in a hundred are bright enough to glow
    const b = rnd() ** 4
    const bright = b > 0.85
    const hue = rnd()
    // colour by population: old gold stars in the core, young blue-white ones in the arms,
    // and the odd red giant anywhere
    const color =
      hue < 0.05 ? '255,170,140' : warm > 0.6 ? (hue < 0.6 ? '255,214,170' : '255,236,214') : warm < 0.2 ? (hue < 0.55 ? '186,204,255' : '226,232,255') : '238,236,230'
    stars.push({
      r,
      th,
      lift,
      size: bright ? 1.4 + (b - 0.85) * 5 : 0.55 + b * 0.9,
      a: bright ? 1 : 0.2 + b * 1.1,
      bright,
      color,
      tw: rnd() * Math.PI * 2,
    })
  }
  for (let i = 0; i < 240; i++) {
    const k = i % 2 ? 0 : 2
    const r = 0.12 + rnd() ** 0.9 * 0.8
    haze.push({ r, th: arm(r, k) + gauss(rnd) * 0.22, size: 0.025 + rnd() * 0.04, a: 0.0015 + rnd() * 0.0025 })
  }
  return { stars, haze }
}

/**
 * The Milky Way, seen from outside at an angle, turning slowly: the inner stars circle faster than
 * the outer ones, as they do. Moving the pointer tilts it a little.
 */
export function Galaxy({ className }) {
  const st = useRef(null)
  if (!st.current) {
    const bg = seeded(77)
    st.current = {
      w: 0,
      h: 0,
      t: 0,
      tilt: 0.52,
      tiltTo: 0.52,
      turn: -0.18,
      turnTo: -0.18,
      ...buildGalaxy(window.innerWidth < 640 ? 2600 : 5200),
      field: Array.from({ length: 140 }, () => ({ x: bg(), y: bg(), a: 0.12 + bg() ** 3 * 0.6, tw: bg() * 6.28, sp: 0.0008 + bg() * 0.002 })),
    }
  }
  const canvasRef = useCanvas((w, h) => {
    st.current.w = w
    st.current.h = h
    draw()
  })

  function draw() {
    const s = st.current
    const canvas = canvasRef.current
    if (!canvas || !s.w) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, s.w, s.h)
    const cx = s.w / 2
    const cy = s.h / 2
    const R = Math.min(s.w * 0.44, (s.h * 0.47) / Math.hypot(Math.sin(s.turn), s.tilt * Math.cos(s.turn)))
    const ct = Math.cos(s.turn)
    const sn = Math.sin(s.turn)
    // a point on the disc (radius r, angle th, height z) to the screen
    const proj = (r, th, z = 0) => {
      const x = Math.cos(th) * r * R
      const y = Math.sin(th) * r * R * s.tilt - z * R * Math.sqrt(1 - s.tilt * s.tilt)
      return [cx + x * ct - y * sn, cy + x * sn + y * ct]
    }

    // the distant sky
    for (const f of s.field) {
      ctx.globalAlpha = f.a * (0.6 + 0.4 * Math.sin(s.t * f.sp + f.tw))
      ctx.fillStyle = '#fff'
      ctx.fillRect(f.x * s.w, f.y * s.h, 1, 1)
    }

    // the faint warm glow of the core, flattened with the disc
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(s.turn)
    ctx.scale(1, s.tilt + 0.12)
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.42)
    core.addColorStop(0, 'rgba(255,214,170,0.16)')
    core.addColorStop(0.25, 'rgba(255,205,160,0.06)')
    core.addColorStop(1, 'rgba(255,200,150,0)')
    ctx.globalAlpha = 1
    ctx.fillStyle = core
    ctx.beginPath()
    ctx.arc(0, 0, R * 0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // haze along the arms
    ctx.fillStyle = 'rgb(170,185,230)'
    for (const h of s.haze) {
      const [x, y] = proj(h.r, h.th + spin(h.r) * s.t)
      ctx.globalAlpha = h.a
      ctx.beginPath()
      ctx.ellipse(x, y, h.size * R, h.size * R * s.tilt, s.turn, 0, Math.PI * 2)
      ctx.fill()
    }

    // the stars
    for (const p of s.stars) {
      const [x, y] = proj(p.r, p.th + spin(p.r) * s.t, p.lift)
      const fade = Math.min(1, (1.05 - p.r) * 4)
      if (fade <= 0) continue
      ctx.globalAlpha = Math.min(1, p.a) * fade
      ctx.fillStyle = `rgb(${p.color})`
      if (p.bright) {
        // a bright star: a soft halo that breathes, and a crisp round point
        const twinkle = 0.7 + 0.3 * Math.sin(s.t * 0.0025 + p.tw)
        const halo = p.size * 3.2
        ctx.globalAlpha = 0.5 * fade * twinkle
        ctx.drawImage(glowSprite(p.color), x - halo, y - halo, halo * 2, halo * 2)
        ctx.globalAlpha = fade
        ctx.beginPath()
        ctx.arc(x, y, p.size * 0.55, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillRect(x - p.size / 2, y - p.size / 2, p.size, p.size)
      }
    }
    ctx.globalAlpha = 1
  }

  // a flat rotation curve: the same speed at every radius, so inner stars lap the outer ones
  const spin = (r) => 0.00011 / (r + 0.12)

  const frame = useRef(() => {})
  frame.current = (dt) => {
    const s = st.current
    if (!reduceMotion()) s.t += dt
    s.tilt += (s.tiltTo - s.tilt) * Math.min(1, dt * 0.003)
    s.turn += (s.turnTo - s.turn) * Math.min(1, dt * 0.003)
    draw()
  }
  useVisibleLoop(canvasRef, frame)

  const onPointerMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    st.current.turnTo = -0.18 + x * 0.25
    st.current.tiltTo = 0.52 + y * 0.18
  }
  const onPointerLeave = () => {
    st.current.turnTo = -0.18
    st.current.tiltTo = 0.52
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="the milky way, a barred spiral galaxy, turning slowly; move the pointer to tilt it"
      className={clsx('block size-full touch-pan-y select-none', className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    />
  )
}

/** Seeded random, so the craters are the same on every visit. */
function seeded(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}
