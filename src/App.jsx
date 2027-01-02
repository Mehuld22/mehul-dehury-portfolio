import { BpPhone } from './BetterPlaceArt.jsx'
import { Fragment, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Hand, Pause, PenTool, Play, Rocket, SearchCheck, Sparkles } from 'lucide-react'
import clsx from 'clsx'
import * as C from './content.js'
import {
  Cursor,
  EASE_IN_OUT,
  EASE_OUT,
  Eyebrow,
  FadeUp,
  FlipLetters,
  Preloader,
  ReadyContext,
  RevealWords,
  RollText,
  ScrollProgress,
  setScrollLocked,
  ScrollWords,
  SmoothScroll,
  VelocityMarquee,
  img,
  phoneClip,
  jumpTo,
  scrollToTarget,
  useReady,
} from './motion.jsx'
// the case study and screens pages load as their own files, so the home page starts faster
const loadCaseStudy = () => import('./CaseStudy.jsx')
const loadShowcase = () => import('./Showcase.jsx')
const CaseStudy = lazy(loadCaseStudy)
const Showcase = lazy(loadShowcase)
import { showcases } from './showcases.js'
import { Mark, Motif, patternFor } from './Motifs.jsx'
import { CodeLaptop } from './Screens.jsx'
import { caseStudies } from './caseStudies.js'
import { DELHI_PATH, INDIA, INDIA_PATH, STATES_PATH } from './indiaShape.js'
import PillPit from './PillPit.jsx'
import * as H from './Home.jsx'
import { Burst, EasterEgg, SectionRail } from './Play.jsx'
import { ClientStage, Ecosystem } from './Showpieces.jsx'

// smaller copies of the images the home page shows at card size; the full ones still open in the viewer
const THUMBS = new Set(['binge.png', 'coke/app-download.jpg', 'coke/emcee.jpg', 'coke/face-off-results.jpg', 'coke/kakkar-teaser.jpg', 'coke/know-before.jpg', 'coke/lineup.jpg', 'coke/manganiyar.jpg', 'coke/speakers-day1.jpg', 'coke/speakers-day2.jpg', 'ullu-home.jpg', 'verdis.png', 'wp-home.png', 'wp-product.png', 'wp-welcome.png'])
export const thumb = (src) => img(THUMBS.has(src) ? `thumbs/${src}` : src)

/* ============================== header ============================== */

function Header({ onCase }) {
  const ready = useReady()
  const { scrollY } = useScroll()
  const [menu, setMenu] = useState(false)
  const closeMenu = useCallback(() => setMenu(false), [])
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // clicking the logo at the top of the page makes it do a little flip and throw confetti
  const [pops, setPops] = useState([])

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 240)
    setScrolled(v > 40)
  })

  const go = (href) => (e) => {
    if (onCase) return
    e.preventDefault()
    scrollToTarget(href)
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ y: -120, opacity: 0 }}
      animate={ready ? { y: hidden && !menu ? -120 : 0, opacity: 1 } : { y: -120, opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: ready && !scrolled ? 0.9 : 0 }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 pt-4 md:px-8 md:pt-5">
        <a
          href="#top"
          aria-label="Mehul Dehury — back to top"
          className="grid size-11 place-items-center rounded-full bg-char font-logo text-[17px] leading-none text-sand ring-1 ring-white/10"
          onClick={(e) => {
            if (!onCase && window.scrollY < 80) {
              e.preventDefault()
              const b = e.currentTarget.getBoundingClientRect()
              const id = Date.now()
              setPops((p) => [...p.slice(-2), { id, x: b.left + b.width / 2, y: b.top + b.height / 2 }])
              setTimeout(() => setPops((p) => p.filter((q) => q.id !== id)), 1800)
              return
            }
            go(0)(e)
          }}
        >
          <LogoMark spin={pops.length ? pops[pops.length - 1].id : 0} />
        </a>
        {pops.map((p) => (
          <Burst key={p.id} x={p.x} y={p.y} n={18} />
        ))}
        <div className="flex items-center gap-2">
          <nav aria-label="Sections" className="hidden items-center gap-0.5 rounded-full bg-sand/75 p-1 ring-1 ring-black/5 backdrop-blur-md md:flex">
            {C.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group rounded-full px-3.5 py-1.5 font-mono text-[13px] text-char/75 transition-colors hover:bg-char/5 hover:text-char"
                onClick={go(item.href)}
              >
                <RollText text={item.label} />
              </a>
            ))}
          </nav>
          <a
            href={C.links.getInTouch}
            target="_blank"
            rel="noreferrer"
            className="group relative z-[90] inline-flex h-11 items-center gap-2 rounded-full bg-char px-5 font-mono text-[13px] text-sand ring-1 ring-white/10 transition-colors hover:bg-ember"
          >
            <RollText text="get in touch" /> <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
            className="relative z-[90] grid size-11 place-items-center rounded-full bg-sand text-char ring-1 ring-black/10 active:scale-95 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <motion.span className="absolute left-0 top-0 h-[1.5px] w-4 rounded bg-current" animate={menu ? { y: 5.25, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className="absolute left-0 top-[5.25px] h-[1.5px] w-4 rounded bg-current" animate={{ opacity: menu ? 0 : 1 }} />
              <motion.span className="absolute left-0 top-[10.5px] h-[1.5px] w-4 rounded bg-current" animate={menu ? { y: -5.25, rotate: -45 } : { y: 0, rotate: 0 }} />
            </span>
          </button>
        </div>
      </div>
      <H.MobileMenu open={menu} onClose={closeMenu} onCase={onCase} />
    </motion.header>
  )
}

// The original "MD" wordmark, set in Danfo.
function LogoMark({ spin }) {
  return (
    <motion.span
      key={spin}
      className="inline-block"
      initial={spin ? { rotate: -360, scale: 0.6 } : false}
      animate={{ rotate: 0, scale: 1 }}
      whileHover={{ rotate: -10, scale: 1.12 }}
      transition={{ type: 'spring', stiffness: 260, damping: 14 }}
    >
      MD
    </motion.span>
  )
}

/* ============================== hero ============================== */

const btnSolid = 'group inline-flex h-12 items-center gap-2 rounded-md bg-white px-5 font-mono text-sm text-black transition-colors hover:bg-frost'
const btnLine = 'group inline-flex h-12 items-center gap-2 rounded-md border border-white/20 px-5 font-mono text-sm text-white transition-colors hover:border-white/60'

const linkLine =
  'group inline-flex items-center gap-2 border-b border-white/25 pb-1 font-mono text-[14px] text-white transition-colors hover:border-lamp hover:text-lamp'

/**
 * Where I'm based. India draws itself in, crosshairs close in on Delhi and a pin drops there.
 * Hover (or tap) the map to fly into Delhi: the borders around it come up and the neighbouring states are named.
 */
const PAD = 40
const ZOOM = 12
const geo = (lon, lat) => {
  const [minx, maxy, kx, ky] = INDIA.proj
  return [(lon - minx) * kx, (maxy - lat) * ky]
}
const NEIGHBOURS = [
  { name: 'haryana', at: geo(76.93, 28.93) },
  { name: 'uttar pradesh', at: geo(77.62, 28.45) },
]

const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

