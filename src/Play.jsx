import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { X } from 'lucide-react'
import clsx from 'clsx'
import { INDIA } from './indiaShape.js'
import { EASE_OUT, scrollToTarget } from './motion.jsx'
import * as C from './content.js'

/* ============================== places on the hero map ============================== */

// longitude/latitude to map units, with the same projection the map outline was drawn in
const geo = (lon, lat) => [(lon - INDIA.proj[0]) * INDIA.proj[2], (INDIA.proj[1] - lat) * INDIA.proj[3]]

// the places on the map that are part of the story; every line comes from this site
const PLACES = [
  { id: 'delhi', at: INDIA.delhi, name: 'new delhi', kicker: 'home base', lines: ['based here, working with teams anywhere', 'master of design, dtu · 2025–27'], href: '#education' },
  { id: 'jabalpur', at: geo(79.99, 23.18), name: 'jabalpur', kicker: 'where it started', lines: ['bachelor of design, iiit jabalpur', '2020–24 · multi-disciplinary design'], href: '#education' },
  { id: 'udaipur', at: geo(73.71, 24.58), name: 'udaipur', kicker: 'coca-cola ahm ’26', lines: ['head of communication design', '162 creatives · 2 days in udaipur'], href: '#experience' },
  { id: 'bangalore', at: geo(77.59, 12.97), name: 'bangalore', kicker: 'higlent ventures', lines: ['design consultant · 2026 – now', 'freelance, working remotely'], href: '#career' },
]

/**
 * Pins over the wide hero's dot map, placed with the same box the canvas draws the map in.
 * Each opens a small card about what happened there; they arrive once the map has formed.
 */
