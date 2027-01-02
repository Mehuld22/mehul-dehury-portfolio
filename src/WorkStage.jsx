import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import clsx from 'clsx'
import * as C from './content.js'
import { caseStudies } from './caseStudies.js'
import { showcases } from './showcases.js'
import { DeviceStage } from './App.jsx'
import { EASE_OUT, scrollToTarget } from './motion.jsx'

/** Every project on the site, in the order the index shows them. */
function useProjects() {
  const cs = C.work.caseStudies.projects.map((p) => {
    const st = caseStudies[p.slug]
    return {
      ...p,
      group: 'case study',
      year: st?.meta.find((m) => m.label === 'year')?.value.split(' ')[0],
      role: st?.meta.find((m) => m.label === 'role')?.value,
      theme: st?.theme,
    }
  })
  const rw = C.work.realWork.projects.map((p) => ({
    ...p,
    group: 'client work',
    year: showcases[p.slug]?.meta?.find?.((m) => m.label === 'year')?.value,
    role: 'product ui',
  }))
  return [...cs, ...rw]
}

/** Drifting dust behind the stage: a few hundred points, the nearer ones larger and softer. */
function Dust() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let w = 0
    let h = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pts = []
    const resize = () => {
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      pts.length = 0
      const n = Math.round((w * h) / 9000)
      for (let i = 0; i < n; i++) {
        const z = Math.random()
        pts.push({ x: Math.random() * w, y: Math.random() * h, z, r: 0.4 + z * z * 2.6, vx: (Math.random() - 0.5) * 0.08, vy: -0.05 - z * 0.18 })
      }
    }
    resize()
    let mx = 0
    let my = 0
    const onMove = (e) => {
      mx = e.clientX / w - 0.5
      my = e.clientY / h - 0.5
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -10) p.y = h + 10
          if (p.x < -10) p.x = w + 10
          if (p.x > w + 10) p.x = -10
        }
        const px = p.x - mx * p.z * 24
        const py = p.y - my * p.z * 24
        ctx.beginPath()
        ctx.fillStyle = `rgba(236,233,226,${0.18 + p.z * 0.5})`
        if (p.z > 0.85) {
          ctx.shadowBlur = 12
          ctx.shadowColor = 'rgba(236,233,226,0.6)'
        } else ctx.shadowBlur = 0
        ctx.arc(px, py, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduce])
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}

/** The four corners that frame the project in focus. */
function Brackets() {
  const c = 'absolute size-5 border-white/70'
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-4 md:-inset-5">
      <span className={clsx(c, 'left-0 top-0 border-l border-t')} />
      <span className={clsx(c, 'right-0 top-0 border-r border-t')} />
      <span className={clsx(c, 'bottom-0 left-0 border-b border-l')} />
      <span className={clsx(c, 'bottom-0 right-0 border-b border-r')} />
    </span>
  )
}

/**
 * The home page: one dark stage with the work in a single column. Scrolling moves the column; the
 * project in the middle is in focus, its name drifts huge behind it, and the index and its story sit
 * in the corners. Click the frame (or its line in the index) to open it.
 */