function HeroMap() {
  const ready = useReady()
  const reduce = useReducedMotion()
  const on = ready || reduce
  const [zoomed, setZoomed] = useState(false)
  const [dx, dy] = INDIA.delhi
  const W = INDIA.w + PAD * 2
  const H = INDIA.h + PAD * 2
  const cx = INDIA.w / 2
  const cy = INDIA.h * 0.44
  const vb = `${-PAD} ${-PAD} ${W} ${H}`

  // one value drives the whole fly-in: 0 = all of india, 1 = zoomed into delhi
  const z = useMotionValue(0)
  const zoomRef = useRef(null)
  const pinRef = useRef(null)
  const labelRefs = useRef([])
  const at = (delay, dur = 1) => ({ duration: reduce ? 0 : dur, ease: EASE_OUT, delay: reduce ? 0 : delay })
  useEffect(() => {
    const c = animate(z, zoomed ? 1 : 0, { duration: reduce ? 0 : 1.1, ease: EASE_IN_OUT })
    return () => c.stop()
  }, [zoomed, reduce, z])
  const place = useCallback(
    (p) => {
      const k = 1 + (ZOOM - 1) * p
      const px = dx + (cx - dx) * p
      const py = dy + (cy - dy) * p
      zoomRef.current?.setAttribute('transform', `translate(${px} ${py}) scale(${k}) translate(${-dx} ${-dy})`)
      pinRef.current?.setAttribute('transform', `translate(${px} ${py})`)
      NEIGHBOURS.forEach((n, i) => {
        const el = labelRefs.current[i]
        if (!el) return
        el.setAttribute('x', (n.at[0] - dx) * k + px)
        el.setAttribute('y', (n.at[1] - dy) * k + py)
        el.style.opacity = Math.max(0, (p - 0.6) / 0.4)
      })
    },
    [dx, dy, cx, cy],
  )
  useMotionValueEvent(z, 'change', place)
  useEffect(() => place(z.get()), [place, z])
  const ink = useTransform(z, [0, 1], [0.16, 0])
  const stateLines = useTransform(z, [0, 1], [0.16, 0.45])
  const delhiFill = useTransform(z, [0, 0.5, 1], [0, 0, 1])
  const glow = useTransform(z, [0, 0.4], [1, 0])

  return (
    <motion.figure
      initial={{ opacity: 0 }}
      animate={on ? { opacity: 1 } : undefined}
      transition={at(0.4, 0.8)}
      className="relative mx-auto w-full max-w-[340px] md:mx-0 md:max-w-none"
    >
      <div
        className="group relative cursor-zoom-in border border-white/10 bg-white/[0.015] data-[zoomed=true]:cursor-zoom-out"
        data-zoomed={zoomed}
        onMouseEnter={() => canHover() && setZoomed(true)}
        onMouseLeave={() => canHover() && setZoomed(false)}
        onClick={() => !canHover() && setZoomed((v) => !v)}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setZoomed((v) => !v))}
        role="button"
        tabIndex={0}
        aria-pressed={zoomed}
        aria-label={zoomed ? 'zoomed into new delhi. press to see all of india' : 'map of india with a pin on new delhi. press to zoom into delhi'}
      >
        <Corners />
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 font-mono text-[11.5px] text-white/40">
          <span className="tabular-nums text-lamp">{zoomed ? `${ZOOM}×` : '1×'}</span>
          <span>{zoomed ? 'nct of delhi' : 'india'}</span>
        </div>
        <motion.span
          className="pointer-events-none absolute bottom-3 right-3 z-10 font-mono text-[11.5px] text-white/35"
          initial={{ opacity: 0 }}
          animate={on ? { opacity: zoomed ? 0 : 1 } : undefined}
          transition={at(zoomed ? 0 : 3.6, 0.5)}
        >
          <span className="hidden [@media(hover:hover)]:inline">hover to zoom</span>
          <span className="[@media(hover:hover)]:hidden">tap to zoom</span>
        </motion.span>

        <svg viewBox={vb} className="block h-auto w-full overflow-hidden">
          <defs>
            <pattern id="india-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="2.4" fill="#fff" />
            </pattern>
            <clipPath id="india-clip">
              <path d={INDIA_PATH} />
            </clipPath>
            <radialGradient id="delhi-glow">
              <stop offset="0%" stopColor="var(--lamp)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--lamp)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g ref={zoomRef}>
            {/* dot-matrix land, fades as we fly in */}
            <motion.rect x={-PAD} y={-PAD} width={W} height={H} fill="url(#india-dots)" clipPath="url(#india-clip)" style={{ opacity: on ? ink : 0 }} />
            <motion.g initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : undefined} transition={at(2.6, 1.2)}>
              <motion.circle cx={dx} cy={dy} r="200" fill="url(#delhi-glow)" style={{ opacity: glow }} />
            </motion.g>
            {/* state borders */}
            <motion.g initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : undefined} transition={at(1.8, 1.2)}>
              <motion.path
                d={STATES_PATH} fill="none" stroke="#fff" strokeWidth="0.75" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
                style={{ strokeOpacity: stateLines }}
              />
            </motion.g>
            {/* delhi itself, filled once we're close */}
            <motion.path
              d={DELHI_PATH} fill="var(--lamp)" fillOpacity="0.14" stroke="var(--lamp)" strokeWidth="1.25" strokeLinejoin="round"
              vectorEffect="non-scaling-stroke" style={{ opacity: delhiFill }}
            />
            {/* the outline draws itself */}
            <motion.path
              d={INDIA_PATH} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={on ? { pathLength: 1 } : undefined}
              transition={at(0.5, 2.4)}
            />
          </g>

          {NEIGHBOURS.map((n, i) => (
            <text
              key={n.name}
              ref={(el) => (labelRefs.current[i] = el)}
              textAnchor="middle"
              className="pointer-events-none fill-white/45 font-mono"
              fontSize="26"
              style={{ opacity: 0 }}
            >
              {n.name}
            </text>
          ))}

          {/* the pin, with crosshairs that close in on it */}
          <g ref={pinRef}>
            {[
              [-1200, 0, -70, 0],
              [1200, 0, 70, 0],
              [0, -1400, 0, -130],
              [0, 1400, 0, 60],
            ].map(([x1, y1, x2, y2], i) => (
              <motion.line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="var(--lamp)" strokeOpacity="0.4" strokeWidth="1" vectorEffect="non-scaling-stroke"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={on ? { pathLength: 1 } : undefined}
                transition={at(1.9 + i * 0.08, 1.4)}
              />
            ))}
            {!reduce && on && (
              <circle r="22" fill="none" stroke="var(--lamp)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="map-ping" />
            )}
            <motion.ellipse
              rx="16" ry="6" fill="#000" fillOpacity="0.5"
              initial={{ scale: 0 }}
              animate={on ? { scale: 1 } : undefined}
              transition={at(3.1, 0.5)}
            />
            <motion.g
              initial={{ y: reduce ? 0 : -160, opacity: reduce ? 1 : 0 }}
              animate={on ? { y: 0, opacity: 1 } : undefined}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 16, delay: 2.9 }}
            >
              <path d="M0 0C-7-20-34-42-34-68A34 34 0 1 1 34-68C34-42 7-20 0 0Z" fill="var(--lamp)" />
              <circle cy="-68" r="12" fill="var(--color-ink)" />
            </motion.g>
            <motion.text
              x="52" y="-60" className="pointer-events-none fill-white font-mono" fontSize="30"
              initial={{ opacity: 0 }}
              animate={on ? { opacity: 0.9 } : undefined}
              transition={at(3.3, 0.6)}
            >
              new delhi
            </motion.text>
          </g>
        </svg>
      </div>
      <motion.figcaption
        className="mt-3 flex items-center justify-between gap-4 font-mono text-[11.5px] text-white/40"
        initial={{ opacity: 0 }}
        animate={on ? { opacity: 1 } : undefined}
        transition={at(3.4, 0.8)}
      >
        <span>based in new delhi, india</span>
        <span className="tabular-nums">28.61°n 77.21°e</span>
      </motion.figcaption>
    </motion.figure>
  )
}

function Hero() {
  const ready = useReady()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const words = C.hero.title.split(' ')
  const show = (delay, y = 14) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  })

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-ink pt-40 md:pt-44">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* colophon-style meta row */}
        <motion.dl {...show(0.2, 8)} className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/10 py-4 font-mono text-[12.5px] md:grid-cols-4">
          {C.hero.meta.map((m, i) => (
            <div key={m.k} className={clsx(i > 0 && 'md:border-l md:border-white/10 md:pl-6')}>
              <dt className="text-white/40">{m.k}</dt>
              <dd className="mt-1 flex items-center gap-2 text-white/80">
                {m.k === 'status' && (
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-lamp opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-lamp" />
                  </span>
                )}
                {m.v}
              </dd>
            </div>
          ))}
        </motion.dl>

        <div className="grid gap-14 pb-24 pt-10 md:grid-cols-12 md:items-center md:gap-8 md:pb-32 md:pt-14 lg:gap-12">
          <div className="md:col-span-7 lg:col-span-8">
          <motion.h1
            style={{ y: titleY }}
            className="font-display text-[clamp(2.7rem,5.4vw,5.6rem)] leading-[0.98] tracking-[-0.045em]"
          >
            {words.map((w, i) => {
              const serif = w.startsWith('*')
              const text = w.replace(/\*/g, '')
              return (
                <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className={clsx('inline-block', serif && 'pr-[0.06em] font-serif italic tracking-[-0.02em] text-lamp')}
                    initial={{ y: '110%' }}
                    animate={ready ? { y: 0 } : undefined}
                    transition={{ duration: 1, ease: EASE_OUT, delay: 0.35 + i * 0.05 }}
                  >
                    {text}
                  </motion.span>
                </span>
                {i < words.length - 1 && ' '}
                </Fragment>
              )
            })}
          </motion.h1>
          <motion.div {...show(1)} className="mt-10 max-w-md md:mt-12">
            <p className="text-[15px] leading-relaxed text-white/65">{C.hero.headline}</p>
            <div className="mt-6 flex flex-wrap gap-6">
              <a href="#work" className={linkLine} onClick={(e) => (e.preventDefault(), scrollToTarget('#work'))}>
                see the work <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
              <a href={C.links.getInTouch} target="_blank" rel="noreferrer" className={linkLine}>
                get in touch <span className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            </div>
          </motion.div>
          </div>
          <div className="md:col-span-5 lg:col-span-4">
            <HeroMap />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================== clients ============================== */

function Corners() {
  return (
    <>
      {['-left-[5px] -top-[5px]', '-right-[5px] -top-[5px]', '-left-[5px] -bottom-[5px]', '-right-[5px] -bottom-[5px]'].map((p) => (
        <span key={p} aria-hidden className={clsx('absolute z-10 font-mono text-[11.5px] leading-none text-white/25', p)}>
          +
        </span>
      ))}
    </>
  )
}

// Optical sizing: every mark gets about the same visual weight — wider and lighter marks get more
// room, dense ones a little less — so the row reads as even rather than as equal heights.
const LOGO_WEIGHT = 1400
export function logoSize({ aspect = 1, density = 0.4 }) {
  const h = Math.min(50, Math.sqrt(LOGO_WEIGHT / (aspect * Math.sqrt(density))))
  return { w: Math.round(h * aspect), h: Math.round(h) }
}

export function Logo({ logo }) {
  const { w, h } = logoSize(logo)
  const [x0, y0, x1, y1] = logo.crop ?? [0, 0, 1, 1]
  const iw = w / (x1 - x0)
  const ih = h / (y1 - y0)
  return (
    <span className="relative block overflow-hidden" style={{ width: w, height: h }}>
      <img
        src={img(logo.image)}
        alt={logo.name}
        loading="lazy"
        className="absolute max-w-none"
        style={{ width: iw, height: ih, left: -x0 * iw, top: -y0 * ih }}
      />
    </span>
  )
}

