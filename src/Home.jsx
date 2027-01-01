/* The home page: warm paper, big grotesk type and monospace text, with each case study
   given a full screen in its own deep colour. */
import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, PenTool, Rocket, SearchCheck, Sparkles } from 'lucide-react'

const SERVICE_ICONS = { strategy: Rocket, interface: PenTool, branding: Sparkles, research: SearchCheck }
import clsx from 'clsx'
import * as C from './content.js'
import { EASE_OUT, FadeUp, RollText, img, scrollToTarget } from './motion.jsx'
import { caseStudies } from './caseStudies.js'
import { showcases } from './showcases.js'
import { DeviceStage, Logo } from './App.jsx'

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
function deep(hex, l = 0.17) {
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

/* ============================== hero ============================== */

/** A field of dots rolling like a swell, seen in perspective. A few dots are ember. */
function DotWave({ className }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    const COLS = 120
    const ROWS = 44
    const pts = []
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) pts.push({ u: c / (COLS - 1), v: r / (ROWS - 1), red: Math.random() < 0.03 })
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let on = true
    const mouse = { x: 0.5, y: 0.5, k: 0 }
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
    }
    const draw = (now) => {
      const t = now / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      mouse.k += ((mouse.on ? 1 : 0) - mouse.k) * 0.05
      for (const p of pts) {
        const x = p.u * 2 - 1
        const z = p.v
        let y = Math.sin(x * 2.6 + t * 0.55) * 0.16 + Math.cos(z * 4.6 - t * 0.7) * 0.11 + Math.sin((x - z) * 3.4 + t * 0.35) * 0.07
        const depth = 0.42 + z * 1.15
        let sx = w / 2 + x * w * 0.6 * depth
        let sy = h * 0.04 + z * h * 0.56 + y * h * 0.36 * depth
        if (mouse.k > 0.01) {
          const dx = sx / w - mouse.x
          const dy = sy / h - mouse.y
          const d = Math.exp(-(dx * dx * 9 + dy * dy * 14))
          sy -= d * 26 * mouse.k
        }
        if (sx < -4 || sx > w + 4) continue
        const a = 0.18 + z * 0.72
        const s = 0.9 + z * 1.7
        ctx.fillStyle = p.red ? `rgba(224,70,42,${Math.min(1, a + 0.2)})` : `rgba(20,20,20,${a})`
        ctx.fillRect(sx - s / 2, sy - s / 2, p.red ? s * 1.6 : s, p.red ? s * 1.6 : s)
      }
      if (on && !reduce) raf = requestAnimationFrame(draw)
    }
    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(0)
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
      mouse.x = (e.clientX - b.left) / b.width
      mouse.y = (e.clientY - b.top) / b.height
      mouse.on = mouse.y > -0.1 && mouse.y < 1.1
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [reduce])
  return <canvas ref={ref} aria-hidden className={className} />
}

