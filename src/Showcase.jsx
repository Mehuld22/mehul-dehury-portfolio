import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import clsx from 'clsx'
import { Mark, Motif, patternFor } from './Motifs.jsx'
import { EASE_OUT, Eyebrow, FadeUp, FlipLetters, RevealWords, RollText, VelocityMarquee, img, setScrollLocked, useReady } from './motion.jsx'
import { showcases } from './showcases.js'

/* A presentation of client work: the redesigned screens, flow by flow. */

const pad = (i) => String(i + 1).padStart(2, '0')
const cap = 'text-[11px] uppercase tracking-[0.25em] text-white/50'

function CountUp({ value, className }) {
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
      {String(Math.round(n)).padStart(2, '0')}
    </span>
  )
}

/** Browser chrome around a screen. Tall screens scroll inside the window. */
function Browser({ src, alt, light, className, onOpen, fit }) {
  return (
    <div className={clsx('overflow-hidden rounded-xl border shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]', light ? 'border-black/10 bg-white' : 'border-white/10 bg-[#111]', className)}>
      <div className={clsx('flex items-center gap-1.5 border-b px-3 py-2.5', light ? 'border-black/10 bg-[#eef1f6]' : 'border-white/10 bg-[#1a1a1e]')}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
        ))}
        {onOpen && (
          <button
            type="button"
            onClick={onOpen}
            aria-label="open full size"
            className={clsx('ml-auto grid size-6 place-items-center rounded-md transition-colors', light ? 'text-black/50 hover:bg-black/5 hover:text-black' : 'text-white/50 hover:bg-white/10 hover:text-white')}
          >
            <Maximize2 className="size-3.5" />
          </button>
        )}
      </div>
      <div className={clsx('overflow-y-auto overscroll-contain', fit ? '' : 'aspect-[1440/900]')} data-lenis-prevent>
        <img src={img(src)} alt={alt} loading="lazy" className="block w-full" />
      </div>
    </div>
  )
}

/* ============================== hero ============================== */