function LogoCell({ logo }) {
  return (
    <div className="group relative flex h-[136px] w-[200px] shrink-0 flex-col border-r border-white/10 md:w-[230px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle at 50% 45%, rgba(246,165,58,0.14), transparent 70%)' }}
      />
      <div className="relative grid flex-1 place-items-center pt-3">
        <span className="opacity-60 grayscale transition duration-500 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0 group-hover:drop-shadow-[0_0_14px_rgba(246,165,58,0.35)]">
          <Logo logo={logo} />
        </span>
      </div>
      <div className="relative flex items-center justify-between px-4 pb-3 font-mono text-[12.5px] text-white/40 transition-colors duration-500 group-hover:text-white/80">
        <span>{logo.name.toLowerCase()}</span>
        <span className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">●</span>
      </div>
    </div>
  )
}

function Clients() {
  const row = [...C.clients.logos, ...C.clients.logos, ...C.clients.logos, ...C.clients.logos]
  const stats = [
    { value: String(C.clients.logos.length).padStart(2, '0'), label: 'brands designed for' },
    { value: '1000s', label: 'people using the work' },
  ]
  return (
    <section aria-label="Clients" className="relative border-y border-white/10 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:items-end md:px-10 md:py-20">
        <div>
          <Eyebrow>clients</Eyebrow>
          <RevealWords text={C.clients.heading} stagger={0.04} highlight={['thousands']} className="mt-6 max-w-2xl font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.08]" />
        </div>
        <div className="grid grid-cols-2 border-l border-white/10">
          {stats.map((st) => (
            <FadeUp key={st.label} className="px-6">
              <p className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none text-frost">{st.value}</p>
              <p className="mt-3 font-mono text-[13px] text-white/50">{st.label}</p>
            </FadeUp>
          ))}
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-ink to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-ink to-transparent md:w-40" />
        <Corners />
        <VelocityMarquee baseVelocity={-1.4} skew={false}>
          {row.map((logo, i) => (
            <LogoCell key={`${logo.name}-${i}`} logo={logo} />
          ))}
        </VelocityMarquee>
      </div>
    </section>
  )
}

/* ============================== approach ============================== */

