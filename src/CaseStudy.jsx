import { useEffect, useMemo, useRef, useState } from 'react'
import { Mark, Motif, patternFor } from './Motifs.jsx'
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BookOpen,
  ChartPie,
  ChevronUp,
  CircleCheck,
  Compass,
  Eye,
  Flag,
  FlaskConical,
  Footprints,
  Lightbulb,
  ListChecks,
  MessageSquareQuote,
  Monitor,
  Network,
  Palette,
  PenTool,
  Route,
  Search,
  Smartphone,
  Sparkles,
  Target,
  TriangleAlert,
  UserRound,
  Users,
  LayoutGrid,
  Workflow,
  Wrench,
} from 'lucide-react'
import clsx from 'clsx'
import * as R from './Research.jsx'
import { work } from './content.js'
import { deepTone } from './Home.jsx'
import { ShowReel } from './ShowReel.jsx'
import UlluProduct from './UlluProduct.jsx'
import { BpPhone, FinalScreens, FlowScreens, JourneyBoards, ResearchBoards, UserFlow } from './BetterPlaceArt.jsx'
import {
  EASE_IN_OUT,
  EASE_OUT,
  Eyebrow,
  FadeUp,
  FlipLetters,
  Magnetic,
  RevealWords,
  RollText,
  ScrollWords,
  TiltCard,
  img,
  phoneClip,
  scrollToTarget,
  useReady,
} from './motion.jsx'

/* ============================== shared bits ============================== */

/** One icon per section label, so each section can be told apart at a glance. */
const LABEL_ICON = {
  overview: Eye,
  'the problem': TriangleAlert,
  goals: Target,
  research: Search,
  stakeholders: Users,
  'secondary research': BookOpen,
  'survey results': ChartPie,
  insights: Lightbulb,
  archetypes: UserRound,
  'business model': LayoutGrid,
  'information architecture': Network,
  'user flows': Workflow,
  'heuristic review': ListChecks,
  'the platform': Smartphone,
  'the brand': Sparkles,
  'the flow': Route,
  'design system': Palette,
  'final designs': Monitor,
  'before & after': ArrowLeftRight,
  'cognitive walkthrough': Footprints,
  reflection: MessageSquareQuote,
  'what we learned': Search,
  'journey map': Route,
  'the core tension': ArrowLeftRight,
  'pain points': TriangleAlert,
  'why these principles': Compass,
  'the check': ListChecks,
  'the impact': Sparkles,
  'research boards': LayoutGrid,
  'existing solutions': BookOpen,
  storyboard: PenTool,
  'app journey': Route,
  'user flow': Workflow,
  'final designs': Smartphone,
  accessibility: Eye,
}
const iconFor = (label) => LABEL_ICON[label] ?? Compass

function Section({ id, index, label, heading, sub, children, className }) {
  const Icon = label ? iconFor(label) : null
  return (
    <section id={id} className={clsx('px-5 py-16 md:px-10 md:py-32', className)}>
      <div className="mx-auto max-w-6xl">
        {(label || heading) && (
          <div className="grid gap-5 border-t border-white/15 pt-6 md:grid-cols-[13rem_1fr] md:gap-10">
            {label ? (
              <FadeUp>
                <p className="flex items-center gap-2 font-mono text-[12.5px] text-white/55">
                  <Icon aria-hidden className="size-3.5 text-lamp" strokeWidth={1.75} />
                  {index && <span className="tabular-nums text-lamp">({index})</span>}
                  {label}
                </p>
              </FadeUp>
            ) : (
              <span />
            )}
            <div className="max-w-4xl">
              {heading && <RevealWords text={heading} stagger={0.05} className="font-display text-[clamp(2.2rem,4.8vw,4.4rem)] leading-[1]" />}
              {sub && (
                <FadeUp delay={0.2}>
                  <p className="mt-5 max-w-xl font-mono text-[13.5px] leading-[1.75] text-white/70">{sub}</p>
                </FadeUp>
              )}
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

function CountUp({ value, decimals = 0, suffix = '', className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: EASE_OUT, onUpdate: setN })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref} className={clsx('tabular-nums', className)}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

/* ============================== hero ============================== */

const HERO_PHONES = [
  'left-0 top-[12%] w-[34%] -rotate-[10deg]',
  'left-1/2 top-0 z-10 w-[40%] -translate-x-1/2',
  'right-0 top-[12%] w-[34%] rotate-[10deg]',
]

/** One light browser window with a page inside it, as in the original cover. */
function CoverWindow({ study, page, aspect, children }) {
  return (
    <div className="overflow-hidden rounded-[10px] bg-[#F5F2EA] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] ring-1 ring-black/20">
      <div className="flex h-[clamp(14px,2.6vw,30px)] items-center gap-[clamp(3px,0.5vw,6px)] px-[clamp(6px,1.2vw,14px)]">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span key={c} className="size-[clamp(4px,0.75vw,9px)] shrink-0 rounded-full" style={{ background: c }} />
        ))}
        <span
          className="ml-[clamp(4px,1vw,12px)] h-[62%] min-w-0 flex-1 truncate rounded-[4px] bg-white px-2 text-[clamp(5px,0.85vw,11px)] leading-[1.9] text-[#5D6A63]"
          style={{ textTransform: 'none' }}
        >
          {study.domain}
          {page.path === '/' ? '' : page.path}
        </span>
      </div>
      <div className="relative overflow-hidden bg-[#0B2C1B]" style={{ aspectRatio: aspect }}>
        {children}
      </div>
    </div>
  )
}

/**
 * Premium Ullu's hero: three real pages in browser windows. On load the home page rises and the two
 * pages behind it slide out from under it; while you scroll, the windows spread and the home page
 * scrolls inside its window, so the cover reads as a working site rather than a flat picture.
 */
function CoverWindows({ study, play, progress }) {
  const reduce = useReducedMotion()
  const { front, left, right } = study.cover
  const spread = useTransform(progress, [0, 1], ['0%', reduce ? '0%' : '9%'])
  const spreadNeg = useTransform(spread, (v) => `-${v}`)
  const lift = useTransform(progress, [0, 1], ['0%', reduce ? '0%' : '-6%'])
  const pageScroll = useTransform(progress, [0, 0.9], ['0%', reduce ? '0%' : '-14%'])
  const ease = EASE_OUT
  const side = (dir, delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, x: `${dir * -38}%`, scale: 0.9, rotateY: dir * -10 },
    animate: play ? { opacity: 1, x: '0%', scale: 1, rotateY: dir * -10 } : {},
    transition: { duration: 1.5, ease, delay },
  })
  return (
    <div className="relative mx-auto aspect-[1200/800] w-full max-w-[760px] [perspective:1600px] md:-mr-4 md:w-[106%]">
      {/* soft floor shadow, as in the original cover */}
      <motion.span
        aria-hidden
        className="absolute inset-x-[18%] bottom-[2%] h-[10%] rounded-[50%] bg-black/60 blur-2xl"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.8 }}
      />
      {/* the two pages behind */}
      {[
        { page: left, dir: -1, pos: 'left-0', origin: 'origin-right', x: spreadNeg },
        { page: right, dir: 1, pos: 'right-0', origin: 'origin-left', x: spread },
      ].map(({ page, dir, pos, origin, x }) => (
        <motion.div key={page.image} className={clsx('absolute top-[19%] w-[44%]', pos)} style={{ x }}>
          <motion.div className={clsx('[transform-style:preserve-3d]', origin)} {...side(dir, 0.95)}>
            <CoverWindow study={study} page={page} aspect="10 / 11">
              <img src={img(page.image)} alt="" className="absolute inset-x-0 top-0 w-full" />
              <span aria-hidden className="absolute inset-0 bg-black/25" />
            </CoverWindow>
          </motion.div>
        </motion.div>
      ))}
      {/* the home page in front */}
      <motion.div className="absolute left-[15%] top-[2%] w-[70%]" style={{ y: lift }}>
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 90, scale: 0.94 }}
          animate={play ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.3, ease, delay: 0.5 }}
        >
          <CoverWindow study={study} page={front} aspect="16 / 10.4">
            <motion.img
              src={img(front.image)}
              alt={`${study.title} — home, product and hemp 101 pages`}
              className="absolute inset-x-0 top-0 w-full"
              style={{ y: pageScroll }}
            />
          </CoverWindow>
        </motion.div>
      </motion.div>
    </div>
  )
}

function CaseHero({ study, index, total }) {
  const ready = useReady()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const phonesY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const fan = useTransform(scrollYProgress, [0.2, 0.8], [0.92, 1.12])
  const glow = useTransform(scrollYProgress, [0, 1], [0.5, 1])
  const words = study.title.split(' ')
  return (
    <>
      {/* the paper cover: the same page as home, so the case study reads as its next sheet */}
      <section className="on-paper relative bg-sand px-5 pb-14 pt-28 text-char md:px-10 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            className="flex items-center justify-between gap-4 border-b border-char/20 pb-4 font-mono text-[12.5px] text-char/60"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <a href="#work" className="group inline-flex items-center gap-2 transition-colors hover:text-ember">
              <ArrowLeft className="size-3.5 transition-transform duration-500 group-hover:-translate-x-0.5" />
              all work
            </a>
            <span className="flex items-center gap-2.5">
              <span className="size-2 rounded-full" style={{ background: study.tint }} />
              case study {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </motion.div>
          <h1 className="mt-10 font-display text-[clamp(3.4rem,11vw,10.5rem)] font-medium leading-[0.9] tracking-[-0.06em] text-char md:mt-14">
            {words.map((w, i) => (
              <span key={i} className="-mb-[0.14em] mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-top last:mr-0">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={ready ? { y: 0 } : {}}
                  transition={{ duration: 1, ease: EASE_OUT, delay: 0.3 + i * 0.06 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            className="mt-10 grid gap-6 md:mt-12 md:grid-cols-[1fr_1.25fr] md:gap-16"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.6 }}
          >
            <p className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-tight">{study.tagline}</p>
            <p className="font-mono text-[13.5px] leading-[1.75] text-char/75">{study.intro}</p>
          </motion.div>
          <motion.dl
            className="mt-12 grid grid-cols-2 border-t border-char md:mt-16 md:grid-cols-5"
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.8 } } }}
          >
            {study.meta.map((m) => (
              <motion.div
                key={m.label}
                className="border-b border-char/15 py-4 pr-4 last:col-span-2 md:border-b-0 md:last:col-span-1"
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } } }}
              >
                <dt className="font-mono text-[12px] text-char/45">{m.label}</dt>
                <dd className="mt-1.5 text-[15px] leading-snug text-char">{m.value}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* then the project's own world, its screens on a dark sheet laid on the paper */}
      <div className="bg-sand px-2 md:px-4">
        <section ref={ref} className="keep-dark relative overflow-hidden rounded-[22px] bg-ink px-5 pb-20 pt-14 md:rounded-[28px] md:px-10 md:pb-28 md:pt-20">
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[30%] h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full"
            style={{ background: `radial-gradient(circle, ${study.tint}40, transparent 60%)`, opacity: glow }}
          />
          <Motif
            slug={study.slug}
            color={study.theme?.line ?? study.tint}
            className="pointer-events-none absolute left-1/2 top-1/2 w-[120vw] max-w-[980px] -translate-x-1/2 -translate-y-1/2 opacity-25"
          />
          <div className="relative mx-auto flex max-w-5xl justify-center">
        {study.cover ? (
          <CoverWindows study={study} play={ready} progress={scrollYProgress} />
        ) : study.codedHero ? (
        <motion.div className="relative mx-auto aspect-[1/0.95] w-[90%] max-w-[620px] sm:w-full" style={{ y: phonesY }}>
          {study.codedHero.map((screen, i) => (
            <motion.div
              key={screen}
              className={clsx('absolute', HERO_PHONES[i])}
              initial={{ opacity: 0, y: 120 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.5 + Math.abs(i - 1) * 0.15 }}
              style={i === 1 ? {} : { scale: fan }}
            >
              <BpPhone screen={screen} label={i === 1 ? `${study.title} app screens` : ''} />
            </motion.div>
          ))}
        </motion.div>
        ) : (
        <motion.div className="relative mx-auto aspect-[1/0.95] w-[90%] max-w-[620px] sm:w-full" style={{ y: phonesY }}>
          {study.hero.map((src, i) => (
            <motion.img
              key={src}
              src={img(src)}
              alt={i === 1 ? `${study.title} app screens` : ''}
              className={clsx('absolute drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]', HERO_PHONES[i])}
              initial={{ opacity: 0, y: 120, rotate: 0 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.5 + Math.abs(i - 1) * 0.15 }}
              style={{ ...phoneClip(src), ...(i === 1 ? {} : { scale: fan }) }}
            />
          ))}
        </motion.div>
        )}
          </div>
        </section>
      </div>
    </>
  )
}