export function MapPlaces() {
  const ref = useRef(null)
  const [box, setBox] = useState(null)
  const [open, setOpen] = useState(null)
  const [ready, setReady] = useState(false)
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    const measure = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const b = { x: w * 0.55, y: h * 0.1, w: w * 0.42, h: h * 0.84 }
      const s = Math.min(b.w / INDIA.w, b.h / INDIA.h)
      setBox({ s, ox: b.x + (b.w - INDIA.w * s) / 2, oy: b.y + (b.h - INDIA.h * s) / 2 })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    const t = setTimeout(() => setReady(true), reduce ? 0 : 4300)
    return () => {
      ro.disconnect()
      clearTimeout(t)
    }
  }, [reduce])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-[5]">
      {box &&
        ready &&
        PLACES.map((p, i) => {
          const x = box.ox + p.at[0] * box.s
          const y = box.oy + p.at[1] * box.s
          const on = open === p.id
          const left = x > (ref.current?.clientWidth ?? 0) * 0.8
          return (
            <div key={p.id} className="absolute" style={{ left: x, top: y }}>
              <motion.button
                type="button"
                onClick={() => setOpen(on ? null : p.id)}
                aria-label={`${p.name} — ${p.kicker}`}
                aria-expanded={on}
                className="pointer-events-auto group absolute -left-4 -top-4 grid size-8 place-items-center rounded-full"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: i * 0.15 }}
              >
                {/* delhi already has its pin and label drawn on the map: only the hit area sits on it */}
                {p.id !== 'delhi' && (
                  <>
                    <span className="absolute size-5 animate-ping rounded-full bg-char/20 [animation-duration:2.4s]" />
                    <span className={clsx('relative size-2.5 rounded-full ring-2 ring-sand transition-transform group-hover:scale-150', on ? 'bg-ember' : 'bg-char')} />
                  </>
                )}
              </motion.button>
              <AnimatePresence>
                {on && (
                  <motion.div
                    role="dialog"
                    aria-label={p.name}
                    className={clsx('pointer-events-auto absolute top-5 w-[250px] rounded-xl bg-char p-4 text-sand shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]', left ? 'right-0' : '-left-4')}
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] text-sand/55">{p.kicker}</p>
                        <p className="mt-1 font-display text-[1.5rem] font-medium leading-none tracking-[-0.04em] text-sand">{p.name}</p>
                      </div>
                      <button type="button" onClick={() => setOpen(null)} aria-label="close" className="grid size-7 place-items-center rounded-full bg-sand/10 text-sand/80 hover:bg-sand/20">
                        <X className="size-3.5" />
                      </button>
                    </div>
                    <ul className="mt-3 space-y-1 font-mono text-[12px] leading-[1.6] text-sand/80">
                      {p.lines.map((l) => (
                        <li key={l}>— {l}</li>
                      ))}
                    </ul>
                    <a
                      href={p.href}
                      onClick={(e) => (e.preventDefault(), setOpen(null), scrollToTarget(p.href))}
                      className="mt-3 inline-block border-b border-sand/40 pb-0.5 font-mono text-[12px] text-sand hover:border-ember hover:text-ember"
                    >
                      read more ↓
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      {box && ready && !open && (
        <motion.p
          className="absolute bottom-[7%] right-[6%] font-mono text-[11.5px] text-char/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          tap a pin — four places, four chapters
        </motion.p>
      )}
    </div>
  )
}

/* ============================== section rail ============================== */

const RAIL = [
  { id: 'top', label: 'intro' },
  { id: 'work', label: 'case studies' },
  { id: 'career', label: 'experience' },
  { id: 'experience', label: 'coca-cola' },
  { id: 'services', label: 'services' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
]

/** A thin rail on the right edge of the home page: where you are, how far you've come, and a way to jump. */
export function SectionRail() {
  const [at, setAt] = useState(0)
  const [dark, setDark] = useState(false)
  const { scrollYProgress } = useScroll()
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.45
      let i = 0
      RAIL.forEach((r, k) => {
        const el = document.getElementById(r.id)
        if (el && el.getBoundingClientRect().top <= mid) i = k
      })
      setAt(i)
      // the rail turns light over the dark bands (the work panels, coca-cola, contact)
      const under = document.elementsFromPoint(window.innerWidth - 30, window.innerHeight / 2).find((e) => e.tagName === 'SECTION')
      setDark(Boolean(under && !under.classList.contains('on-paper')))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav aria-label="Page sections" className={clsx('group/rail fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 transition-colors duration-500 lg:block', dark ? 'text-white' : 'text-[#141414]')}>
      <div className="relative flex flex-col gap-4 pr-3">
        <span aria-hidden className="absolute right-0 top-1 bottom-1 w-px bg-current opacity-20" />
        <motion.span aria-hidden className="absolute right-0 top-1 bottom-1 w-px origin-top bg-current" style={{ scaleY: fill }} />
        {RAIL.map((r, i) => {
          const on = i === at
          return (
            <a
              key={r.id}
              href={`#${r.id}`}
              onClick={(e) => (e.preventDefault(), scrollToTarget(r.id === 'top' ? 0 : `#${r.id}`))}
              className="group flex items-center justify-end gap-3"
              aria-current={on ? 'true' : undefined}
            >
              {/* the labels only come out when the rail is hovered, so they never sit over the page */}
              <span
                className={clsx(
                  'rounded px-1.5 py-0.5 font-mono text-[11.5px] opacity-0 transition-all duration-300 group-hover/rail:opacity-100',
                  dark ? 'bg-black/60' : 'bg-[#eeece6]/90',
                  on ? 'group-hover/rail:opacity-100' : 'translate-x-1 group-hover/rail:translate-x-0 group-hover/rail:opacity-60 group-hover:!opacity-100',
                )}
              >
                {r.label}
              </span>
              <span className={clsx('block h-px bg-current transition-all duration-300', on ? 'w-6' : 'w-2.5 opacity-40 group-hover:w-4 group-hover:opacity-80')} />
            </a>
          )
        })}
      </div>
    </nav>
  )
}

/* ============================== easter egg ============================== */

const SECRET = 'hello'

/** Type "hello" anywhere on the site (outside a text field) and the site says hello back. */
export function EasterEgg() {
  const [open, setOpen] = useState(false)
  const typed = useRef('')
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return
      if (e.key.length !== 1) return
      typed.current = (typed.current + e.key.toLowerCase()).slice(-SECRET.length)
      if (typed.current === SECRET) {
        typed.current = ''
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => setOpen(false), 7000)
    return () => clearTimeout(t)
  }, [open])
  return (
    <AnimatePresence>
      {open && (
        <>
          <Burst key="burst" />
          <motion.div
            key="toast"
            role="status"
            className="fixed bottom-6 left-1/2 z-[95] w-[min(92vw,380px)] -translate-x-1/2 rounded-2xl bg-[#141414] p-5 text-[#eeece6] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <p className="font-display text-[1.6rem] font-medium leading-none tracking-[-0.04em] text-[#eeece6]">hello to you too 👋</p>
            <p className="mt-2 font-mono text-[12.5px] leading-[1.6] text-[#eeece6]/70">you found the secret. if you typed that, you should probably say it to me properly.</p>
            <div className="mt-4 flex items-center gap-3">
              <a href={C.links.getInTouch} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center rounded-full bg-[#eeece6] px-4 font-mono text-[12.5px] text-[#141414] hover:bg-white">
                say hello →
              </a>
              <button type="button" onClick={() => setOpen(false)} className="font-mono text-[12.5px] text-[#eeece6]/60 hover:text-[#eeece6]">
                close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/** A quick burst of little squares from a point (the middle of the screen by default). */
export function Burst({ x, y, n = 26 }) {
  const reduce = useReducedMotion()
  if (reduce) return null
  const cx = x ?? window.innerWidth / 2
  const cy = y ?? window.innerHeight * 0.7
  const colors = ['#e03024', '#f6a53a', '#141414', '#8fb0ff', '#8fbf9f']
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[94]">
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.4
        const d = 90 + Math.random() * 160
        return (
          <motion.span
            key={i}
            className="absolute size-2 rounded-[2px]"
            style={{ left: cx, top: cy, background: colors[i % colors.length] }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
            animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d + 60, opacity: 0, rotate: 360 * (Math.random() > 0.5 ? 1 : -1), scale: 0.6 }}
            transition={{ duration: 1.1 + Math.random() * 0.5, ease: [0.15, 0.7, 0.3, 1] }}
          />
        )
      })}
    </div>
  )
}
