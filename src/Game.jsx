import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * "anchor point": a one-tap game in the site's own language.
 * You're a pen-tool anchor with its two handles; tap to lift it through the gaps between frames.
 * Original art and rules of thumb: paper, frames, an ember node. Best score stays on this device.
 */

const INK = '#ece9e2'
/** a tiny haptic tick, only once the visitor has touched the page */
const buzz = (p) => navigator.userActivation?.hasBeenActive && navigator.vibrate?.(p)
const PAPER = '#111111'
const EMBER = '#e03c24'
const BEST_KEY = 'md-anchor-best'

export default function AnchorGame() {
  const wrap = useRef(null)
  const cv = useRef(null)
  const api = useRef({ press: () => {} })
  const reduce = useReducedMotion()
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY)) || 0
    } catch {
      return 0
    }
  })
  const [score, setScore] = useState(0)
  const [state, setState] = useState('ready') // ready | play | over

  useEffect(() => {
    const canvas = cv.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let last = performance.now()
    const g = {
      state: 'ready',
      y: 0,
      v: 0,
      frames: [],
      dist: 0,
      score: 0,
      best: 0,
      trail: [],
      flash: 0,
      shake: 0,
      frameNo: 0,
    }
    try {
      g.best = Number(localStorage.getItem(BEST_KEY)) || 0
    } catch {
      /* private mode */
    }

    const unit = () => h / 460 // everything scales with the play area's height
    const X = () => Math.min(w * 0.28, 140)
    const gap = () => Math.max(120, h * 0.3 - Math.min(g.score, 20) * 1.6)
    const spacing = () => Math.max(190, Math.min(260, w * 0.55))
    const speed = () => (2.5 + Math.min(g.score, 25) * 0.045) * unit() * 60

    const reset = () => {
      g.y = h * 0.45
      g.v = 0
      g.frames = []
      g.dist = 0
      g.score = 0
      g.trail = []
      g.frameNo = 0
      setScore(0)
    }
    const addFrame = (x) => {
      const margin = h * 0.12
      const gp = gap()
      const top = margin + Math.random() * (h - margin * 2 - gp)
      g.frameNo += 1
      g.frames.push({ x, top, gap: gp, n: g.frameNo, passed: false })
    }
    const flap = () => {
      g.v = -7.6 * unit() * 60
    }
    const press = () => {
      if (g.state === 'ready') {
        reset()
        g.state = 'play'
        setState('play')
        for (let i = 0; i < 4; i++) addFrame(w + 60 + i * spacing())
        flap()
      } else if (g.state === 'play') flap()
      else if (g.state === 'over' && performance.now() - g.flash > 450) {
        g.state = 'ready'
        setState('ready')
        reset()
      }
    }
    api.current.press = press

    const end = () => {
      g.state = 'over'
      g.flash = performance.now()
      g.shake = 10
      setState('over')
      buzz(30)
      if (g.score > g.best) {
        g.best = g.score
        setBest(g.score)
        try {
          localStorage.setItem(BEST_KEY, String(g.score))
        } catch {
          /* private mode */
        }
      }
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      if (g.state !== 'play') reset()
    }

    const roundRect = (x, y, ww, hh, r) => {
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.arcTo(x + ww, y, x + ww, y + hh, r)
      ctx.arcTo(x + ww, y + hh, x, y + hh, r)
      ctx.arcTo(x, y + hh, x, y, r)
      ctx.arcTo(x, y, x + ww, y, r)
      ctx.closePath()
    }

    const drawFrame = (f, fw) => {
      const r = 10 * unit()
      // top frame hangs from the ceiling, bottom frame stands on the floor
      const parts = [
        [f.x, -r, fw, f.top + r],
        [f.x, f.top + f.gap, fw, h - f.top - f.gap + r],
      ]
      for (const [x, y, ww, hh] of parts) {
        ctx.fillStyle = '#fbfaf7'
        roundRect(x, y, ww, hh, r)
        ctx.fill()
        ctx.strokeStyle = 'rgba(236,233,226,0.22)'
        ctx.lineWidth = 1
        ctx.stroke()
        // a few wireframe lines inside, so each frame reads as a screen
        ctx.fillStyle = 'rgba(236,233,226,0.08)'
        const inner = x + 10 * unit()
        const iw = ww - 20 * unit()
        for (let ly = y + 18 * unit(); ly < y + hh - 14 * unit(); ly += 18 * unit()) {
          if (ly < 0 || ly > h) continue
          ctx.fillRect(inner, ly, iw * (0.45 + ((ly * 7) % 50) / 100), 5 * unit())
        }
      }
      // the frame's name tag, figma-style, just above the gap's lower frame
      ctx.font = `500 ${Math.round(10.5 * unit())}px "Geist Mono", ui-monospace, monospace`
      ctx.fillStyle = 'rgba(236,233,226,0.45)'
      ctx.textAlign = 'left'
      ctx.fillText(`frame ${String(f.n).padStart(2, '0')}`, f.x + 2, f.top + f.gap - 6 * unit())
    }

    const drawAnchor = (x, y, tilt) => {
      const u = unit()
      const hl = 22 * u
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(tilt)
      ctx.strokeStyle = INK
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(-hl, 0)
      ctx.lineTo(hl, 0)
      ctx.stroke()
      for (const sx of [-hl, hl]) {
        ctx.fillStyle = PAPER
        ctx.beginPath()
        ctx.arc(sx, 0, 3.6 * u, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }
      const s = 11 * u
      ctx.fillStyle = EMBER
      ctx.fillRect(-s / 2, -s / 2, s, s)
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1.5
      ctx.strokeRect(-s / 2, -s / 2, s, s)
      ctx.restore()
    }

    const step = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      const u = unit()
      const fw = 64 * u
      const R = 9 * u
      if (g.state === 'play') {
        g.v += 26 * u * 60 * dt
        g.y += g.v * dt
        const sp = speed() * dt
        for (const f of g.frames) f.x -= sp
        if (g.frames.length && g.frames[0].x < -fw - 20) g.frames.shift()
        const lastF = g.frames[g.frames.length - 1]
        if (lastF && lastF.x < w + 40) addFrame(lastF.x + spacing())
        const x = X()
        for (const f of g.frames) {
          if (!f.passed && f.x + fw < x - R) {
            f.passed = true
            g.score += 1
            setScore(g.score)
            buzz(5)
          }
          if (x + R > f.x && x - R < f.x + fw && (g.y - R < f.top || g.y + R > f.top + f.gap)) end()
        }
        if (g.y + R > h || g.y - R < 0) end()
        g.trail.push([x, g.y])
        if (g.trail.length > 22) g.trail.shift()
        for (const p of g.trail) p[0] -= sp
      } else if (g.state === 'ready') {
        g.y = h * 0.45 + Math.sin(now / 380) * 10 * u
      } else if (g.state === 'over' && g.y + R < h) {
        g.v += 26 * u * 60 * dt
        g.y = Math.min(h - R, g.y + g.v * dt)
      }

      // paint
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const shx = g.shake > 0.2 ? (Math.random() - 0.5) * g.shake : 0
      g.shake *= 0.86
      ctx.translate(shx, 0)
      ctx.fillStyle = PAPER
      ctx.fillRect(-20, 0, w + 40, h)
      // the canvas grid, drifting with play
      ctx.fillStyle = 'rgba(236,233,226,0.13)'
      const cell = 24 * u
      const off = (g.state === 'play' ? (now / 1000) * speed() * 0.35 : 0) % cell
      for (let gx = -off; gx < w; gx += cell) for (let gy = cell / 2; gy < h; gy += cell) ctx.fillRect(gx, gy, 1.2, 1.2)

      for (const f of g.frames) drawFrame(f, fw)

      // the path it drew: a pen stroke left behind
      if (g.trail.length > 2) {
        ctx.strokeStyle = 'rgba(224,60,36,0.45)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(g.trail[0][0], g.trail[0][1])
        for (let i = 1; i < g.trail.length - 1; i++) {
          const [x1, y1] = g.trail[i]
          const [x2, y2] = g.trail[i + 1]
          ctx.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + y2) / 2)
        }
        ctx.stroke()
      }
      const tilt = reduce ? 0 : Math.max(-0.6, Math.min(1.1, g.v / (u * 60 * 14)))
      drawAnchor(X(), g.y, g.state === 'ready' ? Math.sin(now / 500) * 0.15 : tilt)

      // score, set big and faint behind the play
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (g.state !== 'ready') {
        ctx.font = `500 ${Math.round(88 * u)}px Satoshi, system-ui, sans-serif`
        ctx.textAlign = 'right'
        ctx.fillStyle = 'rgba(236,233,226,0.9)'
        ctx.fillText(String(g.score).padStart(2, '0'), w - 18 * u, 86 * u)
      }
      if (g.state === 'over') {
        ctx.fillStyle = 'rgba(236,233,226,0.55)'
        ctx.fillRect(0, 0, w, h)
        ctx.textAlign = 'center'
        ctx.fillStyle = PAPER
        ctx.font = `500 ${Math.round(40 * u)}px Satoshi, system-ui, sans-serif`
        ctx.fillText(g.score >= g.best && g.score > 0 ? 'new best!' : 'off the grid', w / 2, h * 0.42)
        ctx.font = `500 ${Math.round(13 * u)}px "Geist Mono", ui-monospace, monospace`
        ctx.fillStyle = 'rgba(238,236,230,0.75)'
        ctx.fillText(`${g.score} frames · best ${g.best}`, w / 2, h * 0.42 + 30 * u)
        ctx.fillText('tap to try again', w / 2, h * 0.42 + 54 * u)
      }
      if (visible) raf = requestAnimationFrame(step)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    // stop drawing off screen; a game in play pauses by simply waiting for the player to scroll back
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) {
        last = performance.now()
        raf = requestAnimationFrame(step)
      }
    })
    io.observe(canvas)
    raf = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [reduce])

  const onKey = (e) => {
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'Enter') {
      e.preventDefault()
      api.current.press()
    }
  }

  return (
    <div ref={wrap}>
      <div
        role="button"
        tabIndex={0}
        aria-label={`anchor point game. ${state === 'play' ? `score ${score}` : 'press space or tap to play'}. best ${best}`}
        onPointerDown={(e) => {
          e.preventDefault()
          e.currentTarget.focus({ preventScroll: true })
          api.current.press()
        }}
        onKeyDown={onKey}
        className="relative cursor-pointer touch-manipulation select-none overflow-hidden rounded-[22px] outline-none ring-1 ring-char/15 focus-visible:ring-2 focus-visible:ring-ember md:rounded-[28px]">
        <canvas ref={cv} className="block h-[440px] w-full md:h-[480px]" />
        {state === 'ready' && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <p className="rounded-full bg-char px-5 py-2.5 font-mono text-[13px] text-sand">tap to fly</p>
            <p className="font-mono text-[12px] text-char/55">or press space · best {best}</p>
          </div>
        )}
      </div>
    </div>
  )
}