function LiveStamp() {
  const [now, setNow] = useState(null)
  useEffect(() => {
    const d = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Kolkata' })
    const tm = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' })
    const tick = () => {
      const n = new Date()
      setNow(`${d.format(n).replaceAll('/', '.')} · ${tm.format(n)}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">new delhi · {now ?? '—'}</span>
}

export function Hero() {
  const title = C.hero.title.replaceAll('*', '')
  const words = title.split(' ')
  return (
    <section id="top" className="on-paper relative min-h-[100svh] overflow-hidden bg-sand text-char">
      <DotWave className="absolute inset-x-0 top-0 h-[38%] w-full md:h-[74%]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[26%] h-[13%] bg-gradient-to-b from-transparent to-sand md:top-[58%] md:h-[18%]"
      />
      <p className="absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-180 font-mono text-[12px] text-char/45 [writing-mode:vertical-rl] md:block md:right-8">
        <LiveStamp />
      </p>
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-10 pt-32 md:px-10 md:pb-14">
        <motion.p className={label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          mehul dehury, product &amp; communication designer:
        </motion.p>
        <h1 className="mt-4 max-w-[19ch] font-display text-[clamp(2.6rem,6vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.05em] text-char">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%' }}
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
          className="mt-8 grid gap-7 border-t border-char/25 pt-6 md:mt-10 md:grid-cols-[minmax(0,26rem)_1fr] md:items-end md:gap-10"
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
    <div ref={ref} className="relative h-[190vh]" style={{ background: bg }}>
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <p className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pt-24 font-mono text-[12.5px] text-white/55 md:px-10 md:pt-28">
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
          className="group relative z-10 mx-auto mt-6 block w-[min(90vw,calc((100svh-340px)*0.8))] overflow-hidden sm:w-[min(880px,90vw,calc((100svh-330px)*1.6))] rounded-2xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
          style={{ scale, rotate, background: deep(project.tint, 0.11) }}
        >
          <DeviceStage project={project} theme={study?.theme} className="aspect-[4/5] sm:aspect-[16/10]" />
        </motion.a>
        <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[1400px] flex-col gap-5 px-5 pb-8 md:flex-row md:items-end md:justify-between md:px-10 md:pb-10">
          <div className="max-w-2xl">
            <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.04em] text-white">{project.title}</h3>
            <p className="mt-3 font-mono text-[12.5px] text-white/60">
              {project.tags.join(' · ')}
              {year && ` · ${year}`}
            </p>
            <p className="mt-2 hidden font-mono text-[12.5px] leading-relaxed text-white/75 md:block">{project.description}</p>
          </div>
          <a href={`#/work/${project.slug}`} className={clsx(pillLine(true), 'w-fit shrink-0')}>
            <RollText text="read case study" /> <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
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

const DECK_TILT = [-2, 1.5, -1, 2]

export function Services() {
  const items = C.services.items
  return (
    <section id="services" className="on-paper scroll-mt-20 bg-sand px-5 pb-28 pt-8 text-char md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1400px] border-t border-char/20 pt-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <h2 className="font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.055em] text-char">what i do</h2>
          <InkWords text={`${C.services.sub} four services, one aim: people understand the product and want to use it.`} className="max-w-md font-display text-[clamp(1.2rem,1.7vw,1.5rem)] leading-snug tracking-[-0.02em]" />
        </div>
        <div className="relative mt-16 md:mt-24">
          {items.map((s, i) => {
            const tone = i === items.length - 1 ? 'ember' : i % 2 ? 'ink' : 'paper'
            const t = {
              paper: { card: 'bg-sand border-char', text: 'text-char', soft: 'text-char/55', body: 'text-char/75 border-char/20', chip: 'bg-char text-sand' },
              ink: { card: 'bg-char border-char', text: 'text-sand', soft: 'text-sand/55', body: 'text-sand/75 border-sand/20', chip: 'bg-sand text-char' },
              ember: { card: 'bg-ember border-ember', text: 'text-white', soft: 'text-white/70', body: 'text-white/85 border-white/30', chip: 'bg-white text-ember' },
            }[tone]
            const Icon = SERVICE_ICONS[s.icon] ?? PenTool
            return (
              <div key={s.title} className="sticky h-[50vh] min-h-[340px]" style={{ top: `calc(14vh + ${i * 22}px)` }}>
                <motion.article
                  className={clsx('relative mx-auto flex h-full max-w-5xl flex-col justify-between border p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.5)] md:p-10', t.card)}
                  style={{ rotate: DECK_TILT[i % DECK_TILT.length] }}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: EASE_OUT }}
                >
                  <div className={clsx('flex items-start justify-between font-mono text-[12.5px]', t.soft)}>
                    <span className="flex items-center gap-3">
                      <span className={clsx('grid size-10 place-items-center rounded-full', t.chip)}>
                        <Icon className="size-4" strokeWidth={1.6} />
                      </span>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      service · {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
                    <h3 className={clsx('font-display text-[clamp(2.4rem,5.6vw,5rem)] font-medium leading-[0.92] tracking-[-0.05em]', t.text)} style={{ color: 'inherit' }}>
                      <span className={t.text}>{s.title}</span>
                    </h3>
                    <p className={clsx('border-t pt-4 font-mono text-[13.5px] leading-[1.7]', t.body)}>{s.line}</p>
                  </div>
                </motion.article>
              </div>
            )
          })}
        </div>
      </div>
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
          {['tell me about', 'your project.'].map((line, i) => (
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