function Hero({ sc }) {
  const ready = useReady()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 0])
  const enter = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1, ease: EASE_OUT, delay: d } })
  return (
    <section ref={ref} className="relative overflow-hidden px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-48">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" style={{ backgroundImage: patternFor(sc.slug, sc.theme.line) }} />
      <div aria-hidden className="pointer-events-none absolute -right-[20%] top-0 h-[80vmax] w-[80vmax] rounded-full" style={{ background: `radial-gradient(circle, ${sc.tint}40, transparent 60%)` }} />
      <div className="relative mx-auto max-w-6xl">
        <motion.a
          href="#real-work"
          className="group inline-flex items-center gap-2 rounded-md border border-white/15 py-1.5 pl-1.5 pr-3 font-mono text-xs text-white/75 transition-colors hover:border-white hover:text-white"
          {...enter(0.2)}
        >
          <span className="grid size-6 place-items-center rounded-[4px] bg-white text-black">
            <ArrowLeft className="size-3" />
          </span>
          all work
        </motion.a>
        <motion.p className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/70" {...enter(0.3)}>
          <Mark slug={sc.slug} color={sc.tint} />
          <span style={{ color: sc.tint }}>client work</span>
          <span className="h-px w-10 bg-white/40" />
          {sc.tagline}
        </motion.p>
        <div className="mt-6 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-16">
          <RevealWords as="h1" text={sc.title} play={ready} delay={0.35} className="font-display text-[clamp(3.6rem,10vw,8.5rem)] leading-[0.92]" />
          <motion.div {...enter(0.7)}>
            <p className="font-display text-2xl leading-snug md:text-3xl">{sc.intro}</p>
            <p className="mt-5 leading-relaxed text-white/65">{sc.about}</p>
          </motion.div>
        </div>
      </div>

      <motion.div className="relative mx-auto mt-16 max-w-6xl [perspective:1600px] md:mt-24" initial={{ opacity: 0, y: 80 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.6 }}>
        <motion.div style={{ y, rotateX: rotate }} className="origin-top">
          <img src={img(sc.cover)} alt={`${sc.title} redesign cover`} className="w-full rounded-2xl border border-white/10 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)]" />
        </motion.div>
      </motion.div>

      <motion.dl
        className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:mt-24 md:grid-cols-4"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1 }}
      >
        {sc.meta.map((m) => (
          <div key={m.label} className="bg-ink p-5 md:p-6">
            <dt className={cap}>{m.label}</dt>
            <dd className="mt-2 text-sm text-white md:text-base">{m.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}

/* ============================== numbers + wall of screens ============================== */

function Numbers({ sc, all, onOpen }) {
  const wide = all.filter((x) => x.kind !== 'dialog')
  const half = Math.ceil(wide.length / 2)
  const row = (list) =>
    list.map((x) => (
      <button key={x.src} type="button" onClick={() => onOpen(x)} className="mx-2 w-[260px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-ink-3 transition-transform duration-500 hover:-translate-y-1 md:w-[360px]" aria-label={`open ${x.caption}`}>
        <img src={img(x.src)} alt="" loading="lazy" className="aspect-[1440/900] w-full object-cover object-top" />
      </button>
    ))
  return (
    <section className="overflow-hidden border-y border-white/10 py-20 md:py-28" style={{ background: `radial-gradient(90% 80% at 10% 0%, ${sc.tint}1f, transparent 60%)` }}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Eyebrow>in numbers</Eyebrow>
        <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-8 md:gap-x-20">
          {sc.stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-[clamp(3.4rem,8vw,6rem)] leading-none" style={{ color: sc.tint }}>
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-2 text-sm text-white/60">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-16 space-y-4">
        <VelocityMarquee baseVelocity={-1.2} skew={false}>{row(wide.slice(0, half))}</VelocityMarquee>
        <VelocityMarquee baseVelocity={1.2} skew={false}>{row(wide.slice(half))}</VelocityMarquee>
      </div>
      <p className="mx-auto mt-6 max-w-6xl px-5 font-mono text-[11px] text-white/40 md:px-8">every screen on this page · tap one to open it</p>
    </section>
  )
}

/* ============================== before & after ============================== */

function CompareSlider({ item, sc }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(50)
  const drag = useRef(false)
  const move = useCallback((clientX) => {
    const r = ref.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])
  return (
    <div
      ref={ref}
      className="relative cursor-ew-resize select-none overflow-hidden rounded-xl border border-white/10"
      style={{ touchAction: 'pan-y' }}
      onPointerDown={(e) => {
        drag.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e.clientX)
      }}
      onPointerMove={(e) => drag.current && move(e.clientX)}
      onPointerUp={() => (drag.current = false)}
    >
      {/* both screens share one grid cell, so the frame is as tall as the taller one */}
      <div className="grid">
        <div className="[grid-area:1/1]" style={{ background: sc.light ? '#f4f6fb' : '#0b0b0e' }}>
          <img src={img(item.after)} alt={`${item.title}, redesigned`} className="block w-full" draggable={false} />
        </div>
        <div className="[grid-area:1/1]" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, background: sc.light ? '#dfe3ea' : '#151515' }}>
          <img src={img(item.before)} alt={`${item.title}, original`} className="block w-full" draggable={false} />
        </div>
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-md bg-black/75 px-2.5 py-1 font-mono text-[11px] text-white">before</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-md px-2.5 py-1 font-mono text-[11px] text-white" style={{ background: sc.tint }}>
        after
      </span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.2)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-lg">
          <ChevronLeft className="-mr-1 size-4" />
          <ChevronRight className="-ml-1 size-4" />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`compare ${item.title}: original and redesign`}
        className="sr-only"
      />
    </div>
  )
}

