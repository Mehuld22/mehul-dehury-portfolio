import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { FlaskConical, Leaf, Minus, Plus, Truck } from 'lucide-react'
import clsx from 'clsx'

/**
 * The premium ullu product page, live: a bottle you can drag to tilt, the product's name set huge behind it,
 * a dose finder on the "start low, go slow" ladder, sizes, subscribe and a bag that fills.
 * Every product fact comes from the case study's own shop and product pages.
 */

const CREAM = '#f5f1ea'
const FOREST = '#123d27'
const GOLD = '#b0893f'
const serif = "'Newsreader', Georgia, serif"
const sans = "'DM Sans', system-ui, sans-serif"

const PRODUCTS = [
  {
    key: 'relief',
    n: '01',
    name: 'CBD Relief Oil',
    need: 'pain & recovery',
    spectrum: 'full spectrum',
    perMl: 16.6,
    thc: 'THC 0.08%',
    body: 'A full-spectrum hemp leaf extract in cold-pressed hemp seed oil. Made for joint and muscle discomfort that keeps you up at night — slow-acting, steady and non-intoxicating.',
    rating: '4.8',
    reviews: 412,
    badge: 'bestseller',
    ink: FOREST,
    cap: '#1d5a43',
    glass: '#1c1a17',
    stripe: '#141414',
    sizes: [
      { label: '10 ml · 250 mg', ml: 10, price: 599 },
      { label: '30 ml · 500 mg', ml: 30, price: 1499, was: 1799 },
      { label: '30 ml · 1000 mg', ml: 30, price: 2399 },
    ],
    start: 1,
    lab: [
      ['CBD · cannabidiol', '16.6 mg', '498 mg', 'within label'],
      ['CBG · cannabigerol', '0.9 mg', '27 mg', 'within label'],
      ['CBN · cannabinol', '0.3 mg', '9 mg', 'within label'],
      ['Δ9-THC', '0.08%', '—', 'below 0.3% limit'],
    ],
  },
  {
    key: 'everyday',
    n: '02',
    name: 'Everyday Oil',
    need: 'thc-free',
    spectrum: 'broad spectrum',
    perMl: 8.3,
    thc: 'THC 0%',
    body: 'A broad-spectrum oil: 250 mg of CBD in 30 ml, with no THC at all.',
    rating: '4.5',
    reviews: 206,
    badge: 'new',
    ink: '#3f6b55',
    cap: '#2c7a61',
    glass: '#24302a',
    stripe: '#2f4b3e',
    sizes: [{ label: '30 ml · 250 mg', ml: 30, price: 999 }],
    start: 0,
    lab: [
      ['CBD · cannabidiol', '8.3 mg', '250 mg', 'within label'],
      ['Δ9-THC', '0%', '—', 'THC-free'],
    ],
  },
]

// the "start low, go slow" ladder from the product page
const LADDER = [
  { days: 'days 1–3', drops: 5, mg: 8 },
  { days: 'days 4–6', drops: 7, mg: 12 },
  { days: 'days 7–9', drops: 10, mg: 17 },
  { days: 'day 10 +', drops: 12, mg: 20 },
]

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

