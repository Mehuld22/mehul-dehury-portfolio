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

/* ---------- the glass, drawn in code so it can move ---------- */

const GLASS = 'M34 24 L266 24 C262 124 248 222 232 300 C224 350 222 420 222 468 L222 500 Q222 512 210 512 L90 512 Q78 512 78 500 L78 468 C78 420 76 350 68 300 C52 222 38 124 34 24 Z'
const INNER = 'M40 6 L260 6 L258 30 C254 128 241 224 225 300 C217 350 215 420 215 466 L85 466 C85 420 83 350 75 300 C59 224 46 128 42 30 L40 6 Z'
// ice cubes floating in the top of the cola: x, size, tilt
const ICE = [
  [70, 46, -14], [118, 52, 8], [172, 48, -6], [214, 40, 18], [96, 38, 24], [150, 42, -20],
]

/**
 * A glass of cola, drawn to match the photo: bell glass, cola with amber light through the ice,
 * a foam head, the white script, condensation. It drains as `level` falls, its surface sloshes
 * against `tilt`, and every tap drops another cube of ice in with a splash.
 */
export function ColaGlass({ level = 1, tilt = 0, drops = [], className }) {
  // liquid surface: full sits just under the rim, empty just above the base
  const surface = 44 + (1 - level) * 380
  return (
    <svg viewBox="0 0 300 530" className={className} aria-hidden style={{ overflow: 'visible' }}>
      <defs>
        <clipPath id="cola-inner">
          <path d={INNER} />
        </clipPath>
        <clipPath id="cola-glass">
          <path d={GLASS} />
        </clipPath>
        <linearGradient id="cola-body" x1="0" x2="1">
          <stop offset="0" stopColor="#1a0603" />
          <stop offset="0.22" stopColor="#4a1608" />
          <stop offset="0.5" stopColor="#7a2c0e" />
          <stop offset="0.78" stopColor="#4a1608" />
          <stop offset="1" stopColor="#150402" />
        </linearGradient>
        <linearGradient id="cola-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id="cola-amber" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f0a040" stopOpacity="0.75" />
          <stop offset="1" stopColor="#c0601a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cola-foam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3dc" />
          <stop offset="1" stopColor="#c99a62" />
        </linearGradient>
        <linearGradient id="cola-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="cola-drop" cx="0.35" cy="0.3" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </radialGradient>
      </defs>

      {/* empty glass reads as faint clear glass */}
      <path d={GLASS} fill="rgba(255,255,255,0.10)" />

      {/* the cola, clipped to the inside of the glass */}
      <g clipPath="url(#cola-inner)">
        <motion.g initial={false} animate={{ y: surface, rotate: -tilt * 0.9 }} transition={{ type: 'spring', stiffness: 70, damping: 9 }} style={{ transformOrigin: '150px 0px', transformBox: 'view-box' }}>
          {/* body from the surface down */}
          <rect x="-60" y="0" width="420" height="520" fill="url(#cola-body)" />
          {/* light through the ice */}
          {[[90, 90, 60], [190, 150, 54], [130, 230, 64], [200, 300, 46], [100, 330, 50], [160, 390, 40]].map(([x, y, r], k) => (
            <ellipse key={k} cx={x} cy={y} rx={r} ry={r * 0.8} fill="url(#cola-amber)" />
          ))}
          {/* ice packed through the glass, lit amber at its edges */}
          {[[78, 60, 46, 12], [128, 48, 52, -8], [186, 56, 48, 20], [226, 70, 38, -14], [98, 118, 50, -20], [160, 112, 54, 10], [214, 130, 40, 26], [84, 180, 44, 8], [138, 176, 50, -16], [192, 190, 44, 14], [108, 240, 42, 22], [162, 246, 46, -10], [120, 300, 38, -4], [176, 310, 36, 18], [132, 360, 34, 12], [168, 380, 30, -18]].map(([x, y, sz, a], k) => (
            <g key={`c${k}`} transform={`rotate(${a} ${x} ${y})`}>
              <rect x={x - sz / 2} y={y - sz / 2} width={sz} height={sz} rx={sz * 0.2} fill="rgba(230,120,40,0.16)" stroke="rgba(255,190,110,0.55)" strokeWidth="1.6" />
              <path d={`M${x - sz / 2 + 4} ${y - sz / 2 + 6} L${x + sz / 2 - 8} ${y - sz / 2 + 4}`} stroke="rgba(255,235,200,0.75)" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
          {/* bubbles rising */}
          {Array.from({ length: 16 }, (_, k) => (
            <circle key={k} className="cola-bubble" cx={60 + ((k * 53) % 180)} cy={420} r={1.2 + (k % 3)} fill="none" stroke="#ffd9a0" strokeOpacity="0.7" style={{ animationDelay: `${(k * 0.41) % 3}s`, animationDuration: `${2.4 + (k % 5) * 0.5}s` }} />
          ))}
          <rect x="-60" y="0" width="420" height="520" fill="url(#cola-depth)" />
          {/* the foam head */}
          <path d="M-60 -10 Q 0 -20 60 -12 T 180 -13 T 300 -12 T 420 -10 L420 22 Q 360 28 300 23 T 180 24 T 60 23 T -60 22 Z" fill="url(#cola-foam)" />
          {Array.from({ length: 22 }, (_, k) => (
            <circle key={k} cx={20 + k * 12} cy={-4 + ((k * 7) % 9)} r={1.6 + (k % 3)} fill="#fff" fillOpacity="0.7" />
          ))}
          {/* ice riding on the surface */}
          {[...ICE, ...drops.map((d, k) => [d.x, 40 + (k % 3) * 4, d.r])].map(([x, sz, r], k) => (
            <g key={k} className="cola-bob" style={{ animationDelay: `${(k * 0.6) % 3}s` }}>
              <rect x={x - sz / 2} y={-sz * 0.55} width={sz} height={sz * 0.6} rx={sz * 0.18} transform={`rotate(${r} ${x} 0)`} fill="rgba(255,240,225,0.6)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
            </g>
          ))}
        </motion.g>
      </g>

      {/* the white script, on the glass itself */}
      <image href={img('coke/glass-script.png')} x="48" y="100" width="204" height="82" preserveAspectRatio="xMidYMid meet" opacity={0.96} />

      {/* the flutes and the light on the glass */}
      <g clipPath="url(#cola-glass)">
        {[92, 118, 150, 182, 208].map((x, k) => (
          <path key={k} d={`M${x} 300 C ${x - 2} 360, ${x + 2} 420, ${x} 466`} stroke="#fff" strokeOpacity={0.16} strokeWidth="5" fill="none" />
        ))}
        <path d="M50 40 C 60 140, 74 230, 84 300 S 90 420, 90 466" stroke="#fff" strokeOpacity="0.5" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M250 40 C 242 140, 228 230, 218 300" stroke="#fff" strokeOpacity="0.22" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* the thick glass base */}
        <rect x="70" y="466" width="160" height="50" fill="url(#cola-base)" />
        {/* condensation */}
        {Array.from({ length: 34 }, (_, k) => {
          const x = 50 + ((k * 61) % 200)
          const y = 60 + ((k * 97) % 390)
          const r = 1.4 + ((k * 13) % 7) * 0.5
          return <ellipse key={k} cx={x} cy={y} rx={r} ry={r * 1.3} fill="url(#cola-drop)" />
        })}
      </g>
      {/* rim and outline */}
      <ellipse cx="150" cy="24" rx="116" ry="5" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.5" />
      <path d={GLASS} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  )
}

/**
 * The glass with its hands-on layer: it leans toward the pointer and the cola sloshes back,
 * and a tap drops a cube of ice in with a splash and a burst of fizz.
 */
function InteractiveGlass({ level, className, hint = true }) {
  const [tilt, setTilt] = useState(0)
  const [drops, setDrops] = useState([])
  const [splash, setSplash] = useState(0)
  const reduce = useReducedMotion()
  const ref = useRef(null)
  useEffect(() => {
    if (reduce) return
    const move = (e) => {
      const el = ref.current
      if (!el) return
      const b = el.getBoundingClientRect()
      if (e.clientY < b.top - 200 || e.clientY > b.bottom + 200) return setTilt(0)
      const dx = (e.clientX - (b.left + b.width / 2)) / Math.max(300, b.width * 2)
      setTilt(Math.max(-9, Math.min(9, dx * 14)))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reduce])
  const drop = () => {
    const id = Date.now()
    setDrops((d) => [...d.slice(-5), { id, x: 70 + Math.random() * 160, r: Math.random() * 40 - 20 }])
    setSplash(id)
    setTilt((t) => (t > 0 ? -5 : 5))
    setTimeout(() => setTilt(0), 260)
  }
  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={drop}
      aria-label="drop an ice cube into the glass"
      className={clsx('group relative block cursor-pointer select-none', className)}
      animate={{ rotate: tilt * 0.6 }}
      transition={{ type: 'spring', stiffness: 120, damping: 12 }}
      style={{ transformOrigin: '50% 95%' }}
    >
      <span aria-hidden className="absolute -bottom-[1.5%] left-1/2 h-[5%] w-[70%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-md" />
      <ColaGlass level={level} tilt={tilt} drops={drops} className="relative h-full w-auto drop-shadow-[0_24px_30px_rgba(60,0,0,0.35)]" />
      {/* the falling cube and its splash */}
      <AnimatePresence>
        {splash > 0 && (
          <motion.span key={splash} aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.span
              className="block size-7 rounded-md border-2 border-white/80 bg-white/30 backdrop-blur-[1px]"
              initial={{ y: -140, rotate: -30, opacity: 1 }}
              animate={{ y: 30, rotate: 20, opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeIn' }}
            />
            {Array.from({ length: 10 }, (_, k) => {
              const a = Math.PI + (k / 9) * Math.PI
              return (
                <motion.span
                  key={k}
                  className="absolute left-3 top-8 size-2 rounded-full bg-[#ffe6c4]"
                  initial={{ x: 0, y: 0, opacity: 0 }}
                  animate={{ x: Math.cos(a) * (40 + (k % 3) * 18), y: [0, Math.sin(a) * 50, 30], opacity: [0, 1, 0] }}
                  transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
                />
              )
            })}
          </motion.span>
        )}
      </AnimatePresence>
      {hint && (
        <span className="absolute -right-4 top-[18%] translate-x-full whitespace-nowrap rounded-full bg-white px-3 py-1.5 font-mono text-[11.5px] text-[#141414] opacity-90 shadow-lg transition-transform group-hover:scale-105">
          tap to add ice {drops.length > 0 && `· ${drops.length}`}
        </span>
      )}
    </motion.button>
  )
}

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
  const [level, setLevel] = useState(1)
  useEffect(
    () =>
      scrollYProgress.on('change', (v) => {
        setOpen(v > 0.06)
        setLevel(Math.max(0.3, 1 - Math.max(0, v - 0.1) * 0.85))
      }),
    [scrollYProgress],
  )
  const step = 0.12
  return (
    <div ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <p className="absolute left-1/2 top-[13vh] -translate-x-1/2 font-mono text-[12px] text-white/80">scroll to pour · tap the glass for ice</p>
        <Disc className="absolute left-1/2 top-[54%] size-[min(66vh,46vw)] -translate-x-1/2 -translate-y-1/2" />
        {/* the bottle, standing in the middle */}
        <motion.div className="absolute bottom-[7vh] left-1/2 h-[64vh] -translate-x-1/2" style={{ rotate: tilt, scale: pop, transformOrigin: '50% 90%' }}>
          {/* fizz rising off the top of the glass */}
          <div className="absolute left-1/2 top-[4%] h-0 w-0">{open && <Fizz />}</div>
          {/* a soft contact shadow so the glass stands on something */}
          <InteractiveGlass level={level} className="h-full" />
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
        <InteractiveGlass level={0.9} hint={false} className="h-full" />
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