function Approach() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.45'] })
  const leftX = useTransform(scrollYProgress, [0, 1], ['-95%', '-30%'])
  const rightX = useTransform(scrollYProgress, [0, 1], ['95%', '30%'])
  const coreOpacity = useTransform(scrollYProgress, [0.7, 1], [0, 1])
  const coreScale = useTransform(scrollYProgress, [0.7, 1], [0.4, 1])
  const labelOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1])

  return (
    <section id="intro" className="relative overflow-hidden px-5 pb-28 pt-28 md:px-8 md:pb-40 md:pt-40">
      <div className="mx-auto max-w-5xl text-center">
        <Eyebrow className="justify-center" index="01">
          the approach
        </Eyebrow>
        <ScrollWords
          text={C.approach.text}
          highlight={['intersection']}
          className="mt-10 font-display text-[clamp(2.2rem,5.2vw,4.4rem)] leading-[1.06] text-frost"
        />
      </div>
      <div ref={ref} className="dot-grid relative mx-auto mt-20 h-[clamp(240px,36vw,420px)] max-w-5xl overflow-hidden rounded-xl border border-white/10 md:mt-28">
        {[
          { x: leftX, label: C.approach.left, side: 'left' },
          { x: rightX, label: C.approach.right, side: 'right' },
        ].map((c) => (
          <motion.div
            key={c.side}
            className="absolute left-1/2 top-[8%] aspect-square h-[84%] -translate-x-1/2 rounded-full border border-dashed border-lamp/40 bg-[radial-gradient(circle_at_50%_40%,rgba(246,165,58,0.08),rgba(246,165,58,0.01)_70%)]"
            style={{ x: c.x }}
          >
            <motion.span
              className={clsx(
                'absolute top-1/2 -translate-y-1/2 font-mono text-[12.5px] text-white/75 md:text-[13px]',
                c.side === 'left' ? 'left-[12%]' : 'right-[12%] text-right',
              )}
              style={{ opacity: labelOpacity }}
            >
              {c.label.split(' ').map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </motion.span>
          </motion.div>
        ))}
        <motion.div
          aria-hidden
          className="absolute left-1/2 top-1/2 grid aspect-square h-[40%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
          style={{ opacity: coreOpacity, scale: coreScale }}
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(246,165,58,0.45),rgba(224,48,36,0.18)_45%,transparent_70%)] blur-xl" />
          <motion.span
            className="relative size-2.5 rounded-full bg-lamp shadow-[0_0_30px_8px_rgba(246,165,58,0.55)]"
            animate={{ scale: [1, 1.6, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.span
          className="absolute left-1/2 top-[calc(50%+2rem)] -translate-x-1/2 rounded-[4px] border border-lamp/40 bg-ink px-2 py-1 font-mono text-[13px] text-lamp md:text-sm"
          style={{ opacity: coreOpacity }}
        >
          design
        </motion.span>
      </div>
    </section>
  )
}

/* ============================== experience ============================== */

function Experience() {
  return (
    <section id="experience" aria-label="Recent experience" className="scroll-mt-0 bg-char pb-24 pt-24 md:pb-32 md:pt-32">
      <div className="mx-auto mb-10 flex max-w-6xl flex-col gap-5 px-5 md:mb-14 md:box-content md:px-8">
        <p className="font-mono text-[12.5px] text-white/50">experience · coca-cola all hands 2026</p>
        <h2 className="font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.055em] text-sand">{C.experience.heading}</h2>
      </div>
      <FadeUp>
        {/* a full-width band, edge to edge, so the coca-cola work reads as its own thing */}
        <div className="relative overflow-hidden border-y border-white/10 bg-ink-3">
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember to-transparent" />
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-56 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(224,48,36,0.2),transparent_65%)]" />
          <div className="relative mx-auto max-w-6xl px-5 py-14 md:box-content md:px-8 md:py-20">
            <div className="grid gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-stretch md:gap-14">
              {/* the role */}
              <div className="flex flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-[4px] border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[12.5px] text-white/75">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-ember opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-ember" />
                  </span>
                  now playing · 2026
                </span>
                <p className="mt-8 font-mono text-[12.5px] text-white/50">{C.experience.lead}</p>
                <h3 className="mt-2 font-display font-medium tracking-[-0.04em] text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.04]">{C.experience.role}</h3>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/75">{C.experience.body}</p>
                {/* the headline number, under the story it belongs to */}
                <div className="mt-auto flex items-end gap-4 pt-10">
                  <span className="font-display font-medium tracking-[-0.04em] text-[clamp(3.2rem,6vw,4.8rem)] leading-[0.85] text-ember">{C.experience.designed}</span>
                  <span className="max-w-[22ch] pb-1 font-mono text-[12.5px] leading-relaxed text-white/60">creatives made for the campaign</span>
                </div>
              </div>
              {/* the campaign's lockup, on its own plate */}
              <figure className="relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#100c0c]">
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_45%,rgba(224,48,36,0.22),transparent_70%)]" />
                <div className="relative flex flex-1 items-center justify-center px-8 py-12 md:py-14">
                  <img
                    src={img('coca-cola-gameplan.svg')}
                    alt="Coca-Cola India & Southwest Asia — Gameplan: ignite, adapt, celebrate"
                    width={412}
                    height={219}
                    loading="lazy"
                    className="h-auto w-full max-w-[220px]"
                  />
                </div>
                <figcaption className="relative flex items-center gap-3 whitespace-nowrap border-t border-white/10 px-4 py-3 font-mono text-[12.5px] text-white/55">
                  <span>udaipur</span>
                  <span aria-hidden className="h-px flex-1 bg-white/15" />
                  <span>all hands</span>
                  <span aria-hidden className="h-px flex-1 bg-white/15" />
                  <span>2026</span>
                </figcaption>
              </figure>
            </div>
            {/* the rest of the numbers: one even row, each on its own rule */}
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-16 lg:grid-cols-4">
              {C.experience.stats.map((st) => (
                <div key={st.label} className="border-t border-white/15 pt-4">
                  <dt className="sr-only">{st.label}</dt>
                  <dd>
                    <span className="block font-display font-medium tracking-[-0.04em] text-[clamp(1.7rem,2.6vw,2.2rem)] leading-none text-white">{st.value}</span>
                    <span className="mt-2 block max-w-[24ch] font-mono text-[12.5px] leading-relaxed text-white/55">{st.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            {/* the work itself, inside the same band */}
            <div className="mt-16 md:mt-20">
              <CampaignGallery />
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

/* ---------- coca-cola campaign: stats, phase filter, chapters + lightbox ---------- */

function CampaignGallery() {
  const phases = C.experience.phases
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(-1)
  const [expanded, setExpanded] = useState(false)
  const topRef = useRef(null)
  const visible = !expanded || filter === 'all' ? phases : phases.filter((p) => p.id === filter)
  // one flat list so the lightbox can step across chapters
  const flat = visible.flatMap((p) => p.items.map((it) => ({ ...it, phase: p.label })))
  const total = phases.reduce((n, p) => n + p.items.length, 0)
  const close = useCallback(() => setOpen(-1), [])
  const step = useCallback((d) => setOpen((i) => (i + d + flat.length) % flat.length), [flat.length])

  useEffect(() => {
    if (open < 0) return
    setScrollLocked(true)
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close, step])

  let n = 0 // running index into `flat`
  const highlights = flat.map((it, i) => ({ ...it, i })).filter((it) => it.highlight)
  // the gallery's top doesn't move when it collapses, so measure it first and glide back to it after
  const collapse = () => {
    const y = topRef.current.getBoundingClientRect().top + window.scrollY + 165
    setExpanded(false)
    setFilter('all')
    setTimeout(() => scrollToTarget(y), 60)
  }
  return (
    <div className="mt-6" ref={topRef}>
      {/* heading */}
      <div className="mt-12 flex flex-wrap items-end justify-between gap-4 md:mt-14">
        <h3 className="font-display font-medium tracking-[-0.04em] text-[clamp(1.8rem,3.4vw,2.8rem)] leading-tight">
          {expanded ? (
            <>
              the campaign, <span className="text-ember">phase by phase</span>
            </>
          ) : (
            <>
              a few <span className="text-ember">favourites</span>
            </>
          )}
        </h3>
        <span className="font-mono text-[12.5px] text-white/50">{expanded ? 'every finalised graphic · click any to enlarge' : `${highlights.length} of ${total} finals · click any to enlarge`}</span>
      </div>

      {!expanded && (
        <>
          <motion.ul
            className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {highlights.map((it) => (
              <motion.li key={it.src} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: EASE_OUT }}>
                <button
                  type="button"
                  onClick={() => setOpen(it.i)}
                  data-cursor="view"
                  data-cursor-label="view"
                  aria-label={`${it.title} — ${it.kind}, open larger`}
                  className="group block w-full text-left"
                >
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-lg border border-white/10 bg-ink-2 transition-colors duration-500 group-hover:border-ember/60">
                    <img
                      src={thumb(it.src)}
                      alt={`${it.title} — ${it.kind}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    {it.motion && (
                      <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11.5px] text-white">
                        <span className="size-1.5 animate-pulse rounded-full bg-ember" /> animated
                      </span>
                    )}
                    <span className="absolute bottom-2 right-2 grid size-8 translate-y-1 place-items-center rounded-md bg-white text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </span>
                  <span className="mt-2.5 block font-mono text-[11.5px] text-white/45">
                    {it.phase} · {it.kind}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-white/85 transition-colors group-hover:text-ember">{it.title}</span>
                </button>
              </motion.li>
            ))}
          </motion.ul>
          <FadeUp className="mt-10 flex justify-center">
            <button type="button" onClick={() => setExpanded(true)} className={clsx(btnLine, 'hover:border-white hover:bg-white hover:text-black')}>
              <RollText text={`see all ${total} designs`} />
              <span className="font-mono transition-transform duration-500 group-hover:translate-y-0.5">↓</span>
            </button>
          </FadeUp>
        </>
      )}

      {expanded && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }}>
          <div className="mt-8">
        <div role="tablist" aria-label="Filter by campaign phase" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {[{ id: 'all', label: 'all', count: total }, ...phases.map((p) => ({ id: p.id, label: p.label, count: p.items.length }))].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => setFilter(t.id)}
              className={clsx(
                'flex shrink-0 items-center gap-2 rounded-md border px-3 py-2 font-mono text-[12.5px] transition-colors duration-300',
                filter === t.id ? 'border-white bg-white text-black' : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white',
              )}
            >
              {t.label}
              <span className={clsx('tabular-nums', filter === t.id ? 'text-black/50' : 'text-ember')}>{String(t.count).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
          </div>
      {/* chapters */}
      <motion.div key={filter} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }} className="mt-10 flex flex-col">
        {visible.map((p) => {
          const pi = phases.indexOf(p)
          return (
            <section key={p.id} aria-label={p.label} className="grid gap-6 border-t border-white/10 py-10 md:grid-cols-[230px_1fr] md:gap-10 md:py-14">
              <header className="md:sticky md:top-28 md:self-start">
                <span className="font-mono text-[12.5px] text-ember">phase {String(pi + 1).padStart(2, '0')}</span>
                <h4 className="mt-2 font-display font-medium tracking-[-0.04em] text-2xl leading-tight md:text-[1.7rem]">{p.label}</h4>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">{p.note}</p>
                <span className="mt-4 block font-mono text-[12.5px] text-white/40">{String(p.items.length).padStart(2, '0')} pieces</span>
              </header>
              <div className="columns-2 gap-3 md:gap-4 lg:columns-3">
                {p.items.map((it) => {
                  const idx = n++
                  return (
                    <FadeUp key={it.src} amount={0.15} className="mb-5 break-inside-avoid md:mb-6">
                      <button
                        type="button"
                        onClick={() => setOpen(idx)}
                        data-cursor="view"
                        data-cursor-label="view"
                        aria-label={`${it.title} — ${it.kind}, open larger`}
                        className="group block w-full text-left"
                      >
                        <span className="relative block overflow-hidden rounded-lg border border-white/10 bg-ink-2 transition-colors duration-500 group-hover:border-ember/60">
                          <img
                            src={thumb(it.src)}
                            alt={`${it.title} — ${it.kind}`}
                            width={it.w}
                            height={it.h}
                            loading="lazy"
                            className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                          />
                          {it.motion && (
                            <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11.5px] text-white">
                              <span className="size-1.5 animate-pulse rounded-full bg-ember" /> animated
                            </span>
                          )}
                          <span className="absolute bottom-2 right-2 grid size-8 translate-y-1 place-items-center rounded-md bg-white text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                            <ArrowUpRight className="size-4" />
                          </span>
                        </span>
                        <span className="mt-2.5 block font-mono text-[11.5px] text-white/45">{it.kind}</span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-white/85 transition-colors group-hover:text-ember">{it.title}</span>
                      </button>
                    </FadeUp>
                  )
                })}
              </div>
            </section>
          )
        })}
      </motion.div>

          <div className="mt-4 flex justify-center border-t border-white/10 pt-10">
            <button type="button" onClick={collapse} className={clsx(btnLine, 'hover:border-white hover:bg-white hover:text-black')}>
              <RollText text="show fewer" />
              <span className="font-mono transition-transform duration-500 group-hover:-translate-y-0.5">↑</span>
            </button>
          </div>
        </motion.div>
      )}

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
                <span className="text-ember">{String(open + 1).padStart(2, '0')}</span> / {String(flat.length).padStart(2, '0')} · {flat[open].phase} · {flat[open].kind}
              </span>
              <button type="button" onClick={close} className="shrink-0 rounded-md border border-white/20 px-3 py-1.5 text-white hover:bg-white hover:text-black">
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
                    'absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-md border border-white/20 font-mono text-white transition-colors hover:bg-white hover:text-black md:size-12',
                    d < 0 ? 'left-2 md:left-6' : 'right-2 md:right-6',
                  )}
                >
                  {d < 0 ? '←' : '→'}
                </button>
              ))}
            </div>
            <p className="px-5 pb-6 text-center font-display font-medium tracking-[-0.04em] text-lg text-white md:text-xl">{flat[open].title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ============================== work (stacked sticky cards) ============================== */

function Work({ group, index }) {
  const total = group.projects.length
  const rail = useRef(null)
  const [at, setAt] = useState(0)
  // phones: the cards sit in a swipeable row; track which one is in view for the counter
  const onRail = () => {
    const el = rail.current
    if (!el) return
    const card = el.firstElementChild
    const w = card ? card.getBoundingClientRect().width + 12 : el.clientWidth
    setAt(Math.min(total - 1, Math.round(el.scrollLeft / w)))
  }
  return (
    <section id={group.id} className="relative scroll-mt-24 px-5 pb-28 md:px-8 md:pb-36">
      <div className="mx-auto max-w-6xl pt-8 md:pt-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow index={index}>{group.label}</Eyebrow>
            <div className="mt-6 flex items-start gap-3">
              <RevealWords text={group.heading} className="font-display text-[clamp(2.8rem,6.6vw,6rem)] leading-[0.95]" />
              <motion.sup
                className="mt-2 font-mono text-sm text-lamp md:text-base"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                [{String(total).padStart(2, '0')}]
              </motion.sup>
            </div>
          </div>
          <FadeUp delay={0.2} className="max-w-sm">
            <p className="text-white/70 md:text-right">{group.sub}</p>
          </FadeUp>
        </div>
        {group === C.work.caseStudies ? (
          <CaseCarousel group={group} />
        ) : (
        <>
        <motion.div
          ref={rail}
          onScroll={onRail}
          className={clsx(
            '-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] md:mx-0 md:mt-16 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden',
            total === 3 && 'lg:grid-cols-3',
            total >= 5 && 'lg:grid-cols-3',
          )}
          data-lenis-prevent-horizontal
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {group.projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} total={total} />
          ))}
        </motion.div>
        {/* phones: where you are in the row */}
        <div className="mt-5 flex items-center justify-between font-mono text-[12.5px] text-white/45 md:hidden" aria-hidden>
          <span className="flex items-center gap-1.5">
            {group.projects.map((p, i) => (
              <span
                key={p.slug}
                className="h-1 rounded-full transition-all duration-500"
                style={{ width: i === at ? 22 : 6, background: i === at ? group.projects[at].tint : 'rgba(255,255,255,0.25)' }}
              />
            ))}
          </span>
          <span>
            <span className="tabular-nums" style={{ color: group.projects[at].tint }}>
              {String(at + 1).padStart(2, '0')}
            </span>{' '}
            / {String(total).padStart(2, '0')} · swipe
          </span>
        </div>
        </>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project, index, total }) {
  const study = caseStudies[project.slug]
  const showcase = showcases[project.slug]
  const hasCase = Boolean(study || showcase)
  const linkProps = hasCase ? { href: `#/work/${project.slug}` } : { href: project.href, target: '_blank', rel: 'noreferrer' }
  const cta = study ? 'read case study' : showcase ? 'see the screens' : 'view project'
  const facts = study ? study.meta.filter((m) => ['role', 'year'].includes(m.label)) : []
  const theme = study?.theme ?? project.theme

  return (
    <motion.a
      {...linkProps}
      data-cursor="view"
      data-cursor-label="view"
      aria-label={`${project.title} — ${cta}`}
      className="group relative flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-2 transition-[border-color,transform] duration-500 hover:-translate-y-1 md:w-auto md:shrink"
      style={theme ? { background: theme.ink2, borderColor: `${project.tint}33` } : undefined}
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
    >
      {/* header strip */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 font-mono text-[12.5px] text-white/55">
        <span className="flex items-center gap-2.5">
          {theme && <Mark slug={project.slug} color={project.tint} className="size-3.5" />}
          <span className="whitespace-nowrap tabular-nums" style={{ color: project.tint }}>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </span>
        <span className="flex flex-wrap justify-end gap-1.5">
          {project.tags.map((t, ti) => (
            <span key={t} className={clsx('whitespace-nowrap rounded-[4px] border border-white/15 px-2 py-0.5', ti > 0 && 'hidden md:inline')}>
              {t}
            </span>
          ))}
        </span>
      </div>

      {/* device stage */}
      <DeviceStage project={project} theme={theme} />

      {/* copy */}
      <div className="relative z-10 flex flex-1 flex-col gap-4 p-4 md:gap-5 md:p-6">
        <div>
          <h3 className="font-display text-[clamp(1.9rem,2.6vw,2.4rem)] leading-[0.95] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
            {project.title}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-white/70 md:mt-3 md:line-clamp-3 md:text-sm">{project.description}</p>
        </div>
        {facts.length > 0 && (
          <dl className="hidden border-t border-white/10 md:block">
            {facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2">
                <dt className="font-mono text-[12.5px] text-white/45">{f.label}</dt>
                <dd className="text-right text-[12px] text-white/80">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className={clsx(btnLine, 'mt-auto h-10 w-fit px-4 text-[13px] group-hover:border-white group-hover:bg-white group-hover:text-black md:h-11 md:px-5 md:text-sm')}>
          <RollText text={cta} />
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
        </span>
      </div>
    </motion.a>
  )
}


/** The patterned stage with the project's devices on it, shared by the cards and the carousel. */
export function DeviceStage({ project, theme, className = 'aspect-[5/4] border-b border-white/10 md:aspect-[4/3]' }) {
  return (
    <div className={clsx('@container relative overflow-hidden', className)}>
      {theme ? (
        <>
          <div aria-hidden className="absolute inset-0" style={{ backgroundImage: patternFor(project.slug, theme.line) }} />
          <Motif
            slug={project.slug}
            color={theme.line}
            className="pointer-events-none absolute left-1/2 top-1/2 w-[105%] max-w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-25"
          />
        </>
      ) : (
        <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 transition-opacity duration-700 group-hover:opacity-80"
        style={{ background: `radial-gradient(circle, ${project.tint}66, transparent 62%)` }}
      />
      <div aria-hidden className="absolute bottom-[6%] left-1/2 h-5 w-[62%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl" />
      {project.kind === 'phones' ? <Phones project={project} /> : <Laptop project={project} />}
    </div>
  )
}

/* ============================== case study carousel ============================== */

const SPIN_MS = 7000

// Where each card sits on the arc, by its distance from the front card.
function arcPose(d) {
  const a = Math.abs(d)
  return {
    x: `${d * 34}%`,
    z: -a * 180,
    rotateY: d * -32,
    scale: 1 - a * 0.1,
    opacity: a > 1.6 ? 0 : 1 - a * 0.25,
    filter: `brightness(${1 - a * 0.35}) saturate(${1 - a * 0.3})`,
  }
}

/** A 3D arc of case studies: drag or swipe to turn it, tilt the front card with the pointer,
    scrub along the timeline, or leave it to turn on its own while it's on screen. */
function CaseCarousel({ group }) {
  const projects = group.projects
  const n = projects.length
  const [at, setAt] = useState(0)
  const [dir, setDir] = useState(1)
  const [hold, setHold] = useState(false) // pointer over the carousel
  const [paused, setPaused] = useState(false) // the pause button
  const box = useRef(null)
  const dragged = useRef(false)
  const reduced = useReducedMotion()
  const inView = useInView(box, { amount: 0.45 })
  const playing = inView && !hold && !paused && !reduced

  const go = useCallback(
    (i, d) => {
      setDir(d ?? (i > at ? 1 : -1))
      setAt(((i % n) + n) % n)
    },
    [at, n],
  )

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => go(at + 1, 1), SPIN_MS)
    return () => clearTimeout(t)
  }, [playing, at, go])

  // pointer tilt for the front card
  const rx = useSpring(0, { stiffness: 150, damping: 18 })
  const ry = useSpring(0, { stiffness: 150, damping: 18 })
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const sheen = useTransform(ry, [-7, 7], ['linear-gradient(115deg, rgba(255,255,255,0.18), transparent 45%)', 'linear-gradient(245deg, rgba(255,255,255,0.18), transparent 45%)'])
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
    setHold(false)
  }

  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(at + 1, 1)
    else if (e.key === 'ArrowLeft') go(at - 1, -1)
    else return
    e.preventDefault()
  }

  const p = projects[at]
  const study = caseStudies[p.slug]
  const stats = (study?.glance?.stats ?? []).filter((x) => x.value).slice(0, 3)
  const role = study?.meta.find((m) => m.label === 'role')?.value
  const two = (i) => String(i + 1).padStart(2, '0')

  return (
    <div
      ref={box}
      role="region"
      aria-roledescription="carousel"
      aria-label="case studies"
      tabIndex={0}
      onKeyDown={onKey}
      onPointerEnter={() => setHold(true)}
      onPointerLeave={onLeave}
      className="relative mt-10 outline-none md:mt-16"
    >
      {/* the room takes the colour of the project in front */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-x-[20vw] -inset-y-24 -z-10"
        animate={{ background: `radial-gradient(60% 55% at 70% 45%, ${p.tint}2e, transparent 70%)` }}
        transition={{ duration: 1.2, ease: EASE_OUT }}
      />

      <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        {/* the arc */}
        <div className="order-1 lg:order-2">
          <motion.div
            className="relative aspect-[5/4] cursor-grab touch-pan-y select-none [perspective:1600px] active:cursor-grabbing"
            onPointerMove={onMove}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            dragMomentum={false}
            onDragStart={() => (dragged.current = true)}
            onDragEnd={(_, info) => {
              const push = info.offset.x + info.velocity.x * 0.2
              if (push < -60) go(at + 1, 1)
              else if (push > 60) go(at - 1, -1)
              setTimeout(() => (dragged.current = false), 60)
            }}
            data-lenis-prevent-horizontal
          >
            {projects.map((proj, i) => {
              let d = i - at
              if (d > n / 2) d -= n
              if (d < -n / 2) d += n
              const front = d === 0
              const theme = caseStudies[proj.slug]?.theme ?? proj.theme
              return (
                <motion.div
                  key={proj.slug}
                  className="absolute inset-x-[11%] inset-y-[4%] [transform-style:preserve-3d]"
                  style={{ zIndex: 10 - Math.abs(d) * 2 }}
                  initial={false}
                  animate={arcPose(d)}
                  transition={{ type: 'spring', stiffness: 90, damping: 20, mass: 0.9 }}
                  aria-hidden={!front}
                >
                  <motion.a
                    href={`#/work/${proj.slug}`}
                    tabIndex={front ? 0 : -1}
                    draggable={false}
                    data-cursor="view"
                    data-cursor-label={front ? 'open' : 'bring forward'}
                    onClick={(e) => {
                      if (dragged.current || !front) {
                        e.preventDefault()
                        if (!dragged.current) go(i, d > 0 ? 1 : -1)
                      }
                    }}
                    className="group block size-full overflow-hidden rounded-2xl border shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
                    style={{
                      background: theme?.ink2 ?? 'var(--color-ink-2)',
                      borderColor: front ? `${proj.tint}66` : 'rgba(255,255,255,0.08)',
                      rotateX: front ? rx : 0,
                      rotateY: front ? ry : 0,
                    }}
                  >
                    <DeviceStage project={proj} theme={theme} className="size-full" />
                    {/* a sheen that follows the tilt */}
                    {front && (
                      <motion.span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 mix-blend-overlay"
                        style={{ background: sheen }}
                      />
                    )}
                  </motion.a>
                </motion.div>
              )
            })}
          </motion.div>
          <p className="mt-3 flex items-center justify-center gap-2 font-mono text-[12px] text-white/40">
            <Hand className="size-3.5" /> drag, swipe or use ← → to turn
          </p>
        </div>

        {/* what's in front */}
        <div className="relative order-2 min-h-[23rem] lg:order-1 lg:min-h-[27rem]">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={p.slug}
              custom={dir}
              initial="enter"
              animate="show"
              exit="leave"
              variants={{
                enter: (d) => ({ opacity: 0, x: d * 40 }),
                show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT, staggerChildren: 0.06 } },
                leave: (d) => ({ opacity: 0, x: d * -40, transition: { duration: 0.3 } }),
              }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -top-12 right-0 select-none font-display text-[clamp(7rem,14vw,12rem)] leading-none text-transparent"
                style={{ WebkitTextStroke: `1px ${p.tint}40` }}
              >
                {two(at)}
              </span>
              <motion.p variants={{ enter: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="relative flex items-center gap-2.5 font-mono text-[12.5px] text-white/55">
                <Mark slug={p.slug} color={p.tint} className="size-3.5" />
                <span style={{ color: p.tint }}>
                  {two(at)} / {String(n).padStart(2, '0')}
                </span>
                <span className="h-px w-6 bg-white/25" />
                {p.tags.join(' · ')}
              </motion.p>
              <motion.h3 variants={{ enter: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} className="relative mt-5 font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">
                {p.title}
              </motion.h3>
              <motion.p variants={{ enter: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }} className="relative mt-4 max-w-md leading-relaxed text-white/70">
                {p.description}
              </motion.p>
              {stats.length > 0 && (
                <motion.dl variants={{ enter: { opacity: 0 }, show: { opacity: 1 } }} className="relative mt-7 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                  {stats.map((x) => (
                    <div key={x.label}>
                      <dt className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none" style={{ color: p.tint }}>
                        {x.value}
                      </dt>
                      <dd className="mt-2 line-clamp-3 text-[12px] leading-snug text-white/55">{x.label}</dd>
                    </div>
                  ))}
                </motion.dl>
              )}
              <motion.div variants={{ enter: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="relative mt-7 flex flex-wrap items-center gap-4">
                <a href={`#/work/${p.slug}`} className={clsx(btnLine, 'group h-11 px-5 text-sm hover:border-white hover:bg-white hover:text-black')}>
                  <RollText text="read case study" />
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </a>
                {role && <span className="font-mono text-[12.5px] text-white/45">{role}</span>}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* the timeline: every project, with the front one filling while it waits its turn */}
      <div className="mt-10 flex items-center gap-3 md:mt-14 md:gap-4">
        <button
          type="button"
          onClick={() => go(at - 1, -1)}
          aria-label="previous case study"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white hover:text-white"
        >
          <ArrowLeft className="size-4" />
        </button>
        <ol className="grid flex-1 gap-2" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {projects.map((proj, i) => (
            <li key={proj.slug}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`show ${proj.title}`}
                aria-current={i === at}
                className="group block w-full text-left"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/12">
                  {i === at ? (
                    <motion.span
                      key={`${at}-${playing}`}
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ background: proj.tint }}
                      initial={{ width: playing ? '0%' : '100%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: playing ? SPIN_MS / 1000 : 0.3, ease: 'linear' }}
                    />
                  ) : (
                    <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-white/40 transition-transform duration-500 group-hover:scale-x-100" />
                  )}
                </span>
                <span
                  className={clsx('mt-2.5 hidden truncate font-mono text-[12.5px] transition-colors sm:block', i === at ? 'text-white' : 'text-white/40 group-hover:text-white/75')}
                >
                  {two(i)} {proj.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? 'play the carousel' : 'pause the carousel'}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white hover:text-white"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => go(at + 1, 1)}
          aria-label="next case study"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white hover:text-white"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  )
}

/* ---------- device frames: built in code so every project sits in the same hardware ---------- */

// Matches the bezel baked into the Woodpicker's renders: dark frame, thin rim, dynamic island.
function PhoneFrame({ src, alt }) {
  return (
    <div className="relative aspect-[900/1921] w-full rounded-[13%/6.1%] bg-[#151313] p-[3.6%] shadow-[0_30px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15">
      <div className="relative size-full overflow-hidden rounded-[10%/4.7%] bg-white">
        <img src={thumb(src)} alt={alt} loading="lazy" decoding="async" className="size-full object-cover object-top" />
        <span aria-hidden className="absolute left-1/2 top-[1.6%] h-[3.3%] w-[27%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  )
}

// Matches the Verdis / Binge laptop: black bezel, silver base. The page scrolls inside on hover.
function LaptopFrame({ src, alt }) {
  const screen = useRef(null)
  const [frame, setFrame] = useState(0)
  useEffect(() => {
    const el = screen.current
    if (!el) return
    const ro = new ResizeObserver(() => setFrame(el.clientHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]">
      <div className="mx-[8%] rounded-t-[2.4%] rounded-b-[1%] bg-[#0b0b0b] p-[1.3%] ring-1 ring-white/15">
        <div ref={screen} className="relative aspect-[16/10] overflow-hidden rounded-[0.6%] bg-white">
          <img src={thumb(src)} alt={alt} loading="lazy" decoding="async" className="scroll-shot w-full" style={{ '--frame': `${frame}px` }} />
        </div>
      </div>
      <div className="relative h-[clamp(8px,1.6vw,16px)] rounded-b-[40%_100%] bg-gradient-to-b from-[#d9d9d9] via-[#bdbdbd] to-[#8c8c8c]">
        <span aria-hidden className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#9a9a9a]" />
      </div>
    </div>
  )
}

const PHONE_POSITIONS = [
  'left-[6%] top-[16%] -rotate-[8deg] group-hover:-translate-x-[8%] group-hover:-rotate-[12deg]',
  'left-1/2 top-[7%] z-10 -translate-x-1/2 group-hover:-translate-y-[3%] group-hover:scale-[1.03]',
  'right-[6%] top-[16%] rotate-[8deg] group-hover:translate-x-[8%] group-hover:rotate-[12deg]',
]

function Phones({ project }) {
  if (project.codedScreens)
    return (
      <div className="absolute inset-0">
        {project.codedScreens.map((screen, i) => (
          <div
            key={screen}
            className={`absolute w-[30%] max-w-[210px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${PHONE_POSITIONS[i]}`}
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <BpPhone screen={screen} label={i === 1 ? `${project.title} screens` : ''} />
          </div>
        ))}
      </div>
    )
  return (
    <div className="absolute inset-0">
      {project.images.map((src, i) => (
        <div
          key={src}
          className={`absolute w-[30%] max-w-[210px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${PHONE_POSITIONS[i]}`}
          style={{ transitionDelay: `${i * 40}ms` }}
        >
          {project.frame ? (
            <PhoneFrame src={src} alt={i === 1 ? `${project.title} screens` : ''} />
          ) : (
            <img src={thumb(src)} alt={i === 1 ? `${project.title} screens` : ''} loading="lazy" decoding="async" className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" style={phoneClip(src)} />
          )}
        </div>
      ))}
    </div>
  )
}

// Where the floating interface pieces sit, and where they drift on hover.
const CHIP_POSITIONS = [
  'left-[4%] bottom-[16%] -rotate-[4deg] group-hover:-translate-x-[6%] group-hover:-rotate-[7deg]',
  'right-[5%] top-[12%] rotate-[5deg] group-hover:translate-x-[6%] group-hover:-translate-y-[10%] group-hover:rotate-[8deg]',
]

/** A piece of the real interface, redrawn in code so it stays sharp: a select field, an upload field or a button. */
function UiChip({ chip, className }) {
  const base =
    'absolute z-10 flex items-center gap-[0.9em] whitespace-nowrap rounded-[0.6em] font-sans text-[max(9px,2.3cqw)] normal-case shadow-[0_18px_40px_-10px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
  if (chip.kind === 'button')
    return (
      <span className={clsx(base, 'px-[1.4em] py-[0.8em] font-medium text-white', className)} style={{ background: chip.color }}>
        {chip.text}
      </span>
    )
  const dark = chip.kind === 'upload'
  return (
    <span
      className={clsx(
        base,
        'px-[1em] py-[0.75em]',
        dark ? 'border border-dashed border-white/30 bg-[#161616] text-white/60' : 'border border-black/5 bg-[#f1f2f6] text-[#4b5563]',
        className,
      )}
    >
      {dark && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[1.3em]">
          <path d="M7 17a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4 4 0 0 1 0 8M12 12v8M9 15l3-3 3 3" />
        </svg>
      )}
      {chip.text}
      {!dark && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-[2.4em] size-[1.2em]">
          <path d="m6 9 6 6 6-6" />
        </svg>
      )}
    </span>
  )
}

function Laptop({ project }) {
  const src = project.images[0]
  return (
    <div className="absolute inset-0 flex items-center justify-center p-5 md:p-10">
      {project.chips?.map((c, i) => (
        <UiChip key={c.text} chip={c} className={CHIP_POSITIONS[i]} />
      ))}
      <div className="w-full max-w-[640px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.03]">
        {project.screen ? (
          <CodeLaptop screen={project.screen} label={`${project.title} screen`} />
        ) : project.frame ? (
          <LaptopFrame src={src} alt={`${project.title} website`} />
        ) : (
          <img src={thumb(src)} alt={`${project.title} dashboard`} loading="lazy" decoding="async" className="w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]" />
        )}
      </div>
    </div>
  )
}

/* ============================== services (light section) ============================== */

const SERVICE_ICONS = { strategy: Rocket, interface: PenTool, branding: Sparkles, research: SearchCheck }

function Services() {
  return (
    <section id="services" className="on-paper mt-24 bg-paper px-5 py-28 text-ink md:mt-32 md:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow index="05" paper>
              services
            </Eyebrow>
            <RevealWords text={C.services.heading} stagger={0.06} className="mt-6 font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1]" />
          </div>
          <FadeUp delay={0.2} className="max-w-xs">
            <p className="text-ink/65 md:text-right">{C.services.sub}</p>
          </FadeUp>
        </div>
        <motion.ul
          className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {C.services.items.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon]
            return (
              <motion.li
                key={s.title}
                variants={{ hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } } }}
              >
                <div className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-xl border border-ink/10 bg-[#fff]">
                  {/* diagram header */}
                  <div className="relative grid h-36 place-items-center overflow-hidden bg-ink">
                    <div aria-hidden className="dot-grid absolute inset-0" />
                    <div className="relative flex items-center gap-2 font-mono text-[12.5px] text-white/75">
                      <span className="rounded-[4px] border border-white/20 px-2 py-1">input</span>
                      <span className="h-px w-5 bg-white/30" />
                      <span className="grid size-10 place-items-center rounded-md border border-lamp/50 bg-lamp/10 text-lamp transition-transform duration-700 group-hover:rotate-[360deg]">
                        <Icon className="size-4" />
                      </span>
                      <span className="h-px w-5 bg-white/30" />
                      <span className="rounded-[4px] border border-white/20 px-2 py-1">output</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <span className="font-mono text-[13px] tabular-nums text-ink/45">0{i + 1}</span>
                    <div className="mt-6">
                      <h3 className="font-display text-[1.75rem] leading-tight">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.line}</p>
                    </div>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

/* ============================== education ============================== */

function Education() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })
  return (
    <section id="education" className="pt-28 md:pt-40">
      <div className="mx-auto max-w-6xl px-5 md:box-content md:px-8">
        <Eyebrow index="06">education</Eyebrow>
        <RevealWords text={C.educationHeading} className="mt-6 font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-none" />
        <div ref={ref} className="relative mt-14 md:mt-20">
          <div className="absolute left-0 right-0 top-0 hidden h-px bg-white/10 md:block">
            <motion.div className="h-px origin-left bg-gradient-to-r from-ember to-lamp" style={{ scaleX: scrollYProgress }} />
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:gap-8 md:pt-12">
            {C.education.map((item, i) => (
              <EducationCard key={item.degree + item.years} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
      <Certifications />
    </section>
  )
}

function Certifications() {
  const list = C.certifications
  // newest year first, in the order the list already keeps
  const years = [...new Set(list.map((c) => c.date.slice(-4)))]
  const span = `${years[years.length - 1]}–${years[0]}`
  return (
    <div className="relative mt-20 overflow-clip border-t border-white/10 bg-ink-2 md:mt-28">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lamp to-transparent opacity-70" />
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-48 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(232,176,75,0.1),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 md:box-content md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-14">
        {/* the heading holds still while the list passes */}
        <FadeUp className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-[12.5px] text-white/45">certifications</p>
          <p className="mt-4 font-display text-[clamp(3.4rem,6vw,5rem)] leading-[0.85] text-frost">{String(list.length).padStart(2, '0')}</p>
          <p className="mt-4 max-w-[26ch] text-[15px] leading-relaxed text-white/60">
            courses and programmes, {span}.
          </p>
        </FadeUp>
        <div className="flex flex-col gap-10">
          {years.map((y) => (
            <FadeUp key={y} className="grid gap-3 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6">
              <p className="font-mono text-[12.5px] tabular-nums text-lamp sm:pt-5">{y}</p>
              <ol className="divide-y divide-white/10 border-y border-white/10">
                {list
                  .filter((c) => c.date.endsWith(y))
                  .map((c) => (
                    <li key={c.title} className="flex items-center gap-4 py-4 md:gap-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
                        <img src={img(c.logo)} alt={c.issuer} loading="lazy" className="max-h-full max-w-full object-contain" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] leading-snug text-white/90">{c.title}</p>
                        <p className="mt-1 text-[13px] text-white/55">{c.issuer}</p>
                      </div>
                      <div className="shrink-0 text-right font-mono text-[12.5px] leading-relaxed text-white/45">
                        <p className="tabular-nums">{c.date.slice(0, 3)}</p>
                        {c.credential && <p className="normal-case text-white/35">id {c.credential}</p>}
                      </div>
                    </li>
                  ))}
              </ol>
            </FadeUp>
          ))}
        </div>
      </div>
    </div>
  )
}

function EducationCard({ item, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  return (
    <motion.article ref={ref} className="group relative" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <motion.span
        aria-hidden
        className="absolute -top-12 left-0 hidden size-2.5 -translate-y-1/2 rounded-full bg-lamp shadow-[0_0_12px_2px_rgba(246,165,58,0.6)] md:block"
        variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
        transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.4 + index * 0.3 }}
      />
      <motion.div
        className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0% round 12px)' }, show: { clipPath: 'inset(0% 0% 0% 0% round 12px)' } }}
        transition={{ duration: 1.3, ease: EASE_IN_OUT, delay: index * 0.15 }}
      >
        <motion.img
          src={img(item.image)}
          alt={item.school}
          loading="lazy"
          className="absolute inset-0 h-[124%] w-full -translate-y-[10%] object-cover transition-[filter,scale] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] [filter:grayscale(0.6)_brightness(0.7)] group-hover:scale-105 group-hover:[filter:grayscale(0)_brightness(0.9)]"
          style={{ y }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
        <motion.span
          className="absolute left-4 top-4 rounded-[4px] border border-white/20 bg-ink/85 px-2 py-1 font-mono text-[13px] tabular-nums text-white/90"
          variants={{ hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.9 + index * 0.15 }}
        >
          {item.years}
        </motion.span>
      </motion.div>
      <motion.div
        className="mt-6"
        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.5 + index * 0.15 }}
      >
        <p className="font-mono text-[13px] text-white/60">{item.degree}</p>
        <h3 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-tight transition-colors duration-500 group-hover:text-lamp">{item.field}</h3>
        <p className="mt-2 text-sm text-white/70">{item.school}</p>
      </motion.div>
    </motion.article>
  )
}

/* ============================== contact ============================== */

// Brand marks for the contact buttons, drawn as CSS masks so their colour can change on hover.
function MaskIcon({ src, className }) {
  return (
    <span
      aria-hidden
      className={clsx('block shrink-0', className)}
      style={{
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  )
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-7xl">
        <div className="relative z-10 grid gap-16 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
          <Eyebrow index="07">contact</Eyebrow>
          <FlipLetters text={C.contact.heading} highlight={['together']} className="mt-8 font-display text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[1] lg:text-[clamp(3.4rem,5vw,5rem)]" />
          <FadeUp delay={0.4} className="mt-8 max-w-xl">
            <p className="leading-relaxed text-white/75 md:text-lg">{C.contact.body}</p>
          </FadeUp>
          <FadeUp delay={0.6} className="mt-10 flex flex-wrap items-center gap-3">
            <a href={C.links.linkedin} target="_blank" rel="noreferrer" className={btnSolid}>
              <MaskIcon src={img('icon-linkedin.png')} className="size-4 bg-black" />
              <RollText text="linkedin" />
            </a>
          </FadeUp>
          </div>
          <FadeUp delay={0.3} className="lg:col-span-5 lg:pt-2">
            <WorkIndex compact />
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

/* ============================== footer ============================== */

export function IstClock() {
  const [time, setTime] = useState(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time ?? '—'} IST</span>
}

/** Full index of the work, numbered like a contents page. `compact` fits it into a narrow column. */
function WorkIndex({ onCase, compact, className }) {
  const home = (href) => (onCase ? `#${href.slice(1)}` : href)
  const jump = (href) => (onCase ? undefined : (e) => (e.preventDefault(), scrollToTarget(href)))
  const index = [
    ...C.work.caseStudies.projects.map((p) => ({
      title: p.title,
      kind: p.tags.join(' · '),
      year: caseStudies[p.slug]?.meta.find((m) => m.label === 'year')?.value.split(' ')[0],
      href: `#/work/${p.slug}`,
      slug: p.slug,
      tint: p.tint,
    })),
    { title: 'coca-cola ahm ’26', kind: 'campaign · communication design', year: '2026', href: home('#experience'), onClick: jump('#experience') },
    ...C.work.realWork.projects.map((p) => ({ title: p.title, kind: p.tags.join(' · '), href: p.href, external: true })),
  ]
  const ext = { target: '_blank', rel: 'noreferrer' }
  return (
    <div className={className}>
      <p className="flex items-baseline justify-between font-mono text-[12.5px] text-white/45">
        <span>index of work</span>
        <span>({String(index.length).padStart(2, '0')})</span>
      </p>
      <ol className="mt-4 border-t border-white/10">
        {index.map((it, i) => (
          <li key={it.title}>
            <a
              href={it.href}
              onClick={it.onClick}
              {...(it.external ? ext : {})}
              className={clsx(
                'group grid items-baseline gap-3 border-b border-white/10 transition-colors',
                compact
                  ? 'grid-cols-[2rem_1fr_auto_1rem] py-3.5 md:py-4'
                  : 'grid-cols-[2.25rem_1fr_auto] py-4 md:grid-cols-[2.5rem_1fr_14rem_3rem_1rem] md:py-5',
              )}
              style={it.tint ? { '--color-lamp': it.tint } : undefined}
            >
              <span className="font-mono text-[12.5px] text-white/35">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span
                  className={clsx(
                    'flex items-center gap-3 font-display leading-tight text-white transition-[color,transform] duration-500 group-hover:translate-x-1 group-hover:text-lamp',
                    compact ? 'text-[clamp(1.2rem,1.7vw,1.45rem)]' : 'text-[clamp(1.35rem,2.4vw,1.9rem)]',
                  )}
                >
                  {it.title}
                  {it.slug && <Mark slug={it.slug} color={it.tint} className="size-4 shrink-0" />}
                </span>
                {compact && <span className="mt-1 block truncate font-mono text-[12.5px] text-white/40">{it.kind}</span>}
              </span>
              {!compact && <span className="hidden font-mono text-[12.5px] text-white/45 md:block">{it.kind}</span>}
              <span className={clsx('font-mono text-[12.5px] text-white/35', !compact && 'md:text-right')}>{it.year ?? ''}</span>
              <span
                className={clsx(
                  'text-white/35 transition-[color,transform] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lamp',
                  !compact && 'hidden md:block',
                )}
              >
                {it.external ? '↗' : '→'}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Footer({ onCase }) {
  const wide = H.useWide()
  const home = (href) => (onCase ? `#${href.slice(1)}` : href)
  const jump = (href) => (onCase ? undefined : (e) => (e.preventDefault(), scrollToTarget(href)))
  const ext = { target: '_blank', rel: 'noreferrer' }
  const links = [
    ...C.nav.map((n) => ({ label: n.label, href: home(n.href), onClick: jump(n.href) })),
    { label: 'linkedin ↗', href: C.links.linkedin, external: true },
  ]

  return (
    <footer className="bg-char">
      {onCase && (
        <div className="border-t border-white/10 px-5 pb-10 pt-20 md:px-10 md:pt-28">
          <WorkIndex onCase className="mx-auto max-w-7xl" />
        </div>
      )}
      {/* a curtain: the page slides up and the footer is already there underneath, pinned in place */}
      <div className="relative h-[100svh]" style={{ clipPath: 'inset(0)' }}>
        <div className="relative -top-[100svh] h-[200svh]">
          <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-char text-sand">
            {/* texture: a dot grid and a huge, faint monogram */}
            <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(238,236,230,0.09)_1px,transparent_1.2px)] [background-size:22px_22px]" />
            <span
              aria-hidden
              className="pointer-events-none absolute -right-[6vw] top-[6vh] select-none font-logo text-[clamp(14rem,42vw,40rem)] leading-none text-sand/[0.045]">
              MD
            </span>

            <div className="relative z-10 mx-auto grid w-full max-w-[1400px] gap-8 px-5 pt-24 md:grid-cols-[1.2fr_1fr_auto] md:gap-10 md:px-10 md:pt-28">
              <div>
                <p className="font-mono text-[12.5px] text-sand/45">(let’s talk)</p>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-sand/70 md:text-base">open to product and communication design work — say hello.</p>
                <a
                  href={C.links.getInTouch}
                  {...ext}
                  className="group mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-sand px-6 font-mono text-[13px] text-char transition-colors hover:bg-ember hover:text-white">
                  get in touch <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
              <ul className="grid grid-cols-3 gap-x-4 gap-y-1 font-mono text-[13px] md:grid-cols-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} onClick={l.onClick} {...(l.external ? ext : {})} className="inline-block py-1.5 text-sand/70 transition-colors hover:text-ember">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex gap-8 font-mono text-[12.5px] md:flex-col md:gap-4 md:text-right">
                <p>
                  <span className="text-sand/40">local time</span>
                  <br />
                  <span className="text-sand/80">
                    <IstClock />
                  </span>
                </p>
                <p>
                  <span className="text-sand/40">status</span>
                  <br />
                  <span className="inline-flex items-center gap-2 text-sand/80">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-ember opacity-70" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-ember" />
                    </span>
                    available
                  </span>
                </p>
              </div>
            </div>

            {/* the name, set huge; the skills fall on top of it */}
            <p className="pointer-events-none relative z-0 mx-auto mt-auto w-full max-w-[1400px] px-5 pb-[84px] font-display text-[clamp(4.2rem,15vw,15rem)] font-medium leading-[0.86] tracking-[-0.06em] text-sand md:px-10 md:pb-24">
              mehul
              <br />
              dehury<span className="text-ember">.</span>
            </p>
            <PillPit className="absolute inset-0 z-20" floorGap={64} count={wide ? 16 : 10} />

            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-sand/10 bg-char/80 backdrop-blur-sm">
              <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 font-mono text-[12px] text-sand/50 md:px-10">
                <span>© {new Date().getFullYear()} mehul dehury</span>
                <span className="hidden md:inline">grab a skill and throw it</span>
                <button type="button" onClick={() => scrollToTarget(0)} aria-label="Back to top" className="group inline-flex h-11 items-center gap-2 hover:text-sand">
                  back to top <ArrowUp className="size-3.5 transition-transform duration-500 group-hover:-translate-y-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ============================== page ============================== */

/* ============================== routing ============================== */

const caseSlugFromHash = () => {
  const m = window.location.hash.match(/^#\/work\/([\w-]+)/)
  return m && (caseStudies[m[1]] || showcases[m[1]]) ? m[1] : null
}

/** Tiny hash router: `#/work/<slug>` shows a case study, any other hash is the home page (and scrolls to that section). */
// where the visitor was on the home page when they opened a project, so going back lands them there again
const homeSpot = { y: 0, hash: '' }
// the pages visited on this site, so back never leaves it
const trail = [''] // main.jsx always opens the site on the home page

/** Back to the previous page on this site, or to the work section when the project was opened from a link. */
export function goBack() {
  if (trail.length > 1) window.history.back()
  else window.location.hash = '#work'
}

/** Pinned to the corner of every project page, so the way back is there from any section. */
function FloatingBack() {
  const ready = useReady()
  return (
    <motion.button
      type="button"
      onClick={goBack}
      aria-label="back to the previous page"
      className="group fixed bottom-5 left-5 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-ink-3/90 pl-1.5 pr-1.5 font-mono text-[13px] text-white/85 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors hover:border-white/50 hover:text-white sm:pr-4 md:bottom-6 md:left-6"
      initial={{ opacity: 0, y: 16 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.6 }}
    >
      <span className="grid size-9 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:-translate-x-0.5">
        <ArrowLeft aria-hidden className="size-4" />
      </span>
      <span className="hidden sm:inline">back</span>
    </motion.button>
  )
}

function useCaseRoute() {
  const [slug, setSlug] = useState(caseSlugFromHash)
  const pendingAnchor = useRef(null)
  const current = useRef(slug)
  useEffect(() => {
    const onHash = (e) => {
      const next = caseSlugFromHash()
      const hash = window.location.hash
      const prev = current.current
      if (trail.length > 1 && trail[trail.length - 2] === hash) trail.pop()
      else trail.push(hash)
      if (!prev && next) {
        homeSpot.y = window.scrollY
        homeSpot.hash = e.oldURL ? new URL(e.oldURL).hash : ''
      }
      const backHome = prev && !next && (hash === homeSpot.hash || (!hash && !homeSpot.hash))
      pendingAnchor.current = next ? 'top' : backHome ? homeSpot.y : hash && hash !== '#top' ? hash : 'top'
      current.current = next
      setSlug(next)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    const target = pendingAnchor.current
    if (!target) return
    pendingAnchor.current = null
    // wait a frame so the new page is laid out before jumping
    requestAnimationFrame(() => jumpTo(target === 'top' ? 0 : target))
    // the home page grows as its images load, so settle the restored spot once more
    if (typeof target === 'number') setTimeout(() => jumpTo(target), 350)
  }, [slug])
  return slug
}

export default function App() {
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])
  const caseSlug = useCaseRoute()
  const caseIndex = caseSlug ? C.work.caseStudies.projects.findIndex((p) => p.slug === caseSlug) : -1
  // fetch the case study pages quietly once the home page has settled, so opening one is instant
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => {
      loadCaseStudy()
      loadShowcase()
    }, 2500)
    return () => clearTimeout(t)
  }, [ready])
  // the page behind overscroll matches the page: paper at home, ink on the project pages
  useEffect(() => {
    document.body.style.backgroundColor = caseSlug ? '#0d0d0d' : H.SAND
  }, [caseSlug])
  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <SmoothScroll />
        <Preloader onDone={onDone} />
        <Cursor />
        <ScrollProgress />
        <Header onCase={Boolean(caseSlug)} />
        <main key={caseSlug ?? 'home'} className={caseSlug ? 'bg-ink text-white' : 'bg-sand text-char'}>
          {caseSlug && showcases[caseSlug] ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <Showcase sc={showcases[caseSlug]} />
            </Suspense>
          ) : caseSlug ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <CaseStudy study={caseStudies[caseSlug]} index={caseIndex} total={C.work.caseStudies.projects.length} />
            </Suspense>
          ) : (
            <>
              <H.Hero />
              <Ecosystem />
              <H.Approach />
              <H.CaseStudies />
              <ClientStage />
              <H.Career />
              <H.Campaign />
              <H.Services />
              <H.Education />
              <H.Playground />
              <H.Contact />
            </>
          )}
        </main>
        {caseSlug && <FloatingBack key={`back-${caseSlug}`} />}
        {!caseSlug && <SectionRail />}
        <EasterEgg />
        <Footer onCase={Boolean(caseSlug)} />
      </ReadyContext.Provider>
    </MotionConfig>
  )
}