/* ============================== at a glance & chapters ============================== */

// Rough reading time from every word the study holds.
const wordsOf = (v) =>
  typeof v === 'string'
    ? v.split(/\s+/).filter(Boolean).length
    : Array.isArray(v)
      ? v.reduce((t, x) => t + wordsOf(x), 0)
      : v && typeof v === 'object'
        ? Object.values(v).reduce((t, x) => t + wordsOf(x), 0)
        : 0
const readMinutes = (study) => Math.max(1, Math.round(wordsOf(study) / 200))

const walkthroughSteps = (study) => study.walkthrough?.tasks.flatMap((t) => t.steps) ?? []

/** The one-screen version of the story: problem, what was done, three numbers and the outcome. */
function Glance({ study, onJump, firstKey }) {
  const g = study.glance
  const steps = walkthroughSteps(study)
  const statText = (s) => (s.walkthrough ? `${countPass(steps, 'old')} → ${countPass(steps, 'new')}` : s.value)
  const pill = 'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm transition-colors duration-300'
  return (
    <section className="relative px-5 pb-24 md:px-8 md:pb-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Eyebrow icon={Compass}>at a glance</Eyebrow>
          <p className="font-mono text-[12.5px] text-white/50">one-minute skim · about {readMinutes(study)} min for the full story</p>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <FadeUp className="h-full min-w-0 lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-ink-3 p-7 md:p-10">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full blur-3xl"
                style={{ background: `${study.tint}2e` }}
              />
              <p className="relative text-[12.5px] uppercase tracking-[0.25em]" style={{ color: 'var(--tint)' }}>
                <TriangleAlert aria-hidden className="mr-2 inline-block size-3.5 -translate-y-px align-middle" strokeWidth={1.75} />
                the problem
              </p>
              <p className="relative mt-5 font-display text-[clamp(1.7rem,3.3vw,2.7rem)] leading-[1.12]">{g.problem}</p>
              <p className={clsx(capLabel, 'relative mt-10')}><Wrench aria-hidden className="mr-2 inline-block size-3.5 -translate-y-px align-middle" strokeWidth={1.75} />what I did</p>
              <ul className="relative mt-4 flex flex-wrap gap-2">
                {g.did.map((d) => (
                  <li key={d} className="rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/85">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {g.stats.map((s, i) => (
              <FadeUp key={s.label} delay={0.1 + i * 0.08} className="h-full min-w-0">
                <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-ink-3 p-6">
                  <span className="font-display text-[clamp(2.4rem,4vw,3.2rem)] leading-none tabular-nums" style={{ color: 'var(--tint)' }}>
                    {statText(s)}
                  </span>
                  <span className="text-sm leading-snug text-white/70">{s.label}</span>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp className="min-w-0 lg:col-span-3">
            <div
              className="flex flex-col gap-8 rounded-2xl p-7 md:flex-row md:items-center md:justify-between md:p-10"
              style={{ background: `linear-gradient(120deg, ${study.tint}2b, ${study.tint}0a)`, boxShadow: `inset 0 0 0 1px ${study.tint}45` }}
            >
              <div className="max-w-3xl">
                <p className="text-[12.5px] uppercase tracking-[0.25em]" style={{ color: 'var(--tint)' }}>
                  <Sparkles aria-hidden className="mr-2 inline-block size-3.5 -translate-y-px align-middle" strokeWidth={1.75} />
                  what changed
                </p>
                <p className="mt-3 font-display text-2xl leading-snug md:text-3xl">{g.outcome}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <button type="button" onClick={() => onJump('screens')} className={clsx(pill, 'bg-white font-semibold text-black hover:bg-white/85')}>
                  see the final designs
                  <ArrowDown className="size-4" />
                </button>
                <button type="button" onClick={() => onJump(firstKey)} className={clsx(pill, 'border border-white/25 text-white hover:border-white/60')}>
                  read the full story
                </button>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

const PROCESS_ICON = { search: Search, target: Target, lightbulb: Lightbulb, pen: PenTool, flask: FlaskConical, quote: MessageSquareQuote }

/** The design process as one row of stages: icon, what I did there, and the sections that tell it. */
/**
 * The design process as a stepper: the stages run down one side as a timeline, and the chosen one
 * opens large beside it with what was done and where to read about it. It steps on by itself while
 * on screen; hover, click or the arrow keys take over.
 */
function Process({ study, onJump, labelOf }) {
  const stages = study.process
  const coreAt = Math.max(0, stages.findIndex((s) => s.core))
  const [at, setAt] = useState(coreAt)
  const [hold, setHold] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()
  const playing = inView && !hold && !reduce
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setAt((a) => (a + 1) % stages.length), 5200)
    return () => clearTimeout(t)
  }, [playing, at, stages.length])
  const list = useRef(null)
  // on phones the stages are a sideways row: keep the chosen one in view
  useEffect(() => {
    const el = list.current
    const li = el?.children[at]
    if (!el || !li || el.scrollWidth <= el.clientWidth) return
    el.scrollTo({ left: el.scrollLeft + li.getBoundingClientRect().left - el.getBoundingClientRect().left - 20, behavior: 'smooth' })
  }, [at])
  const s = stages[at]
  const Icon = PROCESS_ICON[s.icon] ?? Compass
  const keys = s.keys.filter((k) => study[k])
  const core = stages[coreAt]
  const pick = (i) => {
    setAt(i)
    setHold(true)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick((at + 1) % stages.length) }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick((at - 1 + stages.length) % stages.length) }
  }
  return (
    <section ref={ref} className="relative px-5 pb-24 md:px-8 md:pb-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow icon={Workflow}>design process</Eyebrow>
        <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.035em]">
          {stages.length} stages. the heart of it: <span style={{ color: 'var(--tint)' }}>{core.title ?? core.stage}</span>.
        </h2>

        <div
          className="mt-8 grid gap-4 md:mt-14 md:gap-5 lg:grid-cols-[minmax(0,19rem)_1fr] lg:gap-8"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
          onPointerLeave={() => setHold(false)}
        >
          {/* the timeline */}
          <ol
            ref={list}
            role="tablist"
            aria-label="design process stages"
            onKeyDown={onKey}
            className="-mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {stages.map((st, i) => {
              const on = i === at
              return (
                <li key={st.stage} className="relative shrink-0 snap-start lg:shrink">
                  {/* the thread between stages */}
                  {i < stages.length - 1 && (
                    <span aria-hidden className="absolute left-[1.35rem] top-11 hidden h-[calc(100%-2.75rem+0.25rem)] w-px bg-white/15 lg:block">
                      <motion.span
                        className="absolute inset-x-0 top-0 block"
                        style={{ background: 'var(--tint)' }}
                        initial={false}
                        animate={{ height: i < at ? '100%' : '0%' }}
                        transition={{ duration: 0.5 }}
                      />
                    </span>
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => pick(i)}
                    onMouseEnter={() => setAt(i)}
                    className={clsx(
                      'group flex w-full items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-left transition-colors duration-300 lg:gap-3 lg:rounded-2xl lg:py-3 lg:pl-2 lg:pr-3',
                      on ? 'bg-ink-3' : 'hover:bg-white/[0.04]',
                    )}
                    style={on ? { boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--tint) 45%, transparent)' } : undefined}
                  >
                    <span
                      className="relative grid size-7 shrink-0 place-items-center rounded-full font-mono text-[11px] transition-colors duration-300 lg:size-9 lg:text-[12px]"
                      style={
                        on || i < at
                          ? { background: 'var(--tint)', color: '#fff' }
                          : { boxShadow: 'inset 0 0 0 1px rgba(127,127,127,.35)' }
                      }
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 lg:block">{st.stage}</span>
                      <span className={clsx('block whitespace-nowrap font-display text-[15px] leading-tight lg:whitespace-normal lg:text-lg', on ? 'text-white' : 'text-white/70')}>
                        {st.title ?? st.stage}
                      </span>
                    </span>
                    {st.core && (
                      <Sparkles aria-hidden className="ml-auto hidden size-3.5 shrink-0 lg:block" style={{ color: 'var(--tint)' }} strokeWidth={2} />
                    )}
                  </button>
                </li>
              )
            })}
          </ol>

          {/* the chosen stage */}
          <div
            role="tabpanel"
            className="relative overflow-hidden rounded-2xl border border-white/10 p-5 md:min-h-[26rem] md:rounded-3xl md:p-10"
            style={{ background: `radial-gradient(120% 90% at 100% 0%, ${study.tint}26, transparent 60%), var(--color-ink-3)` }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={at}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full flex-col"
              >
                {/* the big stage number sits behind */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-1 -top-5 select-none font-display text-[6.5rem] md:-right-2 md:text-[clamp(8rem,18vw,14rem)] font-medium leading-none tracking-[-0.06em] md:-top-12"
                  style={{ color: 'transparent', WebkitTextStroke: `1.5px color-mix(in srgb, ${study.tint} 40%, transparent)` }}
                >
                  {String(at + 1).padStart(2, '0')}
                </span>
                <span
                  className="relative grid size-11 place-items-center rounded-xl md:size-16 md:rounded-2xl"
                  style={{ background: 'var(--tint)', boxShadow: '0 10px 24px -10px var(--tint)' }}
                >
                  <Icon aria-hidden className="size-5 md:size-8" style={{ color: '#fff' }} strokeWidth={2} />
                </span>
                <p className="relative mt-5 font-mono text-[11px] uppercase tracking-[0.16em] md:mt-6 md:text-[12px] md:tracking-[0.2em]" style={{ color: 'var(--tint)' }}>
                  step {String(at + 1).padStart(2, '0')} of {String(stages.length).padStart(2, '0')} · {s.stage}
                  {s.core && ' · core of this study'}
                </p>
                <h3 className="relative mt-2 font-display text-[clamp(1.9rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-white">
                  {s.title ?? s.stage}
                </h3>
                <p className="relative mt-3 max-w-[38ch] text-[clamp(1rem,1.6vw,1.3rem)] leading-[1.55] text-white/75 md:mt-5">{s.did}</p>
                {keys.length > 0 && (
                  <div className="relative mt-auto pt-6 md:pt-8">
                    <p className="font-mono text-[11.5px] text-white/50">read more in</p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {keys.map((k) => (
                        <li key={k}>
                          <button
                            type="button"
                            onClick={() => onJump(k)}
                            className="group/chip inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[12.5px] md:px-3.5 md:text-[13px] text-white/75 transition-colors duration-300 hover:text-white"
                            style={{ '--tw-ring-color': 'var(--tint)' }}
                          >
                            {labelOf(k)}
                            <ArrowUpRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover/chip:-translate-y-0.5 group-hover/chip:translate-x-0.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            {/* time until the next stage */}
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
              <motion.span
                key={`${at}-${playing}`}
                className="absolute inset-y-0 left-0 block"
                style={{ background: 'var(--tint)' }}
                initial={{ width: '0%' }}
                animate={{ width: playing ? '100%' : '0%' }}
                transition={{ duration: playing ? 5.2 : 0.2, ease: 'linear' }}
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The acts the sections are grouped into. Facts come from the study's own data. */
const CHAPTERS = [
  {
    key: 'brief',
    icon: Flag,
    title: 'the brief',
    teaser: 'what was broken, and for whom.',
    keys: ['overview', 'problem', 'goals'],
    facts: (s) => [s.problem && { value: s.problem.journey.length, label: 'pain points' }, s.goals && { value: s.goals.items.length, label: 'goals' }],
  },
  {
    key: 'research',
    icon: Search,
    title: 'the research',
    teaser: 'what we asked, who we heard and what it told us.',
    keys: ['method', 'stakeholders', 'landscape', 'survey', 'boards', 'existing', 'answers', 'insights', 'archetypes', 'journeyMap', 'tension', 'canvas', 'audit', 'pains', 'principles'],
    facts: (s) => s.method?.stats ?? [],
  },
  {
    key: 'design',
    icon: PenTool,
    title: 'the design',
    teaser: 'how the findings became structure, flows and screens.',
    keys: ['ia', 'userFlows', 'whyApp', 'storyboard', 'flow', 'appJourney', 'flowMap', 'wireframes', 'moreScreens', 'a11y', 'system', 'screens', 'liveProduct'],
    facts: (s) => [
      s.userFlows && { value: s.userFlows.items.length, label: 'user flows' },
      s.flow && { value: s.flow.steps.length, label: 'steps in the flow' },
      s.system?.components && { value: s.system.components.length, label: 'components' },
      s.screens && { value: s.screens.items.length + (s.screens.supporting?.items.length ?? 0), label: 'screens shown' },
    ],
  },
  {
    key: 'proof',
    icon: FlaskConical,
    title: 'putting it to the test',
    teaser: 'the redesign against the live app, one task at a time.',
    keys: ['compare', 'walkthrough'],
    facts: (s) => {
      const steps = walkthroughSteps(s)
      return [
        s.compare && { value: s.compare.items.length, label: 'before & after pairs' },
        s.walkthrough && { value: s.walkthrough.tasks.length, label: 'tasks walked through' },
        s.walkthrough && { value: `${countPass(steps, 'old')} → ${countPass(steps, 'new')}`, label: 'checks passed, old → new' },
      ]
    },
  },
  {
    key: 'takeaway',
    icon: MessageSquareQuote,
    title: 'the takeaway',
    teaser: 'what the design answers, what I learned, and what I’d do next.',
    keys: ['coverage', 'impact', 'reflection'],
    facts: (s) => [s.reflection && { value: s.reflection.next.length, label: 'next steps' }],
  },
]
const chapterOf = (key) => CHAPTERS.find((c) => c.keys.includes(key))

/** A full-width pause between acts: chapter number, title, a few numbers and its sections. */
function ChapterBreak({ chapter, n, total, items, study, onJump }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const facts = chapter.facts(study).filter(Boolean)
  const Icon = chapter.icon
  return (
    <section ref={ref} className="keep-dark relative mx-2 my-2 overflow-hidden rounded-[22px] px-5 py-20 text-white md:mx-4 md:my-4 md:rounded-[28px] md:px-10 md:py-28"
      style={{ background: deepTone(study.tint) }}>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.2em] right-[-0.04em] select-none font-display text-[clamp(11rem,34vw,30rem)] leading-none text-transparent"
        style={{ x, WebkitTextStroke: `1.5px ${study.tint}`, opacity: 0.45 }}
      >
        {n}
      </motion.span>
      <div className="relative mx-auto max-w-6xl">
        <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[12.5px] text-white/60">
          <span className="flex items-center gap-2">
            {Icon && <Icon aria-hidden className="size-3.5" strokeWidth={1.75} />}
            chapter {n} <span className="text-white/60">/ {total}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full" style={{ background: study.tint }} />
            {study.title}
          </span>
        </div>
        <RevealWords text={chapter.title} stagger={0.06} className="mt-10 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.92]" />
        <FadeUp delay={0.15}>
          <p className="mt-6 max-w-xl font-mono text-[13.5px] leading-[1.75] text-white/75">{study.chapters?.[chapter.key] ?? chapter.teaser}</p>
        </FadeUp>
        {facts.length > 0 && (
          <FadeUp delay={0.2}>
            <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
              {facts.map((f) => (
                <div key={f.label} className="border-t border-white/40 pt-3">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-5xl leading-none text-white md:text-6xl">
                    {typeof f.value === 'number' ? <CountUp value={f.value} /> : f.value}
                  </dd>
                  <p className="mt-2 font-mono text-[12.5px] text-white/55">{f.label}</p>
                </div>
              ))}
            </dl>
          </FadeUp>
        )}
        <FadeUp delay={0.25}>
          <ol className="mt-12 flex flex-wrap gap-2">
            {items.map((it) => (
              <li key={it.key}>
                <button
                  type="button"
                  onClick={() => onJump(it.key)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-mono text-[12.5px] text-white/85 transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  <span className="tabular-nums opacity-75">{it.n}</span>
                  {it.label}
                </button>
              </li>
            ))}
          </ol>
        </FadeUp>
      </div>
    </section>
  )
}

/* ============================== overview & problem ============================== */

function Overview({ study, n }) {
  const o = study.overview
  return (
    <Section index={n} label="overview">
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
        <ScrollWords
          text={o.heading}
          highlight={o.highlight ?? ['middleman']}
          className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05]"
        />
        <div className="space-y-6 md:pt-3">
          {o.body.map((p, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <p className="leading-relaxed text-white/80 md:text-lg">{p}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Problem({ study, n }) {
  const p = study.problem
  return (
    <Section index={n} label="the problem" heading={p.heading} sub={p.sub} className="bg-ink-2">
      <motion.ol
        className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
      >
        {p.journey.map((j, i) => (
          <motion.li
            key={j.step}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8"
            variants={{ hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } } }}
          >
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              style={{ background: study.tint }}
            />
            <div className="flex items-baseline justify-between">
              <span className="font-display text-4xl tabular-nums text-white/25 transition-colors duration-500 group-hover:text-white/60">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex items-center gap-1.5 text-[12.5px] uppercase tracking-[0.25em] text-white/45"><TriangleAlert aria-hidden className="size-3.5" strokeWidth={1.75} />pain point</span>
            </div>
            <h3 className="mt-8 font-display text-2xl md:text-3xl">{j.step}</h3>
            <p className="mt-3 leading-relaxed text-white/70">{j.pain}</p>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  )
}

function Goals({ study, n }) {
  const g = study.goals
  return (
    <Section index={n} label="goals" heading={g.heading}>
      <ul className="mt-14 grid gap-4 md:grid-cols-6">
        {g.items.map((item, i) => (
          <li key={item.title} className={clsx(i < 2 ? 'md:col-span-3' : 'md:col-span-2')}>
            <FadeUp delay={(i % 3) * 0.1} className="h-full">
              <TiltCard className="h-full rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8">
                <span className="text-[13px] uppercase tracking-[0.3em]" style={{ color: 'var(--tint)' }}>
                  <Target aria-hidden className="mr-2 inline-block size-3.5 -translate-y-px align-middle" strokeWidth={1.75} />
                  goal {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 font-display text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{item.body}</p>
              </TiltCard>
            </FadeUp>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ============================== research ============================== */

function Method({ study, n }) {
  const m = study.method
  return (
    <Section index={n} label="research" heading={m.heading} className="bg-ink-2">
      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <div>
          <FadeUp>
            <p className="leading-relaxed text-white/80 md:text-lg">{m.body}</p>
          </FadeUp>
          <ol className="mt-8 space-y-4">
            {m.questions.map((q, i) => (
              <FadeUp key={q} delay={i * 0.08}>
                <li className="flex gap-4 border-t border-white/10 pt-4">
                  <span className="font-display text-lg tabular-nums" style={{ color: 'var(--tint)' }}>
                    q{i + 1}
                  </span>
                  <span className="text-white/85">{q}</span>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-3 gap-2 self-start md:gap-4">
          {m.stats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.12}>
              <div className="flex aspect-[3/4] flex-col items-start justify-between rounded-xl border border-white/10 bg-ink-3 p-3.5 md:p-6">
                <CountUp value={s.value} className="font-display text-[2.6rem] leading-none md:text-[clamp(2.6rem,6vw,5rem)]" />
                <span className="text-[12.5px] leading-snug text-white/65 md:text-sm">{s.label}</span>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Stakeholders({ study, n }) {
  const s = study.stakeholders
  return (
    <Section index={n} label="stakeholders" heading={s.heading} sub={s.sub}>
      <ul className="mt-14 border-b border-white/10">
        {s.groups.map((g, i) => (
          <motion.li
            key={g.name}
            className="group relative grid gap-3 overflow-hidden border-t border-white/10 py-6 md:grid-cols-[80px_1fr_1.2fr] md:items-center md:gap-8 md:py-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.04 }}
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
              style={{ background: `${study.tint}1f` }}
            />
            <span className="font-display text-lg tabular-nums text-white/40">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-display text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{g.name}</h3>
            <p className="text-white/70">{g.need}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

const DONUT_TONES = ['#c0793a', '#e9b77c', '#7d4a2a', '#4a2c1c']
const tonesOf = (study) => study.tones ?? DONUT_TONES

function Donut({ chart, delay, tones = DONUT_TONES }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const lead = chart.data[0]
  let offset = 0
  return (
    <div ref={ref} className="flex h-full flex-col rounded-xl border border-white/10 bg-ink-3 p-6 md:p-7">
      <h3 className="min-h-[3.5rem] font-display text-xl leading-tight">{chart.title}</h3>
      <div className="relative mx-auto my-6 w-[70%] max-w-[200px]">
        <svg viewBox="0 0 120 120" className="-rotate-90">
          <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
          {chart.data.map((d, i) => {
            const start = offset
            offset += d.value
            return (
              <motion.circle
                key={d.label}
                cx="60"
                cy="60"
                r="46"
                fill="none"
                pathLength="100"
                stroke={tones[i]}
                strokeWidth="16"
                strokeDashoffset={-start}
                initial={{ strokeDasharray: '0 100' }}
                animate={inView ? { strokeDasharray: `${Math.max(d.value - 0.6, 0.4)} ${100 - d.value + 0.6}` } : {}}
                transition={{ duration: 1.2, ease: EASE_IN_OUT, delay: delay + 0.2 + i * 0.15 }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <CountUp value={lead.value} decimals={lead.value % 1 ? 1 : 0} suffix="%" className="font-display text-3xl md:text-4xl" />
            <div className="mt-1 text-[11.5px] uppercase tracking-[0.2em] text-white/55">{lead.label}</div>
          </div>
        </div>
      </div>
      <ul className="mt-auto space-y-2 text-sm">
        {chart.data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-3">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: tones[i] }} />
            <span className="flex-1 text-white/75">{d.label}</span>
            <span className="tabular-nums text-white">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Survey({ study, n }) {
  const s = study.survey
  return (
    <Section index={n} label="survey results" heading={s.heading} sub={s.sub} className="bg-ink-2">
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.charts.map((c, i) => (
          <FadeUp key={c.title} delay={(i % 3) * 0.1} amount={0.2} className="h-full">
            <Donut chart={c} delay={(i % 3) * 0.1} tones={tonesOf(study)} />
          </FadeUp>
        ))}
      </div>
      {s.note && <p className="mt-10 max-w-3xl border-t border-white/10 pt-6 text-sm text-white/50">{s.note}</p>}
    </Section>
  )
}

function Insights({ study, n }) {
  const s = study.insights
  return (
    <Section index={n} label="insights" heading={s.heading} sub={s.sub}>
      <div className="mt-14 hidden grid-cols-[150px_1fr_1fr_1fr] gap-8 border-b border-white/10 pb-4 text-[12.5px] uppercase tracking-[0.25em] text-white/50 md:grid">
        {[
          [ChartPie, 'signal'],
          [Search, 'finding'],
          [Lightbulb, 'what it means'],
          [PenTool, 'design decision'],
        ].map(([I, t]) => (
          <span key={t} className="flex items-center gap-2">
            <I aria-hidden className="size-3.5" strokeWidth={1.75} />
            {t}
          </span>
        ))}
      </div>
      <ul className="mt-6 md:mt-0">
        {s.rows.map((r, i) => (
          <motion.li
            key={r.finding}
            className="group grid gap-3 border-b border-white/10 py-8 md:grid-cols-[150px_1fr_1fr_1fr] md:gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: (i % 2) * 0.05 }}
          >
            <span className="font-display text-5xl leading-none transition-transform duration-500 group-hover:-translate-y-1" style={{ color: 'var(--tint)' }}>
              {r.stat}
            </span>
            <p className="font-display text-xl leading-snug md:text-2xl">{r.finding}</p>
            <p className="grid grid-cols-[3.25rem_minmax(0,1fr)] leading-relaxed text-white/70 md:block">
              <span className="pt-[0.3em] text-[12.5px] uppercase tracking-[0.2em] text-white/45 md:hidden">means</span>
              <span>{r.meaning}</span>
            </p>
            <p className="grid grid-cols-[3.25rem_minmax(0,1fr)] leading-relaxed text-white md:block">
              <span className="pt-[0.3em] text-[12.5px] uppercase tracking-[0.2em] text-white/45 md:hidden">so</span>
              <span>{r.decision}</span>
            </p>
          </motion.li>
        ))}
      </ul>
      {s.note && <p className="mt-10 max-w-3xl text-sm text-white/50">{s.note}</p>}
    </Section>
  )
}

function Archetypes({ study, n }) {
  const a = study.archetypes
  return (
    <Section index={n} label="archetypes" heading={a.heading} sub={a.sub} className="bg-ink-2">
      <div className={clsx('mt-14 grid gap-4', a.items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
        {a.items.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.12} className="h-full">
            <TiltCard className="flex h-full flex-col rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8">
              <span className="font-display text-6xl leading-none tabular-nums" style={{ color: deepTone(tonesOf(study)[i], 0.32) }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 font-display text-3xl">{p.name}</h3>
              <p className="mt-1 text-[13px] uppercase tracking-[0.2em] text-white/50">{p.from}</p>
              <dl className="mt-8 space-y-5 text-sm leading-relaxed">
                {[
                  ['goal', p.goal, Target],
                  ['friction', p.friction, TriangleAlert],
                  [a.answerLabel ?? 'how the app answers', p.answer, CircleCheck],
                ].map(([k, v, I]) => (
                  <div key={k}>
                    <dt className="flex items-center gap-1.5 text-[12.5px] uppercase tracking-[0.25em]" style={{ color: 'var(--tint)' }}>
                      <I aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />
                      {k}
                    </dt>
                    <dd className="mt-1 text-white/80">{v}</dd>
                  </div>
                ))}
              </dl>
            </TiltCard>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

function WhyApp({ study, n }) {
  const w = study.whyApp
  return (
    <section className="overflow-hidden py-24 md:py-36">
      <div className="px-5 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Eyebrow index={n} icon={iconFor(w.label ?? 'the platform')}>{w.label ?? 'the platform'}</Eyebrow>
        </div>
      </div>
      <div className="px-5 md:px-8">
        <div className="mx-auto mt-12 max-w-6xl">
          <ScrollWords
            text={w.body}
            highlight={w.highlight ?? ['mobile', 'app']}
            className="max-w-4xl font-display text-[clamp(1.6rem,3.2vw,2.8rem)] leading-[1.2]"
          />
        </div>
      </div>
    </section>
  )
}

/* ============================== design ============================== */

function Flow({ study, n }) {
  const f = study.flow
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section className="bg-ink-2 px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <Eyebrow index={n} icon={Route}>the flow</Eyebrow>
          <RevealWords text={f.heading} className="mt-6 font-display text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1]" />
          <FadeUp delay={0.2}>
            <p className="mt-6 max-w-sm text-white/75">{f.sub}</p>
          </FadeUp>
        </div>
        <ol ref={ref} className="relative pl-10 md:pl-14">
          <span aria-hidden className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10 md:left-[15px]" />
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top md:left-[15px]"
            style={{ scaleY: line, background: study.tint }}
          />
          {f.steps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative pb-16 last:pb-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease: EASE_OUT }}
            >
                <span
                  className="absolute -left-10 top-1 grid size-6 place-items-center rounded-full border text-[10px] tabular-nums md:-left-14 md:size-8 md:text-xs"
                  style={{ borderColor: study.tint, background: 'var(--color-ink-2)', color: 'var(--tint)' }}
                >
                  {i + 1}
                </span>
                <h3 className="font-display text-3xl md:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/70">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const WEIGHT_NAME = { 300: 'light', 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold' }

/** WCAG relative luminance and contrast ratio, from hex. */
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const grade = (r) => (r >= 7 ? 'aaa' : r >= 4.5 ? 'aa' : r >= 3 ? 'aa large' : 'fails')

/** Specimen size: the real size on wide screens, scaled down on small ones but never below 16px (or its own size). */
const specimenSize = (px) => `clamp(${Math.min(px, 16)}px, ${px * 0.5}px + ${(px * 0.04).toFixed(2)}vw, ${px}px)`

const cardCls = 'h-full min-w-0 rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8'
const capLabel = 'text-[12.5px] uppercase tracking-[0.25em] text-white/50'
const asDesigned = { textTransform: 'none' }

/** Hides the long reference part of the specification behind one button. */
function SpecDisclosure({ study, summary, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-6 rounded-xl border border-dashed border-white/20 px-6 py-5 text-left transition-colors hover:border-white/45 md:px-8"
      >
        <span>
          <span className="block font-display text-xl md:text-2xl">{open ? 'hide the full specification' : 'see the full specification'}</span>
          <span className="mt-1 block text-sm text-white/55">{summary}</span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 transition-transform duration-500" style={{ color: 'var(--tint)', transform: open ? 'rotate(180deg)' : 'none' }}>
          <ArrowDown className="size-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="spec"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function System({ study, n }) {
  const s = study.system
  const groups = [...new Set(s.colors.map((c) => c.group))]
  return (
    <Section index={n} label="design system" heading={s.heading} sub={s.sub}>
      {/* typefaces */}
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {s.typefaces.map((f, i) => (
          <FadeUp key={f.name} delay={i * 0.1} className="h-full min-w-0">
            <div className={clsx(cardCls, 'flex flex-col')}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className={capLabel}>typeface {String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-3 text-[clamp(1.8rem,6vw,2.6rem)] leading-tight" style={{ ...asDesigned, fontFamily: f.family, fontWeight: f.weight, fontStyle: f.italic ? 'italic' : 'normal' }}>
                    {f.name}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{f.role}</p>
                </div>
                <span
                  aria-hidden
                  className="shrink-0 text-[clamp(3.6rem,11vw,6rem)] leading-none"
                  style={{ ...asDesigned, fontFamily: f.family, fontWeight: f.weight, fontStyle: f.italic ? 'italic' : 'normal', color: 'var(--tint)' }}
                >
                  {f.sample ?? 'Aa'}
                </span>
              </div>
              <p className="mt-8 truncate text-lg text-white/70" style={{ ...asDesigned, fontFamily: f.family }}>
                {f.sample ? 'अ आ इ ई उ ऊ क ख ग घ ० १ २ ३' : 'Aa Bb Cc Dd Ee Ff Gg 0123456789 ₹'}
              </p>
              <p className="mt-auto border-t border-white/10 pt-4 font-mono text-[12.5px] text-white/50">{f.styles}</p>
            </div>
          </FadeUp>
        ))}
      </div>

      {/* colour and contrast */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <FadeUp className="h-full min-w-0">
          <div className={cardCls}>
            <p className={capLabel}>colour</p>
            <div className="mt-6 space-y-7">
              {groups.map((g) => (
                <div key={g}>
                  <p className="text-xs text-white/55">{g}</p>
                  <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {s.colors
                      .filter((c) => c.group === g)
                      .map((c) => (
                        <li key={c.hex + c.name} className="group min-w-0">
                          <span
                            className="grid aspect-[4/3] place-items-center rounded-lg border border-white/15 text-sm font-semibold transition-transform duration-500 group-hover:-translate-y-1"
                            style={{ background: c.hex, color: c.ink }}
                          >
                            {c.ink ? <span style={asDesigned}>Aa</span> : null}
                          </span>
                          <span className="mt-2 block truncate text-sm text-white">{c.name}</span>
                          <span className="block font-mono text-[12.5px] text-white/50">{c.hex.toLowerCase()}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
        <FadeUp delay={0.1} className="h-full min-w-0">
          <div className={clsx(cardCls, 'flex flex-col')}>
            <p className={capLabel}>contrast · wcag 2.2</p>
            <ul className="mt-6 space-y-3">
              {s.contrast.map((c) => {
                const r = contrast(c.fg, c.bg)
                return (
                  <li key={c.label} className="flex items-center gap-4 rounded-lg px-4 py-3" style={{ background: c.bg, color: c.fg }}>
                    <span className="text-2xl font-semibold leading-none" style={asDesigned}>
                      Aa
                    </span>
                    <span className="min-w-0 flex-1 text-sm leading-tight">{c.label}</span>
                    <span className="shrink-0 font-mono text-[13px]">
                      {r.toFixed(1)}:1 · {grade(r)}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="mt-auto pt-6 text-xs leading-relaxed text-white/45">ratios worked out from the hex values; aa needs 4.5:1 for body text, 3:1 for large text.</p>
          </div>
        </FadeUp>
      </div>

      {/* the full specification, one tap away so the page doesn't drown in tokens */}
      <SpecDisclosure study={study} summary={`${s.type.length} type styles${s.spacing ? ', spacing' : ''}${s.radius ? ', radii' : ''}${s.components ? ` and ${s.components.length} components` : ''}`}>
      {/* type scale: every style, set in its real size, weight and line height */}
      <FadeUp amount={0.05}>
        <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-ink-3">
          <div className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:px-8">
            <p className={capLabel}>type scale</p>
            <p className="font-mono text-[12.5px] text-white/50">{s.type.length} styles · size / line height in px</p>
          </div>
          <ul>
            {s.type.map((t) => (
              <li key={t.token} className="grid min-w-0 gap-2 border-t border-white/10 px-6 py-5 md:grid-cols-[220px_minmax(0,1fr)] md:items-center md:gap-8 md:px-8">
                <div className="min-w-0">
                  <p className="text-sm text-white">{t.token}</p>
                  <p className="mt-1 font-mono text-[12.5px] text-white/50">
                    {t.size}
                    {t.line ? ` / ${t.line}` : ''} · {WEIGHT_NAME[t.weight]}
                    {t.tracking ? ` · +${t.tracking}` : ''}
                  </p>
                </div>
                <p
                  className="min-w-0 text-balance break-words text-white md:truncate"
                  style={{
                    fontFamily: t.family,
                    fontWeight: t.weight,
                    fontSize: specimenSize(t.size),
                    lineHeight: t.line ? t.line / t.size : 1.25,
                    letterSpacing: t.tracking,
                    textTransform: t.upper ? 'uppercase' : 'none',
                  }}
                >
                  {t.sample}
                  {t.italicTail && <em className="italic"> {t.italicTail}</em>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </FadeUp>

      {/* tokens and components */}
      {(s.spacing || s.radius || s.targets || s.components) && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {s.spacing && (
            <FadeUp className="h-full min-w-0">
              <div className={cardCls}>
                <p className={capLabel}>spacing · 4px grid</p>
                <ul className="mt-6 space-y-2.5">
                  {s.spacing.map((x) => (
                    <li key={x.name} className="flex items-center gap-4">
                      <span className="w-10 font-mono text-[12.5px] text-white/55">{x.name}</span>
                      <span className="h-3 rounded-sm" style={{ width: x.value * 4, background: study.tint }} />
                      <span className="font-mono text-[12.5px] text-white/70">{x.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          )}
          {(s.radius || s.targets) && (
            <FadeUp delay={0.1} className="h-full min-w-0">
              <div className={clsx(cardCls, 'space-y-8')}>
                {s.radius && (
                  <div>
                    <p className={capLabel}>corner radius</p>
                    <ul className="mt-6 grid grid-cols-4 gap-3 sm:flex sm:flex-wrap sm:gap-5">
                      {s.radius.map((x) => (
                        <li key={x.name} className="min-w-0 text-center">
                          <span className="mx-auto block size-12 border-2 border-b-0 border-r-0 sm:size-14" style={{ borderColor: study.tint, borderTopLeftRadius: Math.min(x.value, 56) }} />
                          <span className="mt-2 block font-mono text-[12.5px] text-white/70">{x.value >= 999 ? 'full' : x.value}</span>
                          <span className="block text-[11px] leading-tight text-white/45">{x.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {s.targets && (
                  <div>
                    <p className={capLabel}>touch targets · actual height</p>
                    <ul className="mt-6 grid grid-cols-3 items-end gap-3 sm:flex sm:flex-wrap sm:gap-4">
                      {s.targets.map((x) => (
                        <li key={x.name} className="min-w-0 text-center">
                          <span className="mx-auto grid w-full place-items-center sm:w-24 rounded-xl border border-white/20 font-mono text-[12.5px] text-white/70" style={{ height: x.value }}>
                            {x.value}px
                          </span>
                          <span className="mt-2 block text-[11px] leading-tight text-white/45">{x.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </FadeUp>
          )}
          {s.components && (
            <FadeUp className="min-w-0 md:col-span-2">
              <div className={cardCls}>
                <div className="flex items-center justify-between gap-4">
                  <p className={capLabel}>components</p>
                  <p className="font-mono text-[12.5px] text-white/50">{s.components.length} in the library</p>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.components.map((c) => (
                    <li key={c.name} className="rounded-lg border border-white/15 px-3.5 py-2 text-sm text-white/85">
                      {c.name}
                      {c.variants && <span className="ml-2 font-mono text-[12.5px] text-white/45">{c.variants} variants</span>}
                      {c.note && <span className="ml-2 text-[11px] text-white/45">{c.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          )}
        </div>
      )}

      </SpecDisclosure>

      {/* principles and where all of this was read from */}
      <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className={capLabel}>{s.chipsLabel ?? 'principles'}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {s.principles.map((p) => (
              <span key={p} className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/80">
                {p}
              </span>
            ))}
          </div>
        </div>
        {s.source && <p className="max-w-sm text-sm leading-relaxed text-white/50 md:text-right">{s.source}</p>}
      </div>
    </Section>
  )
}

function SiteLink({ href, className }) {
  return (
    <a
      href={`${import.meta.env.BASE_URL}${href}`}
      target="_blank"
      rel="noreferrer"
      className={clsx('group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-black transition-transform hover:-translate-y-0.5', className)}>
      open the working website
      <span className="transition-transform group-hover:translate-x-1">↗</span>
    </a>
  )
}

function LiveProduct({ study, n }) {
  const s = study.liveProduct
  return (
    <Section index={n} label="the product page, live" heading={s.heading} sub={s.sub}>
      {s.site && (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <SiteLink href={s.site} className="keep-dark !bg-[#123d27] !text-white" />
          <span className="text-[14px] opacity-60">all 14 pages, clickable: shop, bag, checkout, sign in and the quiz.</span>
        </div>
      )}
      <FadeUp amount={0.15} className="mt-14">
        <UlluProduct />
      </FadeUp>
    </Section>
  )
}

function Screens({ study, n }) {
  const s = study.screens
  if (study.device === 'desktop') return <DesktopScreens study={study} n={n} />
  return (
    <Section index={n} label="final designs" heading={s.heading} sub={s.sub} className="bg-ink-2">
      <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-6">
        {s.items.map((item, i) => (
          <FadeUp key={item.image} delay={i * 0.12} amount={0.2}>
            <figure className="group">
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-ink-3 px-10 py-10">
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-2/3 opacity-50 transition-opacity duration-700 group-hover:opacity-90"
                  style={{ background: `radial-gradient(ellipse at bottom, ${study.tint}88, transparent 70%)` }}
                />
                <img
                  src={img(item.image)}
                  alt={`${study.title} — ${item.title} screen`}
                  style={phoneClip(item.image)}
                  loading="lazy"
                  className="relative mx-auto w-full max-w-[260px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2"
                />
              </div>
              <figcaption className="mt-6">
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{item.body}</p>
              </figcaption>
            </figure>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

/** Desktop screens: a browser window per page; the full-length page scrolls inside it on hover. */
function BrowserShot({ study, item, tall }) {
  return (
    <figure className="group">
      <div
        tabIndex={0}
        aria-label={`${item.title} page — scroll the full page`}
        className="cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-ink-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <div className="flex h-9 items-center gap-1.5 border-b border-white/10 px-4">
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-4 h-5 flex-1 rounded-md bg-white/5 px-3 text-[11px] leading-5 text-white/40">{study.domain}{item.path && item.path !== '/' ? item.path : ''}</span>
        </div>
        <div className={clsx('relative overflow-hidden', tall ? 'aspect-[16/10]' : 'aspect-[16/11]')}>
          <img
            src={img(item.image)}
            alt={`${study.title} — ${item.title} page`}
            loading="lazy"
            className="scroll-shot absolute inset-x-0 top-0 w-full"
            style={{ transitionDuration: item.scroll ? `${item.scroll}s` : '4s' }}
            onLoad={(e) => {
              const el = e.currentTarget
              el.parentElement.style.setProperty('--frame', `${el.parentElement.clientHeight}px`)
            }}
          />
        </div>
      </div>
      <figcaption className="mt-5 flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
        <h3 className="shrink-0 font-display text-2xl">{item.title}</h3>
        <p className="leading-relaxed text-white/65">{item.body}</p>
      </figcaption>
    </figure>
  )
}

function DesktopScreens({ study, n }) {
  const s = study.screens
  const [lead, ...rest] = s.items
  return (
    <Section index={n} label="final designs" heading={s.heading} sub={s.sub} className="bg-ink-2">
      {study.liveProduct?.site && <SiteLink href={study.liveProduct.site} className="mt-8" />}
      <FadeUp className="mt-16" amount={0.15}>
        <BrowserShot study={study} item={lead} tall />
      </FadeUp>
      <p className="mt-10 text-[13px] uppercase tracking-[0.3em] text-white/45"><span className="md:hidden">tap</span><span className="hidden md:inline">hover</span> a page to scroll it</p>
      <div className="mt-6 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {rest.map((item, i) => (
          <FadeUp key={item.image} delay={(i % 2) * 0.1} amount={0.15}>
            <BrowserShot study={study} item={item} />
          </FadeUp>
        ))}
      </div>
      {s.supporting && (
        <>
          <h3 className="mt-24 font-display text-3xl md:text-4xl">{s.supporting.heading}</h3>
          <p className="mt-3 max-w-xl text-white/65">{s.supporting.sub}</p>
          <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
            {s.supporting.items.map((item, i) => (
              <FadeUp key={item.image} delay={(i % 2) * 0.1} amount={0.15}>
                <BrowserShot study={study} item={item} />
              </FadeUp>
            ))}
          </div>
        </>
      )}
    </Section>
  )
}

/** Secondary research laid out as a timeline (e.g. the legal landscape). */
function Landscape({ study, n }) {
  const l = study.landscape
  return (
    <Section index={n} label={l.label} heading={l.heading} sub={l.sub} className="bg-ink-2">
      <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-white/15 md:block" />
        {l.items.map((it, i) => (
          <motion.li
            key={it.year}
            className="relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.1 }}
          >
            <span className="relative grid size-11 place-items-center rounded-full border text-xs tabular-nums" style={{ borderColor: study.tint, color: 'var(--tint)', background: 'var(--color-ink-2)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="mt-6 font-display text-5xl leading-none" style={{ color: 'var(--tint)' }}>
              {it.year}
            </p>
            <h3 className="mt-4 font-display text-2xl">{it.title}</h3>
            <p className="mt-2 leading-relaxed text-white/70">{it.body}</p>
          </motion.li>
        ))}
      </ol>
      {l.note && <p className="mt-14 max-w-3xl border-t border-white/10 pt-6 text-sm text-white/50">{l.note}</p>}
    </Section>
  )
}

/** Business model canvas in its classic nine-block arrangement. */
function Canvas({ study, n }) {
  const c = study.canvas
  const block = (key, cls) => {
    const b = c.blocks[key]
    return (
      <div className={clsx('rounded-xl border border-white/10 bg-ink-3 p-5 md:p-6', cls)}>
        <p className="text-[12.5px] uppercase tracking-[0.25em]" style={{ color: 'var(--tint)' }}>
          {b.title}
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/75">
          {b.items.map((t) => (
            <li key={t} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-white/40" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return (
    <Section index={n} label="business model" heading={c.heading} sub={c.sub}>
      <FadeUp amount={0.1} className="mt-14 grid gap-3 md:grid-cols-10">
        {block('partners', 'md:col-span-2 md:row-span-2')}
        {block('activities', 'md:col-span-2')}
        {block('value', 'md:col-span-2 md:row-span-2')}
        {block('relations', 'md:col-span-2')}
        {block('segments', 'md:col-span-2 md:row-span-2')}
        {block('resources', 'md:col-span-2')}
        {block('channels', 'md:col-span-2')}
        {block('costs', 'md:col-span-5')}
        {block('revenue', 'md:col-span-5')}
      </FadeUp>
    </Section>
  )
}

/* ============================== information architecture ============================== */

function InfoArch({ study, n }) {
  const a = study.ia
  const tabColor = Object.fromEntries((a.app?.tabs ?? []).map((t) => [t.title, t.color]))
  const wide = a.sections.length > 5
  const tree = wide ? 'hidden lg:block' : 'hidden md:block'
  return (
    <Section index={n} label="information architecture" heading={a.heading} sub={a.sub} className="bg-ink-2">
      {/* sitemap */}
      <div className="relative mt-16 overflow-hidden rounded-xl border border-white/10 bg-ink p-5 md:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }}
        />
        <FadeUp className="relative flex justify-center">
          <div className="rounded-lg border px-6 py-4 text-center" style={{ borderColor: study.tint, background: `${study.tint}14` }}>
            <p className="text-[11.5px] uppercase tracking-[0.3em] text-white/50">app root</p>
            <p className="mt-1 font-display text-xl md:text-2xl" style={{ color: 'var(--tint)' }}>
              {a.root}
            </p>
          </div>
        </FadeUp>
        {/* connectors: trunk + bus */}
        <div aria-hidden className={clsx('relative', tree)}>
          <div className="mx-auto h-8 w-px bg-white/25" />
          <div className="h-px bg-white/25" style={{ marginInline: `calc((100% - ${(a.sections.length - 1) * (wide ? 12 : 16)}px) / ${a.sections.length * 2})` }} />
        </div>

        <ol className={clsx('relative mt-8 grid gap-6 sm:grid-cols-2', wide ? 'md:grid-cols-3 lg:mt-0 lg:grid-cols-6 lg:gap-3' : 'md:mt-0 md:grid-cols-5 md:gap-4')}>
          {a.sections.map((s, i) => {
            const c = tabColor[s.tab] || study.tint
            return (
              <motion.li
                key={s.title}
                className={clsx('relative', wide ? 'lg:pt-8' : 'md:pt-8')}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
              >
                <span aria-hidden className={clsx('absolute left-1/2 top-0 h-8 w-px bg-white/25', tree)} />
                <div className="relative rounded-lg border border-white/10 bg-ink-3 p-4" style={{ borderTop: `3px solid ${c}` }}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] tabular-nums text-white/45">{String(i + 1).padStart(2, '0')}</span>
                    {s.tab && (
                      <span className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ color: c.startsWith('#') ? deepTone(c, 0.32) : c, background: `${c}1f` }}>
                        → {s.tab}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl leading-tight">{s.title}</h3>
                  <p className="mt-1 text-xs leading-snug text-white/55">{s.why}</p>
                </div>
                {/* children, tree style */}
                <ul className="relative ml-5 mt-0 border-l border-white/20 pt-3">
                  {s.nodes.map((node, j) => (
                    <motion.li
                      key={node}
                      className="relative pb-2 pl-4 last:pb-0"
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.3 + i * 0.08 + j * 0.04 }}
                    >
                      <span aria-hidden className="absolute left-0 top-1/2 h-px w-3 bg-white/20" />
                      <span className="block rounded-lg border border-white/10 bg-ink-2/80 px-2.5 py-1.5 text-[13px] leading-snug text-white/80">
                        {node}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.li>
            )
          })}
        </ol>

        {a.global && (
          <FadeUp className="relative mt-10">
           <div className="rounded-lg border border-dashed p-5" style={{ borderColor: `${study.tint}66` }}>
            <p className="text-[11.5px] uppercase tracking-[0.3em]" style={{ color: 'var(--tint)' }}>
              {a.global.label}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {a.global.items.map((g) => (
                <span key={g} className="rounded-full px-3 py-1.5 text-[13px] text-white/85" style={{ background: `${study.tint}1a` }}>
                  {g}
                </span>
              ))}
            </div>
           </div>
          </FadeUp>
        )}
      </div>

      {/* how the sections land in the app's tab bar */}
      {a.app && (
        <FadeUp className="mt-14">
          <p className="text-[12.5px] uppercase tracking-[0.25em] text-white/50">{a.app.label}</p>
          <div className="mt-5 grid gap-3 rounded-xl border border-white/10 bg-ink p-3 sm:grid-cols-2 lg:grid-cols-4">
            {a.app.tabs.map((t) => {
              const from = a.sections.filter((s) => s.tab === t.title)
              return (
                <div key={t.title} className="flex flex-col rounded-lg p-5" style={{ background: `${t.color}10`, boxShadow: `inset 0 0 0 1px ${t.color}33` }}>
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full" style={{ background: t.color }} />
                    <p className="font-display text-xl" style={{ color: deepTone(t.color, 0.32) }}>
                      {t.title}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t.holds}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {from.length ? (
                      from.map((s) => (
                        <span key={s.title} className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/75">
                          {s.title}
                        </span>
                      ))
                    ) : (
                      <span className="rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ color: deepTone(t.color, 0.32), background: `${t.color}1f` }}>
                        {t.note}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </FadeUp>
      )}
    </Section>
  )
}

/* ============================== user flows ============================== */

const FLOW_GREEN = '#25633a'
const FLOW_RED = '#9a382f'

function FlowArrow({ h = 'h-8' }) {
  return (
    <div aria-hidden className={clsx('relative mx-auto w-px bg-white/30', h)}>
      <span className="absolute -bottom-px left-1/2 size-0 -translate-x-1/2 border-x-[5px] border-t-[6px] border-x-transparent border-t-white/40" />
    </div>
  )
}

function FlowTerminal({ text, tag, study, end }) {
  return (
    <div
      className="mx-auto max-w-sm rounded-full border px-6 py-3 text-center"
      style={end ? { borderColor: study.tint, background: `${study.tint}1a` } : { borderColor: 'rgba(255,255,255,0.3)' }}
    >
      <p className="text-[11.5px] uppercase tracking-[0.3em]" style={{ color: end ? 'var(--tint)' : 'color-mix(in srgb, var(--color-white) 64%, transparent)' }}>
        {tag}
      </p>
      <p className="mt-1 text-sm leading-snug text-white/90">{text}</p>
    </div>
  )
}

function FlowBox({ node, study, small }) {
  const system = node.kind === 'system'
  const outcome = node.kind === 'outcome'
  return (
    <div
      className={clsx('mx-auto w-full rounded-lg border text-center', small ? 'flex-1 p-3' : 'max-w-sm p-4', system ? 'border-dashed border-white/30 bg-transparent' : 'border-white/10 bg-ink-3')}
      style={outcome ? { borderColor: study.tint, background: `${study.tint}14` } : node.end ? { borderRadius: 999, borderStyle: 'dashed', borderColor: 'rgba(239,138,127,0.5)', background: 'transparent' } : undefined}
    >
      {node.end && <p className="mb-1 text-[11.5px] uppercase tracking-[0.25em] text-[#9a382f]">exit</p>}
      {system && <p className="mb-1 text-[11.5px] uppercase tracking-[0.25em] text-white/45">system</p>}
      <p className={clsx('font-display leading-snug', small ? 'text-base' : 'text-lg')}>{node.title}</p>
      {node.body && <p className={clsx('mt-1 leading-relaxed text-white/60', small ? 'text-xs' : 'text-sm')}>{node.body}</p>}
    </div>
  )
}

function FlowDecision({ step, study }) {
  const opts = [
    { node: step.yes, label: step.yes.label ?? 'yes', color: step.yes.label ? 'rgba(255,255,255,0.75)' : FLOW_GREEN },
    { node: step.no, label: step.no.label ?? 'no', color: step.no.label ? 'rgba(255,255,255,0.75)' : FLOW_RED },
  ]
  return (
    <div>
      {/* diamond */}
      <div className="relative mx-auto grid h-28 w-64 place-items-center">
        <svg aria-hidden viewBox="0 0 256 112" className="absolute inset-0 size-full" preserveAspectRatio="none">
          <polygon points="128,2 254,56 128,110 2,56" fill={`${study.tint}14`} stroke="var(--tint)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="relative px-14 text-center font-display text-base leading-tight" style={{ color: 'var(--tint)' }}>
          {step.title}
        </p>
      </div>
      {/* split */}
      <div aria-hidden className="relative h-10">
        <span className="absolute left-1/2 top-0 h-5 w-px bg-white/30" />
        <span className="absolute left-1/4 right-1/4 top-5 h-px bg-white/30" />
        <span className="absolute left-1/4 top-5 h-5 w-px bg-white/30" />
        <span className="absolute right-1/4 top-5 h-5 w-px bg-white/30" />
      </div>
      <div className="grid grid-cols-2">
        {opts.map((o) => (
          <div key={o.label} className="flex flex-col items-center px-1.5 sm:px-3">
            <span className="mb-2 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold uppercase tracking-[0.18em]" style={{ color: o.color, background: `${o.color.startsWith('#') ? o.color + '22' : 'rgba(255,255,255,0.08)'}` }}>
              {o.label}
            </span>
            <FlowBox node={o.node} study={study} small />
          </div>
        ))}
      </div>
      {/* merge — a branch that ends (node.end) doesn't rejoin */}
      <div aria-hidden className="relative h-10">
        {!step.yes.end && <span className="absolute left-1/4 top-0 h-5 w-px bg-white/30" />}
        {!step.no.end && <span className="absolute right-1/4 top-0 h-5 w-px bg-white/30" />}
        <span className={clsx('absolute top-5 h-px bg-white/30', step.yes.end ? 'left-1/2' : 'left-1/4', step.no.end ? 'right-1/2' : 'right-1/4')} />
        <span className="absolute left-1/2 top-5 h-5 w-px bg-white/30" />
      </div>
    </div>
  )
}

function UserFlows({ study, n }) {
  const f = study.userFlows
  const [active, setActive] = useState(0)
  const flow = f.items[active]
  return (
    <Section index={n} label="user flows" heading={f.heading} sub={f.sub}>
      <div className="mt-14 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
        {/* flow picker */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ol className="space-y-2" role="tablist" aria-label="user flows">
            {f.items.map((it, i) => (
              <li key={it.title}>
                <button
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={clsx(
                    'w-full rounded-lg border p-4 text-left transition-colors duration-300',
                    i === active ? 'border-transparent' : 'border-white/10 hover:border-white/30',
                  )}
                  style={i === active ? { background: `${study.tint}1a`, boxShadow: `inset 0 0 0 1px ${study.tint}66` } : undefined}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs tabular-nums" style={{ color: i === active ? 'var(--tint)' : 'color-mix(in srgb, var(--color-white) 62%, transparent)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={clsx('font-display text-lg', i === active ? 'text-white' : 'text-white/70')}>{it.title}</span>
                  </div>
                  {i === active && <p className="mt-1 pl-8 text-sm leading-snug text-white/65">{it.trigger}</p>}
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 pl-1 text-xs text-white/55">
            <span className="flex items-center gap-2"><span className="h-3 w-5 rounded-full border border-white/40" />start / end</span>
            <span className="flex items-center gap-2"><span className="size-3 rounded-[3px] border border-white/30 bg-ink-3" />screen</span>
            <span className="flex items-center gap-2"><span className="size-2.5 rotate-45 border" style={{ borderColor: study.tint }} />decision</span>
            <span className="flex items-center gap-2"><span className="size-3 rounded-[3px] border border-dashed border-white/40" />system</span>
          </div>
        </div>

        {/* flowchart */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-ink-2 px-3 py-8 sm:px-8 md:py-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }}
          />
          <motion.div key={active} className="relative" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.07 } } }}>
            {[
              { kind: 'start' },
              ...flow.steps,
              { kind: 'end' },
            ].map((s, i, all) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } } }}
              >
                {s.kind === 'start' && <FlowTerminal text={flow.trigger} tag="trigger" study={study} />}
                {s.kind === 'end' && <FlowTerminal text={flow.outcome} tag="outcome" study={study} end />}
                {s.kind === 'decision' && <FlowDecision step={s} study={study} />}
                {!['start', 'end', 'decision'].includes(s.kind) && <FlowBox node={s} study={study} />}
                {i < all.length - 1 && s.kind !== 'decision' && <FlowArrow />}
                {s.kind === 'decision' && i < all.length - 1 && <FlowArrow h="h-4" />}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  )
}

/* ============================== heuristic audit ============================== */

const HEURISTICS = [
  'visibility of system status',
  'match with the real world',
  'user control and freedom',
  'consistency and standards',
  'error prevention',
  'recognition over recall',
  'flexibility and efficiency',
  'minimalist design',
  'recovering from errors',
  'help and documentation',
]

function Audit({ study, n }) {
  const a = study.audit
  return (
    <Section index={n} label="heuristic review" heading={a.heading} sub={a.sub} className="bg-ink-2">
      <ul className="mt-14 border-b border-white/10">
        {a.items.map((it, i) => (
          <motion.li
            key={it.title}
            className="grid gap-4 border-t border-white/10 py-7 md:grid-cols-[120px_1.1fr_1fr_220px] md:items-start md:gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: (i % 3) * 0.05 }}
          >
            <div>
              <div className="flex gap-1" aria-label={`severity ${it.severity} of 4`}>
                {[1, 2, 3, 4].map((k) => (
                  <motion.span
                    key={k}
                    className="h-2 w-6 origin-left rounded-full"
                    style={{ background: k <= it.severity ? study.tint : 'rgba(255,255,255,0.12)' }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.2 + k * 0.08 }}
                  />
                ))}
              </div>
              <p className="mt-2 text-[12.5px] uppercase tracking-[0.25em] text-white/50">severity {it.severity}/4</p>
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl">{it.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{it.body}</p>
            </div>
            <p className="leading-relaxed text-white">
              <span className="mb-1 block text-[12.5px] uppercase tracking-[0.25em] text-white/45">design change</span>
              {it.change}
            </p>
            <div className="flex flex-wrap gap-1.5 md:justify-end">
              {it.heuristics.map((h) => (
                <span
                  key={h}
                  title={HEURISTICS[h - 1]}
                  className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] tabular-nums text-white/75"
                >
                  h{h} · {HEURISTICS[h - 1]}
                </span>
              ))}
            </div>
          </motion.li>
        ))}
      </ul>
      {a.note && <p className="mt-10 max-w-3xl text-sm text-white/50">{a.note}</p>}
    </Section>
  )
}

/* ============================== before & after ============================== */

const shotStyle = { borderRadius: '9% / 4.2%' }

function Shot({ src, label, alt, dim }) {
  return (
    <figure className="shrink-0">
      <p className={clsx('mb-3 text-[12.5px] uppercase tracking-[0.25em]', dim ? 'text-white/45' : 'text-white/80')}>{label}</p>
      <img
        src={img(src)}
        alt={alt}
        loading="lazy"
        style={shotStyle}
        className={clsx('h-[340px] w-auto border border-white/10 shadow-[0_30px_40px_-20px_rgba(0,0,0,0.7)] md:h-[440px]', dim && 'opacity-80 grayscale-[35%]')}
      />
    </figure>
  )
}

function Compare({ study, n }) {
  const c = study.compare
  return (
    <Section index={n} label="before & after" heading={c.heading} sub={c.sub}>
      <div className="mt-16 space-y-24 md:space-y-32">
        {c.items.map((it, i) => (
          <FadeUp key={it.title} amount={0.15}>
            <article className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
              <div className="-mx-5 flex items-end gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
                <Shot src={it.before} label="before · v4.1.2" alt={`${it.title} — original app`} dim />
                <span aria-hidden className="mb-[170px] hidden shrink-0 text-2xl text-white/40 md:mb-[210px] md:block">→</span>
                {it.after.map((src, k) => (
                  <Shot key={src} src={src} label={k === 0 ? 'after · redesign' : ' '} alt={`${it.title} — redesign`} />
                ))}
              </div>
              <div className="self-center">
                <span className="font-display text-5xl tabular-nums text-white/25">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{it.title}</h3>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {[
                    ['before', it.was, '#e0766b'],
                    ['after', it.now, study.tint],
                  ].map(([k, list, color]) => (
                    <div key={k}>
                      <p className="text-[12.5px] uppercase tracking-[0.25em] text-white/50">{k}</p>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/80">
                        {list.map((t) => (
                          <li key={t} className="flex gap-3">
                            <span className="mt-[7px] size-1.5 shrink-0 rounded-full" style={{ background: color }} />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

/* ============================== cognitive walkthrough ============================== */

const MARK = {
  pass: { sym: '✓', label: 'yes', bg: 'rgba(143,214,160,0.16)', fg: '#25633a' },
  risk: { sym: '?', label: 'at risk', bg: 'rgba(244,210,122,0.16)', fg: '#8a6414' },
  fail: { sym: '✕', label: 'no', bg: 'rgba(224,118,107,0.18)', fg: '#9a382f' },
}

function Marks({ marks, questions }) {
  return (
    <div className="flex gap-1.5">
      {marks.map((m, i) => (
        <span
          key={i}
          title={`${questions[i].short}: ${MARK[m].label}`}
          aria-label={`${questions[i].short}: ${MARK[m].label}`}
          className="grid size-7 place-items-center rounded-full text-xs font-bold"
          style={{ background: MARK[m].bg, color: MARK[m].fg }}
        >
          {MARK[m].sym}
        </span>
      ))}
    </div>
  )
}

const countPass = (steps, side) => steps.reduce((t, s) => t + s[side].marks.filter((m) => m === 'pass').length, 0)

function Walkthrough({ study, n }) {
  const w = study.walkthrough
  const [active, setActive] = useState(0)
  const task = w.tasks[active]
  const all = w.tasks.flatMap((t) => t.steps)
  const checks = all.length * w.questions.length
  const totals = [
    ['original app', countPass(all, 'old')],
    ['redesign', countPass(all, 'new')],
  ]

  return (
    <Section index={n} label="cognitive walkthrough" heading={w.heading} sub={w.sub} className="bg-ink-2">
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <FadeUp className="h-full">
          <div className="h-full rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8">
            <p className="text-[12.5px] uppercase tracking-[0.25em]" style={{ color: 'var(--tint)' }}>
              the user
            </p>
            <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">{w.persona}</p>
          </div>
        </FadeUp>
        <FadeUp delay={0.1} className="h-full">
          <ol className="grid h-full gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {w.questions.map((q, i) => (
              <li key={q.short} className="bg-ink-3 p-5 md:p-6">
                <span className="text-[12.5px] uppercase tracking-[0.25em] text-white/50">
                  q{i + 1} · {q.short}
                </span>
                <p className="mt-2 leading-snug text-white">{q.text}</p>
              </li>
            ))}
          </ol>
        </FadeUp>
      </div>

      <FadeUp className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {totals.map(([label, v], i) => (
            <div key={label} className="flex items-end justify-between gap-6 rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8">
              <div>
                <p className="text-[12.5px] uppercase tracking-[0.25em] text-white/50">{label}</p>
                <p className="mt-2 text-sm text-white/70">checks answered “yes” across all {all.length} steps</p>
              </div>
              <p className="font-display text-5xl leading-none md:text-6xl" style={{ color: i ? study.tint : '#ef8a7f' }}>
                <CountUp value={v} />
                <span className="text-2xl text-white/40">/{checks}</span>
              </p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="mt-16 flex flex-wrap gap-2" role="tablist" aria-label="walkthrough tasks">
        {w.tasks.map((t, i) => (
          <button
            key={t.title}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={clsx(
              'rounded-md border px-4 py-2.5 font-mono text-[14px] transition-colors duration-300',
              i === active ? 'border-white bg-white text-black' : 'border-white/15 text-white/75 hover:border-white/50 hover:text-white',
            )}
          >
            <span className="mr-2 tabular-nums opacity-80">task {i + 1}</span>
            {t.title}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        className="mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <div className="flex items-start gap-4 lg:sticky lg:top-28 lg:self-start">
          {[
            ['before', task.before],
            ['after', task.after],
          ].map(([k, src]) => (
            <figure key={k}>
              <p className="mb-3 text-[12.5px] uppercase tracking-[0.25em] text-white/50">{k}</p>
              <img
                src={img(src)}
                alt={`${task.title} — ${k}`}
                loading="lazy"
                style={shotStyle}
                className={clsx('h-[300px] w-auto border border-white/10 md:h-[400px]', k === 'before' && 'opacity-80 grayscale-[35%]')}
              />
            </figure>
          ))}
        </div>

        <div>
          <p className="text-[12.5px] uppercase tracking-[0.25em]" style={{ color: 'var(--tint)' }}>
            task {active + 1} · goal
          </p>
          <p className="mt-2 font-display text-2xl leading-snug md:text-3xl">{task.goal}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/60">
            {Object.entries(MARK).map(([k, m]) => (
              <span key={k} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full text-[10px] font-bold" style={{ background: m.bg, color: m.fg }}>
                  {m.sym}
                </span>
                {m.label}
              </span>
            ))}
            <span className="text-white/40">marks in order: {w.questions.map((q) => q.short).join(' · ')}</span>
          </div>
          <ol className="mt-8 border-b border-white/10">
            {task.steps.map((s, i) => (
              <li key={s.action} className="border-t border-white/10 py-6">
                <h4 className="flex items-baseline gap-3 font-display text-xl md:text-2xl">
                  <span className="text-sm tabular-nums text-white/40">{String(i + 1).padStart(2, '0')}</span>
                  {s.action}
                </h4>
                <div className="mt-4 space-y-4">
                  {[
                    ['before', s.old],
                    ['after', s.new],
                  ].map(([k, side]) => (
                    <div key={k} className="grid gap-2 sm:grid-cols-[64px_auto_1fr] sm:items-center sm:gap-4">
                      <span className="text-[12.5px] uppercase tracking-[0.25em] text-white/45">{k}</span>
                      <Marks marks={side.marks} questions={w.questions} />
                      <p className="text-sm leading-relaxed text-white/75">{side.note}</p>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-white/60">
            this task: <span className="text-white">{countPass(task.steps, 'old')}</span> → <span style={{ color: 'var(--tint)' }}>{countPass(task.steps, 'new')}</span> of {task.steps.length * w.questions.length} checks answered “yes”.
          </p>
        </div>
      </motion.div>

      {w.note && <p className="mt-16 max-w-3xl border-t border-white/10 pt-6 text-sm text-white/50">{w.note}</p>}
    </Section>
  )
}

function Reflection({ study, n }) {
  const r = study.reflection
  return (
    <Section index={n} label="reflection" heading={r.heading}>
      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
        <ScrollWords
          text={r.learned}
          highlight={r.highlight ?? ['research', 'consistency']}
          className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.25]"
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {r.next.map((n, i) => (
            <FadeUp key={n.title} delay={(i % 2) * 0.1} className="h-full">
              <li className="h-full rounded-xl border border-white/10 bg-ink-3 p-6">
                <span className="text-[13px] uppercase tracking-[0.3em]" style={{ color: 'var(--tint)' }}>
                  <CircleCheck aria-hidden className="mr-2 inline-block size-3.5 -translate-y-px align-middle" strokeWidth={1.75} />
                  next {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-xl">{n.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{n.body}</p>
              </li>
            </FadeUp>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Outro({ study }) {
  const projects = work.caseStudies.projects
  const at = projects.findIndex((p) => p.slug === study.slug)
  const next = projects[(at + 1) % projects.length]
  return (
    <>
      <section className="relative overflow-hidden px-5 py-28 text-center md:px-10 md:py-40">
        <Motif
          slug={study.slug}
          color={study.theme?.line ?? study.tint}
          className="pointer-events-none absolute left-1/2 top-1/2 w-[min(120vw,720px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]"
        />
        <div className="relative mx-auto max-w-4xl">
          <Mark slug={study.slug} color={study.tint} className="mx-auto mb-8 size-8" />
          <FlipLetters text={study.links.figma ? 'see it in full' : 'thanks for reading'} className="font-display text-[clamp(2.8rem,8vw,6.4rem)] leading-[0.98]" />
          {study.links.figma && (
            <FadeUp delay={0.3} className="mt-10 flex justify-center">
              <a
                href={study.links.figma}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 font-mono text-[13px] text-black transition-colors hover:bg-lamp"
              >
                <RollText text="figma file" />
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </FadeUp>
          )}
        </div>
      </section>
      {next && next.slug !== study.slug && (
        <div className="keep-dark px-2 md:px-4">
          <a
            href={`#/work/${next.slug}`}
            className="group relative block overflow-hidden rounded-t-[22px] px-5 pb-16 pt-6 text-white md:rounded-t-[28px] md:px-10 md:pb-24"
            style={{ background: deepTone(next.tint) }}
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[12.5px] text-white/60">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: next.tint }} />
                  next case study
                </span>
                <span>
                  {String(((at + 1) % projects.length) + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
              </div>
              <div className="mt-10 flex items-end justify-between gap-6 md:mt-14">
                <p className="font-display text-[clamp(3.2rem,10vw,9rem)] leading-[0.9] text-white">{next.title}</p>
                <span className="mb-2 grid size-14 shrink-0 place-items-center rounded-full border border-white/30 transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black md:size-20">
                  <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45 md:size-7" />
                </span>
              </div>
              <p className="mt-5 font-mono text-[12.5px] text-white/60">{next.tags.join(' · ')}</p>
            </div>
          </a>
        </div>
      )}
    </>
  )
}

/* ============================== page ============================== */

// Each section renders only when the study has data for it; numbering follows what is shown.
/** What each section is called in the case study index. */
const INDEX_LABEL = {
  liveProduct: 'the product page, live',
  overview: 'overview',
  problem: 'the problem',
  goals: 'goals',
  method: 'research',
  stakeholders: 'stakeholders',
  landscape: (s) => s.landscape.label ?? 'landscape',
  survey: 'survey results',
  insights: 'insights',
  archetypes: 'archetypes',
  canvas: 'business model',
  ia: 'information architecture',
  userFlows: 'user flows',
  audit: 'heuristic review',
  whyApp: (s) => s.whyApp.label ?? 'the platform',
  flow: 'the flow',
  system: 'design system',
  screens: 'final designs',
  compare: 'before & after',
  walkthrough: 'cognitive walkthrough',
  reflection: 'reflection',
  answers: 'what we learned',
  journeyMap: 'journey map',
  tension: 'the core tension',
  pains: 'pain points',
  principles: 'why these principles',
  coverage: 'the check',
  impact: 'the impact',
  boards: 'research boards',
  existing: 'existing solutions',
  storyboard: 'storyboard',
  appJourney: 'app journey',
  flowMap: 'user flow',
  wireframes: 'final designs',
  moreScreens: 'rest of the flow',
  a11y: 'accessibility',
}

const HEADER_OFFSET = -96

/**
 * Case study index: a pill at the bottom of the screen names the section you're in and opens the full list;
 * on wide screens a rail on the left lists every section. Both jump straight to the section.
 */
function CaseIndex({ items, tint }) {
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id))
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      let cur = -1
      els.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) cur = i
      })
      const first = els[0]?.getBoundingClientRect().top ?? 0
      const last = els[els.length - 1]?.getBoundingClientRect().bottom ?? 0
      setActive(cur)
      setShown(first < window.innerHeight * 0.6 && last > window.innerHeight * 0.4)
      setProgress(Math.min(1, Math.max(0, (line - first) / Math.max(1, last - first))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [items])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  useEffect(() => {
    if (!shown) setOpen(false)
  }, [shown])

  const go = (i) => {
    setOpen(false)
    scrollToTarget(document.getElementById(items[i].id), HEADER_OFFSET)
  }
  const num = (i) => items[i]?.n ?? '··'
  const cur = items[active] ?? items[0]
  const opensChapter = (i) => items[i].chapter && items[i].chapter !== items[i - 1]?.chapter

  return (
    <>
      {/* wide screens: a rail of every section */}
      <motion.nav
        aria-label="case study sections"
        className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 min-[1720px]:block"
        initial={false}
        animate={{ opacity: shown ? 1 : 0, x: shown ? 0 : -12 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        style={{ pointerEvents: shown ? 'auto' : 'none' }}
      >
        <ol className="space-y-0.5">
          {items.map((it, i) => (
            <li key={it.id}>
              {opensChapter(i) && <p className="mb-1 mt-4 pl-[24px] text-[11.5px] uppercase tracking-[0.25em] text-white/30">{it.chapter}</p>}
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? 'true' : undefined}
                className={clsx(
                  'group flex items-center gap-3 py-1 text-left font-mono text-[12.5px] transition-colors duration-300',
                  i === active ? 'text-white' : 'text-white/40 hover:text-white/80',
                )}
              >
                <span
                  className="h-px transition-all duration-500"
                  style={{ width: i === active ? 28 : 12, background: i === active ? tint : 'rgba(255,255,255,0.3)' }}
                />
                <span className="tabular-nums">{num(i)}</span>
                <span className="max-w-[180px] truncate">{it.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </motion.nav>

      {/* every screen: a contents pill with the full list behind it */}
      <motion.div
        className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-5 max-sm:pl-[4.75rem] min-[1720px]:hidden"
        initial={false}
        animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 24 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        style={{ pointerEvents: shown ? 'auto' : 'none' }}
      >
        <div className="relative w-full max-w-sm">
          <AnimatePresence>
            {open && (
              <motion.div
                id="case-index-list"
                className="absolute inset-x-0 bottom-full mb-3 max-h-[min(60vh,520px)] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-ink-3/95 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md"
                data-lenis-prevent
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
              >
                <p className="px-3 pb-2 pt-2 font-mono text-[12.5px] text-white/45">contents · {items.filter((it) => it.chapter).length} sections</p>
                <ol>
                  {items.map((it, i) => (
                    <li key={it.id}>
                      {opensChapter(i) && <p className="px-3 pb-1 pt-3 text-[11.5px] uppercase tracking-[0.25em] text-white/55">{it.chapter}</p>}
                      <button
                        type="button"
                        onClick={() => go(i)}
                        aria-current={i === active ? 'true' : undefined}
                        className={clsx(
                          'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
                          i === active ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white',
                        )}
                      >
                        <span className="w-6 font-mono text-[12.5px] tabular-nums" style={{ color: i === active ? tint : undefined }}>
                          {num(i)}
                        </span>
                        {it.label}
                      </button>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="case-index-list"
            className="relative flex w-full items-center gap-3 overflow-hidden rounded-full border border-white/15 bg-ink-3/90 py-2.5 pl-4 pr-3 text-left shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors hover:border-white/30"
          >
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left" style={{ background: tint, transform: `scaleX(${progress})` }} />
            <span className="font-mono text-[12.5px] text-white/50">contents</span>
            <span className="h-3 w-px bg-white/20" />
            <span className="font-mono text-[12.5px] tabular-nums" style={{ color: tint }}>
              {cur.n ?? '··'}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm text-white">{cur.label}</span>
            <ChevronUp className={clsx('size-4 shrink-0 text-white/60 transition-transform duration-300', open ? '' : 'rotate-180')} />
          </button>
        </div>
      </motion.div>
    </>
  )
}

/** Wraps a research-thread body (Research.jsx) in the standard section heading. */
const thread = (key, Body, alt) =>
  function ThreadSection({ study, n, onJump, labelOf }) {
    const d = study[key]
    return (
      <Section index={n} label={INDEX_LABEL[key]} heading={d.heading} sub={d.sub} className={alt && 'bg-ink-2'}>
        <Body study={study} onJump={onJump} labelOf={labelOf} />
      </Section>
    )
  }

const SECTIONS = [
  ['overview', Overview],
  ['problem', Problem],
  ['goals', Goals],
  ['method', Method],
  ['stakeholders', Stakeholders],
  ['landscape', Landscape],
  ['survey', Survey],
  ['boards', thread('boards', ResearchBoards)],
  ['existing', thread('existing', R.Existing, true)],
  ['answers', thread('answers', R.Answers)],
  ['insights', Insights],
  ['archetypes', Archetypes],
  ['journeyMap', thread('journeyMap', R.JourneyMap)],
  ['tension', thread('tension', R.Tension, true)],
  ['canvas', Canvas],
  ['ia', InfoArch],
  ['userFlows', UserFlows],
  ['audit', Audit],
  ['pains', thread('pains', R.Pains)],
  ['principles', thread('principles', R.Principles, true)],
  ['whyApp', WhyApp],
  ['storyboard', thread('storyboard', (p) => <R.Boards {...p} boardKey="storyboard" />)],
  ['flow', Flow],
  ['appJourney', thread('appJourney', JourneyBoards)],
  ['flowMap', thread('flowMap', UserFlow, true)],
  ['wireframes', thread('wireframes', FinalScreens)],
  ['moreScreens', thread('moreScreens', FlowScreens, true)],
  ['a11y', thread('a11y', (p) => <R.Notes {...p} noteKey="a11y" />, true)],
  ['system', System],
  ['screens', Screens],
  ['liveProduct', LiveProduct],
  ['compare', Compare],
  ['walkthrough', Walkthrough],
  ['coverage', thread('coverage', R.Coverage)],
  ['impact', thread('impact', R.Impact, true)],
  ['reflection', Reflection],
]

export default function CaseStudy({ study, index, total }) {
  useEffect(() => {
    const prev = document.title
    document.title = `${study.title.replace('’', "'")} — case study · Mehul Dehury`
    return () => {
      document.title = prev
    }
  }, [study])

  // sections grouped by chapter, keeping their order inside each chapter
  const sections = SECTIONS.filter(([key]) => study[key]).sort(
    ([a], [b]) => CHAPTERS.indexOf(chapterOf(a)) - CHAPTERS.indexOf(chapterOf(b)),
  )
  const labelOf = (key) => (typeof INDEX_LABEL[key] === 'function' ? INDEX_LABEL[key](study) : INDEX_LABEL[key])
  const chapters = CHAPTERS.filter((c) => sections.some(([key]) => chapterOf(key) === c))
  const num = (i) => String(i + 1).padStart(2, '0')
  const indexItems = useMemo(
    () => [
      ...(study.glance ? [{ id: 'cs-glance', label: 'at a glance' }] : []),
      { id: 'cs-reel', label: 'try the flow' },
      ...(study.process ? [{ id: 'cs-process', label: 'design process' }] : []),
      ...sections.map(([key], i) => ({ id: `cs-${key}`, n: num(i), label: labelOf(key), chapter: chapterOf(key).title })),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [study],
  )
  const jump = (key) => scrollToTarget(document.getElementById(`cs-${key}`), HEADER_OFFSET)
  const t = study.theme ?? { ink: '#0d0d0d', ink2: '#121212', ink3: '#171717', line: study.tint }
  const accent = deepTone(study.tint, 0.3)
  // the dark sheets (screens, the demo, chapter breaks) keep the project's own night palette;
  // everything else sits on the home page's paper, with the project colour deepened for contrast
  const themeVars = {
    '--dark-ink': t.ink,
    '--dark-ink2': t.ink2,
    '--dark-ink3': t.ink3,
    '--dark-lamp': study.tint,
    '--dark-pattern': patternFor(study.slug, t.line),
    '--color-ink': '#eeece6',
    '--color-ink-2': '#e8e5dd',
    '--color-ink-3': '#e1ddd3',
    '--color-white': '#141414',
    '--color-black': '#eeece6',
    '--color-frost': '#141414',
    '--color-lamp': accent,
    '--tint': accent,
    '--pattern': patternFor(study.slug, `${accent}`),
  }
  return (
    <div className="study-theme paper-body" style={themeVars}>
      <CaseHero study={study} index={index} total={total} />
      {study.glance && (
        <div id="cs-glance">
          <Glance study={study} onJump={jump} firstKey={sections[0][0]} />
        </div>
      )}
      <div className="keep-dark mx-2 overflow-hidden rounded-[22px] bg-ink md:mx-4 md:rounded-[28px]">
        <ShowReel study={study} />
      </div>
      {study.process && (
        <div id="cs-process">
          <Process study={study} onJump={jump} labelOf={labelOf} />
        </div>
      )}
      {sections.map(([key, Comp], i) => {
        const ch = chapterOf(key)
        const opens = i === 0 || chapterOf(sections[i - 1][0]) !== ch
        return (
          <div key={key}>
            {opens && (
              <ChapterBreak
                chapter={ch}
                n={num(chapters.indexOf(ch))}
                total={num(chapters.length - 1)}
                study={study}
                onJump={jump}
                items={sections.map(([k], j) => ({ key: k, n: num(j), label: labelOf(k) })).filter((it) => chapterOf(it.key) === ch)}
              />
            )}
            <div id={`cs-${key}`}>
              <Comp study={study} n={num(i)} onJump={jump} labelOf={labelOf} />
            </div>
          </div>
        )
      })}
      <Outro study={study} />
      <div className="keep-dark">
        <CaseIndex items={indexItems} tint={study.tint} />
      </div>
    </div>
  )
}
