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
    raf = requestAnimationFrame(draw)
    // reduced motion still shows the clock ticking
    const tick = reduce ? setInterval(() => draw(performance.now()), 1000) : 0
    return () => {
      cancelAnimationFrame(raf)
      clearInterval(tick)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [reduce])
  return <canvas ref={ref} aria-hidden className={className} />
}

export function Hero() {
  const title = C.hero.title.replaceAll('*', '')
  const words = title.split(' ')
  return (
    <section id="top" className="on-paper relative min-h-[100svh] overflow-hidden bg-sand text-char">
      <DotIndia className="absolute inset-0 size-full" />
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
          className="pointer-events-auto mt-8 grid gap-7 border-t border-char/25 pt-6 md:mt-10 md:grid-cols-[minmax(0,26rem)_1fr] md:items-end md:gap-10"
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
        <div className="mt-12 grid grid-cols-2 border-t border-char/20 sm:grid-cols-3 lg:grid-cols-6">
          {C.clients.logos.map((logo, i) => (
            <FadeUp key={logo.name} delay={i * 0.06} className="group flex h-36 flex-col justify-between border-b border-char/15 px-4 py-4 md:h-40 lg:border-r lg:last:border-r-0">
              <span className="font-mono text-[11.5px] text-char/40">{String(i + 1).padStart(2, '0')}</span>
              <span className="grid flex-1 place-items-center opacity-70 brightness-0 transition duration-500 group-hover:opacity-100 group-hover:brightness-100">
                <Logo logo={logo} />
              </span>
              <span className="font-mono text-[12px] text-char/55">{logo.name.toLowerCase()}</span>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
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

const TAB = 46 // how much of each earlier folder stays visible as the next one stacks on top

/** One project as a folder in a stack: its tab stays in view while the next project slides over it. */
function ProjectPanel({ project, index, total, projects }) {
  const study = caseStudies[project.slug]
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const lift = useTransform(scrollYProgress, [0, 1], [60, 0])
  const tilt = useTransform(scrollYProgress, [0, 1], [4, 0])
  const bg = deep(project.tint)
  const year = study?.meta.find((m) => m.label === 'year')?.value.split(' ')[0]
  const top = index * TAB
  return (
    <div ref={ref} className="sticky" style={{ top, height: `calc(100svh - ${top}px)`, zIndex: index + 1 }}>
      <article
        className="relative flex h-[calc(100svh-var(--t))] flex-col overflow-hidden rounded-t-[22px] text-white shadow-[0_-24px_60px_-30px_rgba(0,0,0,0.55)] md:rounded-t-[28px]"
        style={{ background: bg, '--t': `${top}px` }}
      >
        {/* the folder's tab row: every project's name, this one lit */}
        <div className="flex h-[46px] shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 font-mono text-[12.5px] md:px-10">
          <span className="flex items-center gap-3 text-white/90">
            <span className="size-2 rounded-full" style={{ background: project.tint }} />
            ({String(index + 1).padStart(2, '0')}) {project.title}
          </span>
          <span className="hidden gap-5 text-white/35 md:flex">
            {projects.map((p, i) => (
              <span key={p.slug} className={i === index ? 'text-white/90' : ''}>
                {String(i + 1).padStart(2, '0')}
              </span>
            ))}
          </span>
          <span className="text-white/45">{year}</span>
        </div>

        <div className="mx-auto grid min-h-0 w-full max-w-[1400px] flex-1 gap-6 px-5 py-6 md:grid-cols-[minmax(0,25rem)_1fr] md:items-center md:gap-12 md:px-10 md:py-8">
          <div className="order-2 flex flex-col md:order-1">
            <p className="font-mono text-[12.5px] text-white/50">
              case study {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <h3 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium leading-[0.92] tracking-[-0.05em] text-white">{project.title}</h3>
            <p className="mt-4 font-mono text-[12.5px] text-white/60">{project.tags.join(' · ')}</p>
            <p className="mt-4 hidden font-mono text-[13px] leading-[1.7] text-white/75 md:block">{project.description}</p>
            {/* the project's colour, set out like a swatch chip */}
            <div className="mt-6 hidden w-fit items-stretch overflow-hidden rounded-md border border-white/15 md:flex">
              <span className="w-12" style={{ background: project.tint }} />
              <span className="bg-black/20 px-3 py-2 font-mono text-[11.5px] leading-tight text-white/70">
                project colour
                <br />
                <span className="text-white">{project.tint}</span>
              </span>
            </div>
            <a href={`#/work/${project.slug}`} className={clsx(pillLine(true), 'mt-6 w-fit md:mt-8')}>
              <RollText text="read case study" /> <ArrowRight className="size-3.5" />
            </a>
          </div>
          <motion.a
            href={`#/work/${project.slug}`}
            data-cursor="view"
            data-cursor-label="view"
            aria-label={`${project.title} — read the case study`}
            className="relative order-1 block min-h-0 overflow-hidden rounded-xl ring-1 ring-white/10 md:order-2"
            style={{ y: lift, rotate: tilt, background: deep(project.tint, 0.11) }}
          >
            <DeviceStage project={project} theme={study?.theme} className="aspect-[4/3.4] max-h-[38svh] w-full md:aspect-[16/10.5] md:max-h-[64svh]" />
          </motion.a>
        </div>
      </article>
    </div>
  )
}

export function CaseStudies() {
  const group = C.work.caseStudies
  return (
    <section id="work" className="scroll-mt-0 bg-sand">
      <div className="on-paper px-5 pb-14 pt-4 text-char md:px-10 md:pb-16">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 border-t border-char/20 pt-8 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-medium leading-[0.9] tracking-[-0.055em] text-char">selected work</h2>
          <p className="max-w-sm font-mono text-[13px] leading-[1.7] text-char/65">
            {group.sub} <span className="text-char/40">scroll — they stack like folders.</span>
          </p>
        </div>
      </div>
      <div className="relative">
        {group.projects.map((p, i) => (
          <ProjectPanel key={p.slug} project={p} index={i} total={group.projects.length} projects={group.projects} />
        ))}
        {/* room for the last folder to settle before the stack scrolls away */}
        <div aria-hidden className="h-[30svh]" />
      </div>
    </section>
  )
}

/* ============================== client work ============================== */

export function ClientWork() {
  const group = C.work.realWork
  const [hover, setHover] = useState(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 260, damping: 30 })
  const sy = useSpring(my, { stiffness: 260, damping: 30 })
  const box = useRef(null)
  const move = (e) => {
    const b = box.current.getBoundingClientRect()
    mx.set(e.clientX - b.left)
    my.set(e.clientY - b.top)
  }
  return (
    <section id={group.id} className="on-paper scroll-mt-20 bg-sand px-5 py-24 text-char md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.045em] text-char">{group.heading}</h2>
          <p className="max-w-sm font-mono text-[13px] leading-[1.7] text-char/65">{group.sub}</p>
        </div>
        <div ref={box} className="relative mt-12 border-t border-char/40" onPointerMove={move} onPointerLeave={() => setHover(null)}>
          {group.projects.map((p, i) => (
            <a
              key={p.slug}
              href={showcases[p.slug] ? `#/work/${p.slug}` : p.href}
              onPointerEnter={() => setHover(i)}
              className="group relative flex items-center justify-between gap-6 border-b border-char/15 py-6 md:py-8"
            >
              <span className="flex items-baseline gap-5">
                <span className="font-mono text-[12px] text-char/40">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-[clamp(1.7rem,3.2vw,2.8rem)] font-medium leading-none tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-2">
                  {p.title}
                </span>
              </span>
              <span className="flex items-center gap-4 font-mono text-[12.5px] text-char/55">
                <span className="hidden sm:inline">{p.tags.join(' · ')}</span>
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </a>
          ))}
          {/* the project follows the pointer */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[340px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl shadow-2xl md:block"
            style={{ x: sx, y: sy }}
            animate={{ opacity: hover == null ? 0 : 1, scale: hover == null ? 0.85 : 1 }}
            transition={{ duration: 0.3 }}
          >
            {group.projects.map((p, i) => (
              <img
                key={p.slug}
                src={img(`thumbs/${p.images[0]}`)}
                onError={(e) => (e.currentTarget.src = img(p.images[0]))}
                alt=""
                className={clsx('w-full', i === (hover ?? 0) ? 'block' : 'hidden')}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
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

function CountTo({ to, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} className={className}>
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
      {/* a faint ribbon of light across the band, the one curve in an otherwise square page */}
      <svg aria-hidden viewBox="0 0 1440 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[34%] h-[38%] w-full opacity-[0.13]">
        <path d="M0 250 C 240 120, 480 360, 760 220 S 1200 80, 1440 180" fill="none" stroke="white" strokeWidth="38" strokeLinecap="round" />
      </svg>
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/25 pb-5 font-mono text-[12.5px] text-white/70">
          <span className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-white" />
            </span>
            now playing · experience
          </span>
          <span>udaipur — coca-cola all hands — 2026</span>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-16">
          <div>
            <p className="font-mono text-[12.5px] text-white/60">{E.lead}</p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-medium leading-[0.95] tracking-[-0.05em] text-white">{E.role}</h2>
            <p className="mt-6 max-w-xl font-mono text-[13.5px] leading-[1.75] text-white/80">{E.body}</p>
          </div>
          {/* the one number that sums it up */}
          <div className="md:text-right">
            <CountTo to={E.designed} className="block font-display text-[clamp(7rem,17vw,15rem)] font-medium leading-[0.78] tracking-[-0.07em] text-white tabular-nums" />
            <p className="mt-4 font-mono text-[12.5px] text-white/70 md:ml-auto md:max-w-[26ch]">graphics designed — options, iterations &amp; finals</p>
          </div>
        </div>

        {/* the campaign as it ran: three phases on a line */}
        <ol className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/20 bg-white/20 md:mt-20 md:grid-cols-3">
          {E.phases.map((p, i) => (
            <li key={p.id} className="relative p-5 md:p-7" style={{ background: COKE }}>
              <div className="flex items-center justify-between font-mono text-[12px] text-white/60">
                <span>phase {String(i + 1).padStart(2, '0')}</span>
                <span>{String(p.items.length).padStart(2, '0')} pieces</span>
              </div>
              <h3 className="mt-4 font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-none tracking-[-0.04em] text-white">{p.label}</h3>
              <p className="mt-3 font-mono text-[12.5px] leading-[1.7] text-white/70">{p.note}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 md:mt-20">
          <div className="flex items-center gap-5">
            <span className="rounded-lg bg-[#1a0606] px-5 py-4 ring-1 ring-white/10">
              <img src={img('coca-cola-gameplan.svg')} alt="Coca-Cola India & Southwest Asia — Gameplan: ignite, adapt, celebrate" width={412} height={219} loading="lazy" className="h-auto w-[130px] md:w-[150px]" />
            </span>
            <p className="max-w-[24ch] font-mono text-[12.5px] leading-[1.7] text-white/70">the gameplan campaign, as employees saw it — {flat.length} finals below.</p>
          </div>
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {E.stats
              .filter((st) => !st.label.startsWith('finals'))
              .map((st) => (
                <div key={st.label}>
                  <dd className="font-display text-[2.2rem] font-medium leading-none tracking-[-0.04em] text-white">{st.value}</dd>
                  <dt className="mt-1.5 max-w-[18ch] font-mono text-[11.5px] leading-snug text-white/60">{st.label}</dt>
                </div>
              ))}
          </dl>
        </div>

        <div className="mt-12">
          <PosterWall items={items} onOpen={setOpen} />
        </div>
        <p className="mt-6 font-mono text-[12px] text-white/55">tap any poster to see it full size.</p>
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
            <span key={line} className="block overflow-hidden pb-[0.06em]">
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
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={C.links.getInTouch} target="_blank" rel="noreferrer" className="group inline-flex h-11 items-center gap-2 rounded-full bg-sand px-5 font-mono text-[13px] text-char transition-colors hover:bg-ember hover:text-white">
              <RollText text="get in touch" /> <ArrowRight className="size-3.5" />
            </a>
            <a href={C.links.linkedin} target="_blank" rel="noreferrer" className="group inline-flex h-11 items-center gap-2 rounded-full border border-sand/30 px-5 font-mono text-[13px] text-sand transition-colors hover:border-sand">
              <RollText text="linkedin" /> <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