function Bottle({ p, size, drops }) {
  const tall = size.ml === 10 ? 0.82 : 1
  return (
    <svg viewBox="0 0 200 440" className="h-full w-auto overflow-visible" aria-hidden>
      <g transform={`translate(100 440) scale(${tall}) translate(-100 -440)`}>
        {/* dropper bulb and collar */}
        <motion.rect x="76" y="6" width="48" height="74" rx="24" animate={{ fill: p.cap }} />
        <rect x="84" y="14" width="8" height="54" rx="4" fill="#fff" opacity=".18" />
        <motion.rect x="66" y="72" width="68" height="40" rx="8" animate={{ fill: p.cap }} />
        <rect x="66" y="86" width="68" height="3" fill="#000" opacity=".18" />
        <rect x="66" y="96" width="68" height="3" fill="#000" opacity=".18" />
        <rect x="80" y="110" width="40" height="14" fill="#0f0f0f" />
        {/* glass */}
        <motion.path
          d="M60 130 Q60 122 70 122 H130 Q140 122 140 130 V138 Q178 150 178 196 V404 Q178 428 154 428 H46 Q22 428 22 404 V196 Q22 150 60 138 Z"
          animate={{ fill: p.glass }}
        />
        <path d="M34 196 Q34 160 62 150 V416 Q34 416 34 396 Z" fill="#fff" opacity=".07" />
        {/* label */}
        <rect x="30" y="206" width="140" height="188" rx="6" fill="#f4f1ea" />
        <clipPath id={`lbl-${p.key}`}>
          <rect x="30" y="206" width="140" height="188" rx="6" />
        </clipPath>
        <g clipPath={`url(#lbl-${p.key})`}>
          {[0, 1, 2, 3].map((i) => (
            <motion.path
              key={i}
              d={`M${112 + i * 17} 206 C ${100 + i * 17} 260, ${132 + i * 17} 300, ${116 + i * 17} 394 L ${126 + i * 17} 394 C ${142 + i * 17} 300, ${110 + i * 17} 260, ${122 + i * 17} 206 Z`}
              animate={{ fill: p.stripe }}
            />
          ))}
        </g>
        <text x="40" y="232" fontFamily={sans} fontSize="8" letterSpacing="2" fill="#141414">
          PREMIUM
        </text>
        <text x="40" y="256" fontFamily={serif} fontSize="20" fill="#141414">
          {p.key === 'relief' ? 'Relief' : 'Everyday'}
        </text>
        <text x="40" y="276" fontFamily={serif} fontSize="20" fill="#141414">
          oil
        </text>
        <text x="40" y="362" fontFamily={sans} fontSize="7.5" letterSpacing="1" fill="#141414">
          {p.spectrum.toUpperCase()}
        </text>
        <text x="40" y="376" fontFamily={sans} fontSize="7.5" letterSpacing="1" fill="#141414" opacity=".7">
          {size.label.toUpperCase()}
        </text>
        {/* today's dose, as drops on the glass */}
        <g>
          {Array.from({ length: 12 }, (_, i) => (
            <motion.circle
              key={i}
              cx={44 + (i % 6) * 9}
              cy={i < 6 ? 304 : 316}
              r="3"
              animate={{ fill: i < drops ? p.ink : '#d8d2c4', scale: i < drops ? 1 : 0.7 }}
              transition={{ delay: i * 0.03 }}
            />
          ))}
        </g>
      </g>
    </svg>
  )
}

