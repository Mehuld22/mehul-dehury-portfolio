import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import clsx from 'clsx'

/**
 * Skills as pills that fall into the footer and pile up; grab one to throw it around.
 * Each pill is a capsule (two points joined by a stick, with a radius), simulated with verlet steps.
 */

const SKILLS = [
  ['interaction design', 'sand'],
  ['user research', 'ember'],
  ['figma', 'line'],
  ['wireframing', 'sand'],
  ['prototyping', 'line'],
  ['design systems', 'ember'],
  ['storyboarding', 'line'],
  ['interface design', 'sand'],
  ['framer', 'ember'],
  ['motion', 'line'],
  ['graphic design', 'sand'],
  ['service design', 'line'],
  ['miro', 'sand'],
  ['photoshop', 'line'],
  ['campaigns', 'ember'],
  ['keyshot', 'line'],
]

const STYLE = {
  sand: 'bg-sand text-char',
  ember: 'bg-ember text-white',
  line: 'border border-sand/60 text-sand',
}

// closest points between segments p1–q1 and p2–q2 (returns the parameters along each)
function closest(p1x, p1y, q1x, q1y, p2x, p2y, q2x, q2y) {
  const d1x = q1x - p1x
  const d1y = q1y - p1y
  const d2x = q2x - p2x
  const d2y = q2y - p2y
  const rx = p1x - p2x
  const ry = p1y - p2y
  const a = d1x * d1x + d1y * d1y
  const e = d2x * d2x + d2y * d2y
  const f = d2x * rx + d2y * ry
  let s = 0
  let t = 0
  const c = d1x * rx + d1y * ry
  const b = d1x * d2x + d1y * d2y
  const den = a * e - b * b
  s = den > 1e-6 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0
  t = e > 1e-6 ? (b * s + f) / e : 0
  if (t < 0) {
    t = 0
    s = a > 1e-6 ? Math.min(1, Math.max(0, -c / a)) : 0
  } else if (t > 1) {
    t = 1
    s = a > 1e-6 ? Math.min(1, Math.max(0, (b - c) / a)) : 0
  }
  return [s, t]
}

