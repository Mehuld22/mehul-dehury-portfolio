import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import clsx from 'clsx'
import * as C from './content.js'
import { EASE_OUT, RevealWords, img } from './motion.jsx'
import { showcases } from './showcases.js'
import { Logo } from './App.jsx'
import { deepTone } from './Home.jsx'

/* ============================== clients as an ecosystem ============================== */

// how each channel reads in the middle column, from the "via" line on each client
const CHANNEL_NOTE = {
  verdis: 'b2b supply-chain platform',
  '91wheels': 'product design, app + web',
  'teaching assistant': 'ui/ux course, internshala',
  'ux intern': 'first design internship',
  'client work': 'direct engagement',
}

function channels() {
  const map = new Map()
  C.clients.logos.forEach((logo) => {
    const [name, year = ''] = logo.via.split(' · ')
    if (!map.has(name)) map.set(name, { name, year, brands: [] })
    map.get(name).brands.push(logo)
  })
  return [...map.values()].sort((a, b) => (b.year || '9999').localeCompare(a.year || '9999'))
}

/**
 * The clients as a network: me → the role or studio the work came through → the brand.
 * Pick a brand (or a channel) and its line lights up, with what the work was beneath.
 */
export function Ecosystem() {
  const groups = channels()
  const brands = groups.flatMap((g) => g.brands.map((b) => ({ ...b, channel: g.name })))
  const [sel, setSel] = useState(brands[0].name)
  const [hold, setHold] = useState(false)
  const box = useRef(null)
  const me = useRef(null)
  const chRefs = useRef({})
  const brRefs = useRef({})
  const [paths, setPaths] = useState({ a: [], b: [], w: 0, h: 0 })
  const inView = useInView(box, { amount: 0.35 })
  const reduce = useReducedMotion()
  const cur = brands.find((b) => b.name === sel) ?? brands[0]

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => {
      if (window.innerWidth < 768) return setPaths({ a: [], b: [], w: 0, h: 0 })
      const o = el.getBoundingClientRect()
      const r = (n) => n.getBoundingClientRect()
      const m = r(me.current)
      const mx = m.right - o.left
      const my = m.top + m.height / 2 - o.top
      const curve = (x1, y1, x2, y2) => `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`
      const a = groups.map((g) => {
        const c = r(chRefs.current[g.name])
        return { id: g.name, d: curve(mx, my, c.left - o.left, c.top + c.height / 2 - o.top) }
      })
      const b = brands.map((br) => {
        const c = r(chRefs.current[br.channel])
        const t = r(brRefs.current[br.name])
        return { id: br.name, ch: br.channel, d: curve(c.right - o.left, c.top + c.height / 2 - o.top, t.left - o.left, t.top + t.height / 2 - o.top) }
      })
      setPaths({ a, b, w: o.width, h: o.height })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // walk through the brands on its own while on screen and untouched
  useEffect(() => {
    if (!inView || hold || reduce) return
    const t = setTimeout(() => {
      const i = brands.findIndex((b) => b.name === sel)
      setSel(brands[(i + 1) % brands.length].name)
    }, 3200)
    return () => clearTimeout(t)
  }, [inView, hold, reduce, sel, brands])

  const years = groups.map((g) => g.year).filter(Boolean).sort()
  return (
    <section aria-label="Clients" className="on-paper bg-sand px-5 py-20 text-char md:px-10 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <RevealWords as="h2" text={C.clients.heading} className="max-w-[18ch] font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-[1.02] tracking-[-0.04em] text-char" />
          <dl className="flex gap-8 font-mono text-[12px] text-char/55">
            {[
              [String(brands.length).padStart(2, '0'), 'brands'],
              [String(groups.length).padStart(2, '0'), 'ways in'],
              [`${years[0]}–now`, 'active'],
            ].map(([v, k]) => (
              <div key={k}>
                <dd className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-none tracking-[-0.04em] text-char">{v}</dd>
                <dt className="mt-1">{k}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div
          ref={box}
          className="relative mt-10 overflow-hidden rounded-[24px] border border-char/12 bg-[#f6f4ef] md:mt-12"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
          onPointerLeave={() => setHold(false)}
        >
          {/* a faint dot grid, like a system diagram */}
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(20,20,20,0.09)_1px,transparent_1px)] [background-size:22px_22px]" />
          {paths.w > 0 && (
            <svg aria-hidden className="pointer-events-none absolute inset-0" width={paths.w} height={paths.h}>
              {paths.a.map((p) => {
                const on = p.id === cur.channel
                return <path key={p.id} d={p.d} fill="none" stroke={on ? '#e03c24' : 'rgba(20,20,20,0.16)'} strokeWidth={on ? 1.6 : 1} className="transition-[stroke] duration-500" />
              })}
              {paths.b.map((p) => {
                const on = p.id === cur.name
                return <path key={p.id} d={p.d} fill="none" stroke={on ? '#e03c24' : 'rgba(20,20,20,0.16)'} strokeWidth={on ? 1.6 : 1} strokeDasharray={on ? '0' : '3 4'} className="transition-[stroke] duration-500" />
              })}
              {/* a pulse travelling along the lit line */}
              {!reduce &&
                [paths.a.find((p) => p.id === cur.channel), paths.b.find((p) => p.id === cur.name)].filter(Boolean).map((p, k) => (
                  <circle key={`${p.id}-${sel}`} r="3.5" fill="#e03c24">
                    <animateMotion dur="1.4s" begin={`${k * 0.7}s`} repeatCount="indefinite" path={p.d} />
                  </circle>
                ))}
            </svg>
          )}

          <div className="relative grid gap-8 p-5 md:grid-cols-[0.8fr_1fr_1.15fr] md:gap-0 md:p-10">
            {/* column 1: me */}
            <div className="flex flex-col md:justify-center">
              <p className="font-mono text-[11.5px] text-char/45">designer</p>
              <div ref={me} className="mt-3 flex w-fit items-center gap-3 rounded-full border border-char/15 bg-white py-2 pl-2 pr-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)]">
                <span className="grid size-10 place-items-center rounded-full bg-char font-logo text-[15px] text-sand">MD</span>
                <span>
                  <span className="block text-[15px] font-medium leading-tight tracking-[-0.02em] text-char">mehul dehury</span>
                  <span className="block font-mono text-[11px] text-char/50">product & communication</span>
                </span>
              </div>
            </div>

            {/* column 2: the ways in */}
            <div className="flex flex-col gap-2.5 md:gap-3 md:pr-14">
              <p className="font-mono text-[11.5px] text-char/45">through</p>
              {groups.map((g) => {
                const on = g.name === cur.channel
                return (
                  <button
                    key={g.name}
                    ref={(n) => (chRefs.current[g.name] = n)}
                    type="button"
                    onClick={() => setSel(g.brands[0].name)}
                    className={clsx(
                      'flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-300',
                      on ? 'border-char bg-char text-sand' : 'border-char/12 bg-white/80 text-char hover:border-char/40',
                    )}
                  >
                    <span>
                      <span className={clsx('block text-[15px] font-medium leading-tight tracking-[-0.02em]', on ? '!text-sand' : 'text-char')}>{g.name}</span>
                      <span className={clsx('block font-mono text-[11px]', on ? 'text-sand/60' : 'text-char/50')}>{CHANNEL_NOTE[g.name] ?? ''}</span>
                    </span>
                    <span className={clsx('shrink-0 font-mono text-[11.5px]', on ? 'text-ember' : 'text-char/40')}>{g.year || '—'}</span>
                  </button>
                )
              })}
            </div>

            {/* column 3: the brands */}
            <div className="flex flex-col gap-2.5 md:gap-3">
              <p className="font-mono text-[11.5px] text-char/45">for</p>
              <div className="grid grid-cols-2 gap-2.5 md:gap-3">
                {brands.map((b) => {
                  const on = b.name === cur.name
                  return (
                    <button
                      key={b.name}
                      ref={(n) => (brRefs.current[b.name] = n)}
                      type="button"
                      onClick={() => setSel(b.name)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setSel(b.name)}
                      aria-pressed={on}
                      aria-label={`${b.name} — ${b.via}`}
                      className={clsx(
                        'group relative flex h-[76px] items-center justify-center rounded-xl border bg-white transition-all duration-300 md:h-[84px]',
                        on ? 'border-ember shadow-[0_14px_36px_-18px_rgba(224,60,36,0.7)]' : 'border-char/12 hover:border-char/40',
                      )}
                    >
                      <span className={clsx('brightness-0 transition-opacity duration-300', on ? 'opacity-90' : 'opacity-55 group-hover:opacity-80')}>
                        <Logo logo={b} />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* what the work was, for the lit brand */}
          <div className="relative flex min-h-[112px] flex-col gap-3 border-t border-char/12 bg-white/70 px-5 py-5 md:flex-row md:items-center md:justify-between md:gap-8 md:px-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="max-w-3xl"
              >
                <p className="font-mono text-[11.5px] text-char/50">
                  {cur.name.toLowerCase()} <span className="text-char/30">·</span> {cur.via}
                </p>
                <p className="mt-1.5 text-[17px] leading-snug tracking-[-0.015em] text-char md:text-[19px]">{cur.note}</p>
              </motion.div>
            </AnimatePresence>
            {cur.href ? (
              <a href={cur.href} className="inline-flex shrink-0 items-center gap-1.5 self-start border-b border-char/40 pb-0.5 font-mono text-[12.5px] text-char hover:border-ember hover:text-ember md:self-auto">
                see the work <ArrowUpRight className="size-3.5" />
              </a>
            ) : (
              <span className="shrink-0 font-mono text-[11.5px] text-char/40">
                {brands.findIndex((b) => b.name === cur.name) + 1} / {brands.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================== client projects, one stage ============================== */

/**
 * Both client projects on one full-screen stage in their own deep colour, switched by tabs
 * instead of scrolled past: the real screens play in a browser window beside the story.
 */
export function ClientStage() {
  const group = C.work.realWork
  const list = group.projects
  const [pi, setPi] = useState(0)
  const [at, setAt] = useState(0)
  const [hold, setHold] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()
  const p = list[pi]
  const sc = showcases[p.slug]
  const href = sc ? `#/work/${p.slug}` : p.href
  const reel = p.reel ?? []
  const stats = (sc?.stats ?? []).slice(0, 3)
  const screens = sc?.stats?.find((s) => s.label === 'screens')?.value
  const playing = inView && !hold && !reduce
  const pick = (k) => {
    setPi(k)
    setAt(0)
  }
  // each screen plays for a beat; after the last one the stage moves on to the other project
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (at < reel.length - 1) setAt(at + 1)
      else pick((pi + 1) % list.length)
    }, 2800)
    return () => clearTimeout(t)
  }, [playing, at, pi, reel.length, list.length])
  const swipe = useRef(null)
  const bg = deepTone(p.tint, 0.15)

  return (
    <section id={group.id} ref={ref} className="relative scroll-mt-0 overflow-hidden text-white">
      <motion.div aria-hidden className="absolute inset-0" animate={{ background: bg }} transition={{ duration: 0.8 }} />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full opacity-35 blur-3xl"
        animate={{ background: p.tint }}
        transition={{ duration: 0.8 }}
      />
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-5 py-16 md:px-10 md:py-20">
        {/* heading and the project switch */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[12.5px] text-white/60">
              client work · {String(pi + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.045em] text-white">{group.heading}</h2>
          </div>
          <div role="tablist" aria-label="Client projects" className="flex w-full gap-1 rounded-full bg-black/25 p-1 ring-1 ring-white/10 md:w-auto">
            {list.map((x, k) => (
              <button
                key={x.slug}
                role="tab"
                type="button"
                aria-selected={k === pi}
                onClick={() => pick(k)}
                className="relative flex-1 rounded-full px-5 py-2.5 font-mono text-[12.5px] md:flex-none"
              >
                {k === pi && <motion.span layoutId="client-tab" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative transition-colors duration-300" style={{ color: k === pi ? deepTone(x.tint, 0.2) : 'rgba(255,255,255,0.75)' }}>
                  {x.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid flex-1 items-center gap-10 md:mt-14 md:grid-cols-[0.9fr_1.25fr] md:gap-14">
          {/* the story */}
          <AnimatePresence mode="wait">
            <motion.div
              key={p.slug}
              className="order-2 md:order-1"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <p className="font-mono text-[12.5px] text-white/65">
                {p.client} <span className="text-white/35">·</span> {p.tags.join(' · ')}
              </p>
              <h3 className="mt-3 font-display text-[clamp(3rem,6.4vw,6rem)] font-medium leading-[0.9] tracking-[-0.06em] text-white">{p.title}</h3>
              <p className="mt-5 max-w-[46ch] text-[15.5px] leading-[1.65] text-white/80">{p.description}</p>
              {stats.length > 0 && (
                <dl className="mt-7 grid max-w-md grid-cols-3 border-t border-white/15">
                  {stats.map((s, k) => (
                    <div key={s.label} className={clsx('pt-4', k > 0 && 'border-l border-white/15 pl-4 md:pl-6')}>
                      <dd className="font-display text-[clamp(1.9rem,3vw,2.8rem)] font-medium leading-none tracking-[-0.045em] tabular-nums text-white">{s.value}</dd>
                      <dt className="mt-1.5 font-mono text-[12px] text-white/60">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
              <a
                href={href}
                className="mt-8 inline-flex w-full items-center justify-between gap-4 rounded-full bg-white px-6 py-3.5 font-mono text-[13px] font-medium transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
                style={{ color: bg }}
              >
                {screens ? `see all ${screens} screens` : 'see the screens'}
                <ArrowUpRight className="size-4" />
              </a>
            </motion.div>
          </AnimatePresence>

          {/* the screens */}
          <div
            className="order-1 md:order-2"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
            onPointerLeave={() => setHold(false)}
            onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (swipe.current == null) return
              const dx = e.changedTouches[0].clientX - swipe.current
              swipe.current = null
              if (Math.abs(dx) > 50) pick((pi + (dx < 0 ? 1 : list.length - 1)) % list.length)
            }}
          >
            <motion.a
              key={p.slug}
              href={href}
              aria-label={`see the ${p.title} screens`}
              className="block overflow-hidden rounded-xl bg-black/40 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
              initial={{ opacity: 0, y: 30, rotate: 1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-3.5 py-2.5">
                <span className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                </span>
                <span className="mx-auto truncate rounded-md bg-white/10 px-3 py-0.5 font-mono text-[11.5px] text-white/70">{p.url}</span>
                <span className="w-[42px]" />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                {reel.map((r, k) => (
                  <motion.img
                    key={r.src}
                    src={img(r.src)}
                    alt={k === at ? `${p.title}: ${r.label}` : ''}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 size-full object-cover object-top"
                    initial={false}
                    animate={{ opacity: k === at ? 1 : 0, scale: k === at ? 1 : 1.04 }}
                    transition={{ duration: 0.7, ease: EASE_OUT }}
                  />
                ))}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${p.slug}-${at}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1.5 font-mono text-[11.5px] text-white backdrop-blur-sm"
                  >
                    {reel[at]?.label}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.a>
            <div className="mt-3 flex gap-1.5">
              {reel.map((r, k) => (
                <button key={r.src} type="button" aria-label={`show ${r.label}`} onClick={() => setAt(k)} className="relative h-6 flex-1">
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15">
                    <motion.span
                      key={`${p.slug}-${k}-${at}-${playing}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-white"
                      initial={{ width: k < at ? '100%' : '0%' }}
                      animate={{ width: k <= at ? '100%' : '0%' }}
                      transition={{ duration: k === at && playing ? 2.8 : 0.3, ease: 'linear' }}
                    />
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-1 font-mono text-[11.5px] text-white/50 md:hidden">swipe the screen for the other project</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================== coca-cola: everything pours out of the bottle ============================== */

export const COKE_RED = '#e41e26'

/** The glossy red disc behind the bottle, beaded with water. */
function Disc({ className }) {
  const drops = Array.from({ length: 22 }, (_, i) => [((i * 53) % 86) + 7, ((i * 37) % 80) + 10, 4 + ((i * 7) % 10)])
  return (
    <div aria-hidden className={clsx('rounded-full shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]', className)} style={{ background: 'radial-gradient(circle at 34% 28%, #ff6a5e 0%, #ec2b2b 38%, #c0121c 72%, #8d0c14 100%)' }}>
      {drops.map(([x, y, d], k) => (
        <span
          key={k}
          className="absolute rounded-full"
          style={{ left: `${x}%`, top: `${y}%`, width: d, height: d * 1.15, background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.2) 45%, rgba(120,0,0,0.25) 100%)' }}
        />
      ))}
      <span className="absolute left-[14%] top-[10%] h-[30%] w-[42%] rotate-[-24deg] rounded-full bg-white/15 blur-2xl" />
    </div>
  )
}

/** Fizz: small bubbles rising out of the neck. */
function Fizz({ n = 14 }) {
  return (
    <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 h-[40vh] w-40 -translate-x-1/2">
      {Array.from({ length: n }, (_, i) => (
        <span
          key={i}
          className="fizz absolute bottom-0 rounded-full border border-white/70"
          style={{ left: `${(i * 37) % 90}%`, width: 4 + ((i * 5) % 9), height: 4 + ((i * 5) % 9), animationDelay: `${(i * 0.37) % 3}s`, animationDuration: `${2.6 + ((i * 7) % 10) / 5}s` }}
        />
      ))}
    </div>
  )
}

/** One fact card, flying out of the bottle's neck to its place as the section scrolls. */
function Pour({ progress, range, slot, neck, children, className }) {
  // slot and neck are centres in vw / vh of the sticky stage
  const x = useTransform(progress, range, [`${neck[0] - slot[0]}vw`, '0vw'])
  const y = useTransform(progress, range, [`${neck[1] - slot[1]}vh`, '0vh'])
  const scale = useTransform(progress, range, [0.15, 1])
  const opacity = useTransform(progress, [range[0], range[0] + (range[1] - range[0]) * 0.35], [0, 1])
  const rotate = useTransform(progress, range, [slot[0] < neck[0] ? -18 : 18, 0])
  return (
    <motion.div
      className={clsx('absolute -translate-x-1/2 -translate-y-1/2', className)}
      style={{ left: `${slot[0]}vw`, top: `${slot[1]}vh`, x, y, scale, opacity, rotate }}
    >
      {children}
    </motion.div>
  )
}

/** The facts as cards, used by the scroll stage and by the phone / reduced-motion layout. */
function useFacts() {
  const E = C.experience
  return [
    {
      id: 'role',
      card: (
        <div className="w-[min(30vw,400px)] rounded-2xl bg-white p-5 text-[#141414] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
          <p className="font-mono text-[11.5px] text-black/55">{E.lead}</p>
          <p className="mt-2 font-display text-[clamp(1.4rem,2vw,1.9rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[#141414]">{E.role}</p>
          <p className="mt-3 font-mono text-[12px] leading-[1.65] text-black/70">{E.body}</p>
        </div>
      ),
    },
    {
      id: 'count',
      card: (
        <div className="rounded-2xl bg-[#141414] px-6 py-5 text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
          <p className="font-display text-[clamp(4rem,7vw,6.4rem)] font-medium leading-[0.85] tracking-[-0.07em] tabular-nums text-white">{E.designed}</p>
          <p className="mt-2 font-mono text-[12px] text-white/65">creatives made for the campaign</p>
        </div>
      ),
    },
    ...E.stats.map((st) => ({
      id: st.label,
      card: (
        <div className="w-[min(15vw,200px)] min-w-[150px] rounded-xl bg-white px-4 py-3.5 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.5)]">
          <p className="font-display text-[clamp(2rem,3vw,2.8rem)] font-medium leading-none tracking-[-0.045em] tabular-nums" style={{ color: COKE_RED }}>{st.value}</p>
          <p className="mt-1.5 font-mono text-[11.5px] leading-snug text-black/65">{st.label}</p>
        </div>
      ),
    })),
  ]
}

// where each fact lands on the stage (centres, vw / vh), in the order they pour out
const SLOTS = [
  [20, 34], // role
  [78, 30], // 162
  [16, 72],
  [30, 84],
  [70, 84],
  [84, 70],
]
const NECK = [50, 30]

/** The pinned bottle stage: the cap pops, then every fact pours out of the neck one after another. */
export function BottleStage() {
  const ref = useRef(null)
  const facts = useFacts()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const pop = useTransform(scrollYProgress, [0, 0.08, 0.14], [0.92, 1.04, 1])
  const tilt = useTransform(scrollYProgress, [0, 0.5, 1], [0, -6, 0])
  const [open, setOpen] = useState(false)
  useEffect(
    () =>
      scrollYProgress.on('change', (v) => {
        setOpen(v > 0.06)
      }),
    [scrollYProgress],
  )
  const step = 0.12
  return (
    <div ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <p className="absolute left-1/2 top-[13vh] -translate-x-1/2 font-mono text-[12px] text-white/80">scroll to pour</p>
        <Disc className="absolute left-1/2 top-[54%] size-[min(66vh,46vw)] -translate-x-1/2 -translate-y-1/2" />
        {/* the bottle, standing in the middle */}
        <motion.div className="absolute bottom-[7vh] left-1/2 h-[64vh] -translate-x-1/2" style={{ rotate: tilt, scale: pop, transformOrigin: '50% 90%' }}>
          {/* fizz rising off the top of the glass */}
          <div className="absolute left-1/2 top-[4%] h-0 w-0">{open && <Fizz />}</div>
          {/* a soft contact shadow so the glass stands on something */}
          <span aria-hidden className="absolute -bottom-[1.5%] left-1/2 h-[5%] w-[80%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-md" />
          <img src={img('coke/glass.png')} alt="" draggable={false} className="relative h-full w-auto max-w-none drop-shadow-[0_24px_30px_rgba(60,0,0,0.35)]" />
        </motion.div>
        {facts.map((f, k) => (
          <Pour key={f.id} progress={scrollYProgress} range={[0.12 + k * step, 0.12 + k * step + 0.14]} slot={SLOTS[k]} neck={NECK}>
            {f.card}
          </Pour>
        ))}
      </div>
    </div>
  )
}

/** Phones and reduced motion: the bottle on top, the facts stacking out of it as they scroll in. */
export function BottleStack() {
  const facts = useFacts()
  return (
    <div className="relative">
      <div className="relative mx-auto h-[320px] w-fit">
        <Disc className="absolute left-1/2 top-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute left-1/2 top-[6%] h-0 w-0">
          <Fizz n={10} />
        </div>
        <span aria-hidden className="absolute -bottom-1 left-1/2 h-4 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-md" />
        <img src={img('coke/glass.png')} alt="" loading="lazy" className="relative h-full w-auto drop-shadow-[0_20px_26px_rgba(60,0,0,0.35)]" />
      </div>
      <ul className="mt-6 flex flex-col items-center gap-3">
        {facts.map((f, k) => (
          <motion.li
            key={f.id}
            className="[&>div]:!w-full w-full max-w-[420px]"
            initial={{ opacity: 0, y: -40, scale: 0.6 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: 'spring', stiffness: 160, damping: 18, delay: k * 0.03 }}
          >
            {f.card}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