export function WorkStage() {
  const projects = useProjects()
  const n = projects.length
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [at, setAt] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.max(0, Math.min(n - 1, Math.round(v * (n - 1))))
    if (i !== at) setAt(i)
  })
  const nameX = useTransform(scrollYProgress, [0, 1], ['6%', '-14%'])
  const p = projects[at]
  const go = (i) => {
    const el = ref.current
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    scrollToTarget(top + (span * i) / (n - 1))
  }
  const num = (i) => String(i + 1).padStart(2, '0')

  return (
    <section ref={ref} id="work" aria-label="Selected work" className="relative bg-ink" style={{ height: `${n * 85 + 15}svh` }}>
      <div
        className="sticky top-0 h-[100svh] overflow-hidden [--fw:min(84vw,460px)] [--gap:5.5vh] md:[--fw:min(40vw,600px)] md:[--gap:7vh]"
        style={{ '--fh': 'calc(var(--fw) * 0.625)' }}
      >
        <Dust />
        {/* the project's colour, faintly, behind everything */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[35%] size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full md:top-1/2"
          animate={{ background: `radial-gradient(circle, ${p.tint}22, transparent 60%)` }}
          transition={{ duration: 0.8 }}
        />

        {/* the name, huge, behind the frame */}
        <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-[35%] -translate-y-1/2 md:top-1/2" style={{ x: nameX }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={p.slug}
              className="whitespace-nowrap pl-[4vw] font-display text-[clamp(5rem,17vw,17rem)] font-medium leading-none tracking-[-0.06em]"
              style={{
                color: 'rgba(236,233,226,0.9)',
                textShadow: '-0.035em 0 0 rgba(224,48,36,0.55), 0.035em 0 0 rgba(90,140,255,0.45)',
                filter: 'blur(2px)',
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              {p.title}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* the column of frames */}
        <div className="absolute left-1/2 top-[35%] w-[var(--fw)] -translate-x-1/2 md:top-1/2" style={{ marginTop: 'calc(var(--fh) / -2)' }}>
          {/* the column steps one frame at a time, so the project in focus always sits inside the corners */}
          <ul
            className="flex flex-col gap-[var(--gap)]"
            style={{ transform: `translateY(calc(${-at} * (var(--fh) + var(--gap))))`, transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            {projects.map((q, i) => {
              const on = i === at
              return (
                <li key={q.slug} className="relative h-[var(--fh)]">
                  <motion.a
                    href={`#/work/${q.slug}`}
                    data-cursor="view"
                    data-cursor-label="open"
                    aria-label={`${q.title} — open`}
                    tabIndex={on ? 0 : -1}
                    className="group block size-full overflow-hidden rounded-[6px] ring-1 ring-white/15"
                    animate={{ opacity: on ? 1 : 0.35, scale: on ? 1 : 0.9, filter: on ? 'grayscale(0)' : 'grayscale(1)' }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    style={{ background: q.theme?.ink ?? '#121212' }}
                  >
                    <DeviceStage project={q} theme={q.theme} className="size-full" />
                  </motion.a>
                </li>
              )
            })}
          </ul>
        </div>

        {/* corners and labels around the frame in focus */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[35%] h-[var(--fh)] w-[var(--fw)] -translate-x-1/2 -translate-y-1/2 md:top-1/2"
        >
          <Brackets />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <span className="absolute -top-10 left-0 hidden font-mono text-[11.5px] text-white/60 md:block">{p.tags[0]}</span>
              <span className="absolute -top-10 right-0 hidden font-mono text-[11.5px] text-white/60 md:block">{p.group}</span>
              <span className="absolute -left-4 top-1/2 hidden -translate-x-full -translate-y-1/2 font-mono text-[11.5px] text-white/60 md:block">
                {num(at)} / {num(n - 1)}
              </span>
              <span className="absolute -right-4 top-1/2 hidden -translate-y-1/2 translate-x-full font-mono text-[11.5px] text-white/60 md:block">{p.year}</span>
              <span className="absolute -bottom-10 left-0 hidden font-mono text-[11.5px] text-white/60 md:block">{p.tags[1]}</span>
              <span className="absolute -bottom-10 right-0 hidden font-mono text-[11.5px] text-white/60 md:block">{p.role}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* the index (desktop) */}
        <ol className="absolute bottom-8 left-8 hidden w-[min(30vw,380px)] font-mono text-[12px] md:block">
          {projects.map((q, i) => {
            const on = i === at
            return (
              <li key={q.slug}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  className={clsx(
                    'grid w-full grid-cols-[1.75rem_1fr_auto] items-center gap-2 px-1.5 py-[3px] text-left transition-colors duration-300',
                    on ? 'bg-[#ece9e2] text-black' : 'text-white/55 hover:text-white',
                  )}
                >
                  <span className={on ? 'text-black/50' : 'text-white/30'}>{num(i)}</span>
                  <span className="truncate">{q.title}</span>
                  <span className={clsx('truncate', on ? 'text-black/60' : 'text-white/35')}>{q.tags[0]}</span>
                </button>
              </li>
            )
          })}
        </ol>

        {/* on phones the next frames run under the story, so it sits on a fade */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-ink from-55% to-transparent md:hidden" />
        {/* the story of the project in focus */}
        <div className="absolute inset-x-5 bottom-6 md:inset-x-auto md:bottom-8 md:right-8 md:w-[min(28vw,360px)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            >
              <p className="font-mono text-[11.5px] text-white/50 md:hidden">
                {num(at)} / {num(n - 1)} · {p.tags.join(' · ')}
              </p>
              <h2 className="mt-2 font-display text-[2rem] font-medium leading-none tracking-[-0.045em] text-white md:hidden">{p.title}</h2>
              <p className="mt-3 line-clamp-3 text-[14.5px] leading-[1.55] text-white/80 md:mt-0 md:line-clamp-none md:text-[15px]">{p.description}</p>
              <a
                href={`#/work/${p.slug}`}
                className="group mt-4 inline-flex items-center gap-2 border-b border-white/30 pb-1 font-mono text-[12.5px] text-white transition-colors hover:border-white"
              >
                {p.group === 'case study' ? 'read the case study' : 'see the screens'}
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