export default function PillPit({ className, floorGap = 0, count }) {
  const box = useRef(null)
  const els = useRef([])
  const reduce = useReducedMotion()
  const list = count ? SKILLS.slice(0, count) : SKILLS

  useEffect(() => {
    const root = box.current
    if (!root) return
    let w = root.clientWidth
    let h = root.clientHeight
    let raf = 0
    let running = false
    let started = false
    const bodies = els.current.slice(0, list.length).map((el, i) => {
      const pw = el.offsetWidth
      const ph = el.offsetHeight
      const r = ph / 2
      const L = Math.max(1, pw - ph)
      const x = r + L / 2 + Math.random() * Math.max(1, w - L - 2 * r)
      const y = -60 - i * 46
      const ang = (Math.random() - 0.5) * 0.9
      const ax = x - (Math.cos(ang) * L) / 2
      const ay = y - (Math.sin(ang) * L) / 2
      const bx = x + (Math.cos(ang) * L) / 2
      const by = y + (Math.sin(ang) * L) / 2
      return { el, pw, ph, r, L, a: { x: ax, y: ay, px: ax, py: ay }, b: { x: bx, y: by, px: bx, py: by } }
    })
    const grab = { body: null, which: null, ox: 0, oy: 0, x: 0, y: 0 }

    const floor = () => h - floorGap
    const bound = (p, r) => {
      const fl = floor()
      if (p.y > fl - r) {
        p.y = fl - r
        // friction on the floor
        p.px = p.x - (p.x - p.px) * 0.7
      }
      if (p.x < r) p.x = r
      if (p.x > w - r) p.x = w - r
    }

    const sim = () => {
      const G = 0.55
      for (const B of bodies) {
        for (const p of [B.a, B.b]) {
          const vx = (p.x - p.px) * 0.992
          const vy = (p.y - p.py) * 0.992
          p.px = p.x
          p.py = p.y
          p.x += vx
          p.y += vy + G
        }
      }
      if (grab.body) {
        const p = grab.body[grab.which]
        p.x = grab.x - grab.ox
        p.y = grab.y - grab.oy
      }
      for (let it = 0; it < 4; it++) {
        // keep each pill its own length
        for (const B of bodies) {
          const dx = B.b.x - B.a.x
          const dy = B.b.y - B.a.y
          const d = Math.hypot(dx, dy) || 1
          const k = (d - B.L) / d / 2
          B.a.x += dx * k
          B.a.y += dy * k
          B.b.x -= dx * k
          B.b.y -= dy * k
        }
        // pills push each other apart
        for (let i = 0; i < bodies.length; i++) {
          const A = bodies[i]
          for (let j = i + 1; j < bodies.length; j++) {
            const C = bodies[j]
            const [s, t] = closest(A.a.x, A.a.y, A.b.x, A.b.y, C.a.x, C.a.y, C.b.x, C.b.y)
            const x1 = A.a.x + (A.b.x - A.a.x) * s
            const y1 = A.a.y + (A.b.y - A.a.y) * s
            const x2 = C.a.x + (C.b.x - C.a.x) * t
            const y2 = C.a.y + (C.b.y - C.a.y) * t
            const dx = x2 - x1
            const dy = y2 - y1
            const d = Math.hypot(dx, dy)
            const min = A.r + C.r
            if (d < min && d > 1e-4) {
              const push = ((min - d) / d) * 0.5
              const nx = dx * push
              const ny = dy * push
              A.a.x -= nx * (1 - s)
              A.a.y -= ny * (1 - s)
              A.b.x -= nx * s
              A.b.y -= ny * s
              C.a.x += nx * (1 - t)
              C.a.y += ny * (1 - t)
              C.b.x += nx * t
              C.b.y += ny * t
            }
          }
        }
        for (const B of bodies) {
          bound(B.a, B.r)
          bound(B.b, B.r)
        }
      }
    }

    const paint = () => {
      for (const B of bodies) {
        const cx = (B.a.x + B.b.x) / 2
        const cy = (B.a.y + B.b.y) / 2
        const ang = Math.atan2(B.b.y - B.a.y, B.b.x - B.a.x)
        B.el.style.transform = `translate(${cx - B.pw / 2}px, ${cy - B.ph / 2}px) rotate(${ang}rad)`
      }
    }

    // reduced motion: lay the pills out neatly on the floor, no physics
    if (reduce) {
      let x = 0
      let row = 0
      for (const B of bodies) {
        if (x + B.pw > w) {
          x = 0
          row += 1
        }
        B.el.style.transform = `translate(${x}px, ${floor() - B.ph - row * (B.ph + 8)}px)`
        x += B.pw + 8
      }
      return
    }

    const loop = () => {
      sim()
      paint()
      raf = requestAnimationFrame(loop)
    }
    paint()

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true
          started = true
          raf = requestAnimationFrame(loop)
        } else if (!e.isIntersecting && running) {
          running = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.35 },
    )
    io.observe(root)
    const ro = new ResizeObserver(() => {
      w = root.clientWidth
      h = root.clientHeight
    })
    ro.observe(root)

    const local = (e) => {
      const r = root.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top]
    }
    const down = (e) => {
      const i = els.current.indexOf(e.target.closest('[data-pill]'))
      if (i < 0 || !started) return
      const B = bodies[i]
      const [x, y] = local(e)
      const which = Math.hypot(x - B.a.x, y - B.a.y) < Math.hypot(x - B.b.x, y - B.b.y) ? 'a' : 'b'
      Object.assign(grab, { body: B, which, ox: x - B[which].x, oy: y - B[which].y, x, y })
      e.target.setPointerCapture?.(e.pointerId)
      e.preventDefault()
    }
    const move = (e) => {
      if (!grab.body) return
      const [x, y] = local(e)
      grab.x = x
      grab.y = y
    }
    const up = () => (grab.body = null)
    root.addEventListener('pointerdown', down)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerup', up)
    root.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      root.removeEventListener('pointerdown', down)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerup', up)
      root.removeEventListener('pointercancel', up)
    }
  }, [reduce, floorGap, list.length])

  return (
    <div ref={box} className={clsx('pointer-events-none', className)} aria-label="skills" role="list">
      {list.map(([label, tone], i) => (
        <span
          key={label}
          role="listitem"
          data-pill
          ref={(el) => (els.current[i] = el)}
          className={clsx(
            'pointer-events-auto absolute left-0 top-0 cursor-grab touch-none select-none whitespace-nowrap rounded-full px-5 py-2.5 font-display text-[clamp(1rem,1.9vw,1.6rem)] font-medium tracking-[-0.03em] will-change-transform active:cursor-grabbing md:px-7 md:py-3.5',
            STYLE[tone],
          )}
          style={{ transform: 'translate(-9999px, -9999px)' }}>
          {label}
        </span>
      ))}
    </div>
  )
}