function Compare({ sc, n }) {
  const [active, setActive] = useState(0)
  const item = sc.compare.items[active]
  return (
    <section className="px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow index={n}>before & after</Eyebrow>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <RevealWords text="the same screen, rebuilt" className="max-w-2xl font-display text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[1.02]" />
          <p className="max-w-sm text-white/65">{sc.compare.sub}</p>
        </div>
        <div className="mt-12 flex flex-wrap gap-2" role="tablist">
          {sc.compare.items.map((it, i) => (
            <button
              key={it.title}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={clsx(
                'rounded-md border px-4 py-2.5 font-mono text-[13px] transition-colors duration-300',
                i === active ? 'border-white bg-white text-black' : 'border-white/15 text-white/75 hover:border-white/50 hover:text-white',
              )}
            >
              <span className="mr-2 opacity-60">{pad(i)}</span>
              {it.title}
            </button>
          ))}
        </div>
        <motion.div key={active} className="mt-8" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE_OUT }}>
          <CompareSlider item={item} sc={sc} />
        </motion.div>
      </div>
    </section>
  )
}

/* ============================== flows ============================== */

function Flow({ sc, flow, index, total, onOpen }) {
  const [step, setStep] = useState(0)
  const shot = flow.screens[step]
  const go = (d) => setStep((s) => (s + d + flow.screens.length) % flow.screens.length)
  const many = flow.screens.length > 1
  return (
    <article id={`flow-${index + 1}`} className="grid scroll-mt-28 gap-8 border-t border-white/10 py-14 md:py-20 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <FadeUp>
          <p className="flex items-center gap-3 font-mono text-xs text-white/50">
            <span className="tabular-nums" style={{ color: sc.tint }}>
              flow {pad(index)} / {String(total).padStart(2, '0')}
            </span>
            {flow.module && (
              <>
                <span className="h-px w-6 bg-white/25" />
                {flow.module}
              </>
            )}
          </p>
          <h3 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.02]">{flow.title}</h3>
          <p className="mt-4 leading-relaxed text-white/70">{flow.body}</p>
        </FadeUp>
        {many && (
          <ol className="mt-8 space-y-1.5">
            {flow.screens.map((x, i) => (
              <li key={x.src}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-current={i === step ? 'step' : undefined}
                  className={clsx('flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-300', i === step ? 'text-white' : 'text-white/55 hover:bg-white/5 hover:text-white')}
                  style={i === step ? { background: `${sc.tint}1f`, boxShadow: `inset 0 0 0 1px ${sc.tint}55` } : undefined}
                >
                  <span className="font-mono text-[11px] tabular-nums" style={{ color: i === step ? sc.tint : undefined }}>
                    {pad(index)}.{i + 1}
                  </span>
                  {x.caption}
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>

      <FadeUp delay={0.1} amount={0.1} className="min-w-0">
        <div
          className={clsx('relative rounded-2xl p-3 sm:p-6 md:p-8', shot.kind === 'dialog' && 'grid place-items-center')}
          style={{ background: sc.light ? 'linear-gradient(160deg, #e8eef9, #cdd9ef)' : `linear-gradient(160deg, ${sc.tint}26, #0e0b0d)` }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={shot.src}
              className={clsx('w-full', shot.kind === 'dialog' && 'max-w-[460px]')}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              {shot.kind === 'dialog' ? (
                <button type="button" onClick={() => onOpen(shot)} className="block w-full" aria-label={`open ${shot.caption}`}>
                  <img src={img(shot.src)} alt={`${flow.title}: ${shot.caption}`} loading="lazy" className="w-full rounded-2xl shadow-[0_30px_60px_-20px_rgba(15,30,60,0.45)]" />
                </button>
              ) : (
                <Browser src={shot.src} alt={`${flow.title}: ${shot.caption}`} light={sc.light} onOpen={() => onOpen(shot)} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="min-w-0 truncate text-sm text-white/60">
            <span className="mr-2 font-mono text-[11px]" style={{ color: sc.tint }}>
              {pad(index)}.{step + 1}
            </span>
            {shot.caption}
          </p>
          {many && (
            <div className="flex shrink-0 items-center gap-2">
              <span className="mr-1 font-mono text-[11px] tabular-nums text-white/45">
                {step + 1} / {flow.screens.length}
              </span>
              {[
                [-1, ArrowLeft, 'previous screen'],
                [1, ArrowRight, 'next screen'],
              ].map(([d, Icon, label]) => (
                <button key={label} type="button" onClick={() => go(d)} aria-label={label} className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-black">
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          )}
        </div>
      </FadeUp>
    </article>
  )
}

function Flows({ sc, n, onOpen }) {
  const modules = [...new Set(sc.flows.map((f) => f.module).filter(Boolean))]
  return (
    <section id="sc-flows" className="px-5 pb-12 pt-24 md:px-8 md:pt-36" style={{ backgroundImage: 'none' }}>
      <div className="mx-auto max-w-6xl">
        <Eyebrow index={n}>the flows</Eyebrow>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <RevealWords text={`${sc.flows.length} flows, screen by screen`} className="max-w-2xl font-display text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[1.02]" />
          <p className="max-w-sm text-white/65">pick a step to change the screen, scroll inside a window to see the whole page, or open it full size.</p>
        </div>
        <nav aria-label="flows" className="mt-12 flex flex-wrap gap-2">
          {sc.flows.map((f, i) => (
            <a
              key={f.title}
              href={`#flow-${i + 1}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(`flow-${i + 1}`)?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/75 transition-colors hover:border-white/50 hover:text-white"
            >
              <span className="font-mono text-[11px]" style={{ color: sc.tint }}>
                {pad(i)}
              </span>
              {f.title}
            </a>
          ))}
        </nav>
        {modules.length > 0 && <p className="mt-4 font-mono text-[11px] text-white/40">modules: {modules.join(' · ')}</p>}
        <div className="mt-12">
          {sc.flows.map((f, i) => (
            <Flow key={f.title} sc={sc} flow={f} index={i} total={sc.flows.length} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================== design system ============================== */

function System({ sc, n }) {
  const s = sc.system
  return (
    <section className="border-t border-white/10 px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow index={n}>design system</Eyebrow>
        <RevealWords text="one system under every screen" className="mt-8 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[1.02]" />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <FadeUp className="min-w-0">
            <img src={img(s.image)} alt={`${sc.title} design system`} loading="lazy" className="w-full rounded-xl border border-white/10" />
          </FadeUp>
          <FadeUp delay={0.1} className="min-w-0">
            <div className="h-full rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8">
              <p className={cap}>colour</p>
              <ul className="mt-5 grid grid-cols-5 gap-2.5">
                {s.colors.map(([name, hex]) => (
                  <li key={name} className="group min-w-0" title={`${name} ${hex}`}>
                    <span className="block aspect-square rounded-md border border-white/15 transition-transform duration-500 group-hover:-translate-y-1" style={{ background: hex }} />
                    <span className="mt-1.5 block truncate text-[11px] text-white/70">{name}</span>
                    <span className="block font-mono text-[10px] text-white/40">{hex.toLowerCase()}</span>
                  </li>
                ))}
              </ul>
              <p className={clsx(cap, 'mt-8')}>type</p>
              <p className="mt-3 text-white/80">{s.type}</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

/* ============================== lightbox ============================== */

function Lightbox({ list, index, onClose, onStep, light }) {
  const shot = list[index]
  useEffect(() => {
    setScrollLocked(true)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onStep])
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <p className="min-w-0 truncate font-mono text-xs text-white/70">
          {shot.flow && <span className="text-white/45">{shot.flow} · </span>}
          {shot.caption}
          <span className="ml-3 text-white/40">
            {index + 1} / {list.length}
          </span>
        </p>
        <button type="button" onClick={onClose} aria-label="close" className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black">
          <X className="size-4" />
        </button>
      </div>
      <div className="relative min-h-0 flex-1 overflow-y-auto px-4 pb-6 md:px-20" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()}>
        <motion.img
          key={shot.src}
          src={img(shot.src)}
          alt={shot.caption}
          className={clsx('mx-auto block rounded-lg', shot.kind === 'dialog' ? 'mt-10 w-full max-w-[640px]' : 'w-full max-w-[1440px]', light && 'bg-white')}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        />
      </div>
      {[
        [-1, ChevronLeft, 'previous', 'left-2 md:left-5'],
        [1, ChevronRight, 'next', 'right-2 md:right-5'],
      ].map(([d, Icon, label, pos]) => (
        <button key={label} type="button" onClick={() => onStep(d)} aria-label={label} className={clsx('fixed top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-black', pos)}>
          <Icon className="size-5" />
        </button>
      ))}
    </motion.div>
  )
}

/* ============================== outro ============================== */

function Outro({ sc }) {
  const next = Object.values(showcases).find((x) => x.slug !== sc.slug)
  return (
    <section className="relative overflow-hidden border-t border-white/10 px-5 py-32 text-center md:px-8 md:py-44">
      <Motif slug={sc.slug} color={sc.theme.line} className="pointer-events-none absolute left-1/2 top-1/2 w-[min(120vw,720px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]" />
      <div className="relative mx-auto max-w-4xl">
        <Mark slug={sc.slug} color={sc.tint} className="mx-auto mb-8 size-8" />
        <FlipLetters text="see it in full" className="font-display text-[clamp(2.8rem,8vw,6.4rem)] leading-[0.98]" />
        <FadeUp delay={0.3} className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a href={sc.links.figma} target="_blank" rel="noreferrer" className="group inline-flex h-12 items-center gap-2 rounded-md bg-white px-5 font-mono text-sm text-black transition-colors hover:bg-frost">
            <RollText text="figma file" />
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
          </a>
          {next && (
            <a href={`#/work/${next.slug}`} className="group inline-flex h-12 items-center gap-2 rounded-md border border-white/20 px-5 font-mono text-sm text-white transition-colors hover:border-white/60">
              <RollText text={`next: ${next.title}`} />
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          )}
        </FadeUp>
        <FadeUp delay={0.5} className="mt-16">
          <a href="#real-work" className="group inline-flex items-center gap-3 font-mono text-sm text-white/70 transition-colors hover:text-white">
            <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            <RollText text="back to all work" />
          </a>
        </FadeUp>
      </div>
    </section>
  )
}

/* ============================== page ============================== */

export default function Showcase({ sc }) {
  useEffect(() => {
    const prev = document.title
    document.title = `${sc.title} — screens · mehuldehurygithub`
    return () => {
      document.title = prev
    }
  }, [sc])

  // every screen in order, for the wall and the lightbox
  const all = sc.flows.flatMap((f) => f.screens.map((x) => ({ ...x, flow: f.title })))
  const [open, setOpen] = useState(-1)
  const openShot = useCallback((shot) => setOpen(all.findIndex((x) => x.src === shot.src)), [all])
  const close = useCallback(() => setOpen(-1), [])
  const step = useCallback((d) => setOpen((i) => (i + d + all.length) % all.length), [all.length])

  const t = sc.theme
  return (
    <div className="study-theme bg-ink" style={{ '--color-ink': t.ink, '--color-ink-2': t.ink2, '--color-ink-3': t.ink3, '--color-lamp': sc.tint, '--pattern': patternFor(sc.slug, t.line) }}>
      <Hero sc={sc} />
      <Numbers sc={sc} all={all} onOpen={openShot} />
      <Compare sc={sc} n="01" />
      <Flows sc={sc} n="02" onOpen={openShot} />
      <System sc={sc} n="03" />
      <Outro sc={sc} />
      <AnimatePresence>{open >= 0 && <Lightbox list={all} index={open} onClose={close} onStep={step} light={sc.light} />}</AnimatePresence>
    </div>
  )
}