export default function UlluProduct() {
  const [pi, setPi] = useState(0)
  const p = PRODUCTS[pi]
  const [si, setSi] = useState(p.start)
  const [rung, setRung] = useState(0)
  const [sub, setSub] = useState(true)
  const [qty, setQty] = useState(1)
  const [bag, setBag] = useState(2)
  const [hop, setHop] = useState(0)
  const reduce = useReducedMotion()
  const size = p.sizes[Math.min(si, p.sizes.length - 1)]
  const unit = sub ? Math.round((size.price * 0.9) / 10) * 10 - 1 : size.price
  const step = LADDER[rung]

  // drag to tilt
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 140, damping: 14 })
  const sry = useSpring(ry, { stiffness: 140, damping: 14 })
  const shadow = useTransform(sry, [-35, 0, 35], [0.75, 1, 0.75])
  const start = { x: 0, y: 0, on: false }
  const [drag, setDrag] = useState(start)

  const choose = (k) => {
    setPi(k)
    setSi(PRODUCTS[k].start)
  }

  return (
    <div className="keep-dark overflow-hidden rounded-2xl !text-[#141414] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.5)] ring-1 ring-black/10" style={{ background: CREAM, fontFamily: sans, textTransform: 'none' }}>
      {/* the store's own bar */}
      <div className="flex items-center justify-between px-5 py-3.5 text-[11px] tracking-[0.18em] text-white/85 md:px-8" style={{ background: FOREST }}>
        <span className="hidden md:inline">COLLECTION · HEMP 101 · IS IT LEGAL?</span>
        <span style={{ fontFamily: serif, letterSpacing: 0 }} className="text-[17px] tracking-normal text-white">
          Premium Ullu
        </span>
        <motion.span key={bag} initial={{ scale: 1.35 }} animate={{ scale: 1 }} className="tabular-nums">
          BAG ({bag})
        </motion.span>
      </div>

      <div className="grid md:grid-cols-[1.15fr_1fr]">
        {/* the stage */}
        <div
          className="relative flex h-[420px] cursor-grab touch-pan-y select-none items-center justify-center overflow-hidden active:cursor-grabbing md:h-auto md:min-h-[640px]"
          style={{ background: '#e3e8e3', perspective: 1100 }}
          onPointerDown={(e) => {
            setDrag({ x: e.clientX, y: e.clientY, on: true })
            e.currentTarget.setPointerCapture?.(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (!drag.on || reduce) return
            ry.set(Math.max(-35, Math.min(35, (e.clientX - drag.x) * 0.35)))
            rx.set(Math.max(-14, Math.min(14, -(e.clientY - drag.y) * 0.15)))
          }}
          onPointerUp={() => {
            setDrag(start)
            rx.set(0)
            ry.set(0)
          }}
          onPointerCancel={() => {
            setDrag(start)
            rx.set(0)
            ry.set(0)
          }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={p.key}
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center leading-[0.82]"
              style={{ fontFamily: serif, color: p.ink, fontSize: 'clamp(4.5rem, 13vw, 12rem)', letterSpacing: '-0.04em' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 0.9, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}>
              {p.key === 'relief' ? (
                <>
                  Relief
                  <br />
                  <em className="font-light">oil</em>
                </>
              ) : (
                <>
                  Every
                  <br />
                  <em className="font-light">day</em>
                </>
              )}
            </motion.p>
          </AnimatePresence>
          <motion.div
            key={`${p.key}-${hop}`}
            className="relative z-10 h-[300px] md:h-[440px]"
            style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
            initial={hop ? { y: 0 } : { y: 24, opacity: 0 }}
            animate={hop ? { y: [0, -26, 0] } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <Bottle p={p} size={size} drops={step.drops} />
          </motion.div>
          <motion.span aria-hidden className="absolute bottom-[10%] h-5 w-44 rounded-[50%] bg-black/25 blur-md" style={{ scaleX: shadow }} />
          {p.badge && (
            <span className="absolute left-5 top-5 px-2.5 py-1 text-[10px] tracking-[0.18em] text-white" style={{ background: FOREST }}>
              {p.badge.toUpperCase()}
            </span>
          )}
          <span className="absolute bottom-4 text-[11px] tracking-[0.14em] text-black/45">DRAG TO TILT</span>
        </div>

        {/* the details */}
        <div className="flex flex-col gap-5 p-5 md:p-9">
          <div className="flex gap-3" role="radiogroup" aria-label="product">
            {PRODUCTS.map((q, k) => (
              <button
                key={q.key}
                type="button"
                role="radio"
                aria-checked={k === pi}
                onClick={() => choose(k)}
                className={clsx('flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 text-[12.5px] transition-colors', k === pi ? 'border-[#141414] bg-white' : 'border-black/15 text-black/55 hover:border-black/40')}>
                <span className="grid size-7 place-items-center rounded-full" style={{ background: q.cap }}>
                  <span className="h-3.5 w-2 rounded-[3px] bg-white/85" />
                </span>
                {q.name}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
              <p className="flex flex-wrap items-center gap-2 text-[10.5px] tracking-[0.16em] text-black/60">
                <span style={{ fontFamily: serif, color: p.ink }} className="text-[20px] tracking-normal">
                  {p.n}
                </span>
                <span className="border border-black/20 px-2 py-0.5">{p.need.toUpperCase()}</span>
                <span className="border border-black/20 px-2 py-0.5">{p.spectrum.toUpperCase()}</span>
              </p>
              <h4 className="mt-3 text-[clamp(2.2rem,4vw,3.2rem)] leading-none tracking-[-0.03em]" style={{ fontFamily: serif }}>
                {p.name}
              </h4>
              <p className="mt-2.5 text-[13px] text-black/60">
                <span style={{ color: GOLD }}>★★★★★</span> <b className="text-black">{p.rating}</b> · {p.reviews} reviews
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-black/70">{p.body}</p>
            </motion.div>
          </AnimatePresence>

          <div>
            <p className="text-[12px] font-semibold">Size</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {p.sizes.map((s, k) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSi(k)}
                  aria-pressed={size === s}
                  className={clsx('border bg-white px-3 py-2.5 text-left transition-colors', size === s ? 'border-[#141414] ring-1 ring-[#141414]' : 'border-black/12 hover:border-black/40')}>
                  <span className="block text-[12.5px] font-semibold">{s.label}</span>
                  <span className="text-[11px] text-black/50">{rupees(s.price)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* the dose finder */}
          <div className="rounded-sm p-4 text-white" style={{ background: FOREST }}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-[12px] tracking-[0.14em] text-white/60">FIND YOUR DOSE · START LOW, GO SLOW</p>
            </div>
            <div className="mt-3 flex items-end gap-4">
              <p style={{ fontFamily: serif }} className="text-[2.6rem] leading-none">
                <motion.span key={step.drops} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="inline-block tabular-nums">
                  {step.drops}
                </motion.span>{' '}
                <em className="font-light">drops</em>
              </p>
              <p className="pb-1 text-[12px] text-white/65">
                {step.days}
                {p.key === 'relief' && ` · ≈ ${step.mg} mg CBD`}
              </p>
            </div>
            <input
              type="range"
              min={0}
              max={LADDER.length - 1}
              step={1}
              value={rung}
              onChange={(e) => setRung(+e.target.value)}
              aria-label="day of the dosage ladder"
              className="mt-3 w-full accent-white"
            />
            <div className="mt-1 grid grid-cols-4 text-[10.5px] text-white/50">
              {LADDER.map((l, k) => (
                <button key={l.days} type="button" onClick={() => setRung(k)} className={clsx('text-left', k === rung && 'text-white')}>
                  {l.days}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSub((v) => !v)}
            aria-pressed={sub}
            className={clsx('flex items-center gap-3 border px-4 py-3 text-left transition-colors', sub ? 'border-[#123d27] bg-[#e7ede8]' : 'border-black/12 bg-white')}>
            <span className={clsx('grid size-4 shrink-0 place-items-center rounded-full border-2', sub ? 'border-[#123d27]' : 'border-black/30')}>
              {sub && <span className="size-1.5 rounded-full" style={{ background: FOREST }} />}
            </span>
            <span className="flex-1 text-[13px]">
              <b>Subscribe &amp; save 10%</b> — every 30 days
              <span className="block text-[11px] text-black/50">skip, pause or cancel anytime</span>
            </span>
          </button>

          <div className="flex gap-2">
            <div className="flex items-center border border-black/15 bg-white">
              <button type="button" aria-label="one fewer" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-11 place-items-center">
                <Minus className="size-3.5" />
              </button>
              <span className="w-6 text-center text-[13px] tabular-nums">{qty}</span>
              <button type="button" aria-label="one more" onClick={() => setQty((q) => Math.min(9, q + 1))} className="grid size-11 place-items-center">
                <Plus className="size-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setBag((b) => b + qty)
                setHop((h) => h + 1)
              }}
              className="flex flex-1 items-center justify-between px-5 text-[12px] tracking-[0.16em] text-white transition-opacity hover:opacity-90"
              style={{ background: FOREST }}>
              ADD TO BAG
              <span className="tabular-nums tracking-normal">{rupees(unit * qty)}</span>
            </button>
          </div>
          <p className="-mt-2 text-[11px] text-black/45">a live concept of the product page — the bag fills, but nothing here can be bought.</p>

          <div className="grid grid-cols-3 gap-2 text-[11.5px]">
            {[
              [FlaskConical, p.thc, p.key === 'relief' ? 'batch UL-2611' : 'THC-free'],
              [Leaf, 'leaf extract', 'outside NDPS scope'],
              [Truck, 'ships in 24 h', 'plain packaging'],
            ].map(([Icon, a, b]) => (
              <div key={a} className="border border-black/10 bg-white p-3">
                <Icon className="size-3.5" style={{ color: FOREST }} />
                <p className="mt-2 font-semibold">{a}</p>
                <p className="text-black/50">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* the lab report */}
      <div className="border-t border-black/10 px-5 py-7 md:px-9">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="text-[clamp(1.5rem,2.4vw,2rem)] leading-none tracking-[-0.02em]" style={{ fontFamily: serif }}>
            What’s in the bottle.
          </p>
          <p className="text-[10.5px] tracking-[0.16em] text-black/50">LAB REPORT{p.key === 'relief' ? ' · BATCH UL-2611' : ''}</p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-[12.5px]">
            <thead className="text-[10px] tracking-[0.16em] text-black/50">
              <tr className="border-b border-black/10">
                <th className="py-2 font-normal">COMPOUND</th>
                <th className="py-2 font-normal">PER ML</th>
                <th className="py-2 font-normal">PER BOTTLE</th>
                <th className="py-2 font-normal">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {p.lab.map((r) => (
                <tr key={r[0]} className="border-b border-black/5">
                  <td className="py-2.5 font-semibold">{r[0]}</td>
                  <td className="py-2.5">{r[1]}</td>
                  <td className="py-2.5">{r[2]}</td>
                  <td className="py-2.5" style={{ color: FOREST }}>
                    ✓ {r[3]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
