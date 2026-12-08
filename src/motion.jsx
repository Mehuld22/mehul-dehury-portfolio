import { Fragment, createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import Lenis from 'lenis'
import clsx from 'clsx'

export const EASE_OUT = [0.22, 1, 0.36, 1]
export const EASE_IN_OUT = [0.76, 0, 0.24, 1]

/** Deterministic pseudo-random in [0,1) so particles/bars render the same on every load. */
export function rand(i, seed = 1) {
  const n = Math.sin(i * 12.9898 * seed + seed * 78.233) * 43758.5453
  return n - Math.floor(n)
}

const wrap = (min, max, v) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`

// Figma's exported phone mockups (wp-*) come out with opaque square corners;
// clip them to the bezel's own curve (58px on a 388×828 device) so the corners are transparent.
export const phoneClip = (name) =>
  name.startsWith('wp-') ? { borderRadius: '14.95% / 7.005%' } : name.startsWith('ecourts-') ? { borderRadius: '9% / 4%' } : undefined

/* ---------------- intro / preloader state ---------------- */

export const ReadyContext = createContext(false)
export const useReady = () => useContext(ReadyContext)

/* ---------------- smooth scroll (Lenis) ---------------- */

let lenisInstance = null

export function scrollToTarget(target) {
  if (lenisInstance) lenisInstance.scrollTo(target, { duration: 1.4, offset: 0 })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}

/** Jump without animation (used when switching pages). */
export function jumpTo(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : null
  const dest = typeof target === 'number' ? target : el ? el : 0
  if (lenisInstance) lenisInstance.scrollTo(dest, { immediate: true, force: true })
  else if (typeof dest === 'number') window.scrollTo(0, dest)
  else dest.scrollIntoView()
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      autoRaf: true,
    })
    lenisInstance = lenis
    return () => {
      lenisInstance = null
      lenis.destroy()
    }
  }, [])
  return null
}

/* ---------------- preloader: MD + 000→100 counter ---------------- */

export function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(true)
  const reduce = useReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = 'hidden'
    lenisInstance?.stop()
    let timer
    const controls = animate(0, 100, {
      duration: reduce ? 0.3 : 1.7,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(() => {
          setVisible(false)
          root.style.overflow = ''
          lenisInstance?.start()
          onDone()
        }, reduce ? 0 : 280)
      },
    })
    return () => {
      controls.stop()
      if (timer) clearTimeout(timer)
      root.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          id="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 1, ease: EASE_IN_OUT } }}
        >
          <motion.div
            className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/40"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
          >
            <span>portfolio</span>
            <span>©2026</span>
          </motion.div>
          <div className="flex items-center justify-center">
            <div className="flex overflow-hidden font-logo text-[28vw] leading-[0.85] md:text-[16vw]">
              {['M', 'D'].map((ch, i) => (
                <motion.span
                  key={ch}
                  className="inline-block"
                  initial={{ y: '110%', rotate: 8 }}
                  animate={{ y: '0%', rotate: 0 }}
                  exit={{ y: '-110%', transition: { duration: 0.7, ease: EASE_IN_OUT, delay: i * 0.05 } }}
                  transition={{ duration: 1, ease: EASE_OUT, delay: 0.1 + i * 0.1 }}
                >
                  {ch}
                </motion.span>
              ))}
            </div>
          </div>
          <motion.div
            className="flex items-end justify-between gap-6"
            exit={{ opacity: 0, y: 20, transition: { duration: 0.4 } }}
          >
            <div className="w-full max-w-xs">
              <p className="mb-3 text-sm text-white/50">crafting meaningful interactions</p>
              <div className="h-px w-full bg-white/10">
                <div
                  className="h-px origin-left bg-gradient-to-r from-ember to-lamp"
                  style={{ transform: `scaleX(${count / 100})` }}
                />
              </div>
            </div>
            <span className="font-display text-6xl tabular-nums leading-none md:text-8xl">
              {String(count).padStart(3, '0')}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------------- custom cursor (ring + dot, "view ↗" bubble) ---------------- */

const CURSOR_STATES = {
  default: { width: 38, height: 38, backgroundColor: 'rgba(255,255,255,0)', borderColor: 'rgba(255,255,255,0.45)' },
  hover: { width: 64, height: 64, backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.7)' },
  view: { width: 104, height: 104, backgroundColor: 'rgba(255,255,255,1)', borderColor: 'rgba(255,255,255,1)' },
}

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('default')
  const [label, setLabel] = useState('view')
  const [pressed, setPressed] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduce.matches) return
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e) => {
      const el = e.target?.closest?.('[data-cursor], a, button')
      if (!el) return setMode('default')
      if (el.dataset.cursor === 'view') {
        setLabel(el.dataset.cursorLabel ?? 'view')
        setMode('view')
      } else setMode('hover')
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    const leave = () => {
      x.set(-100)
      y.set(-100)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[210]" style={{ x: sx, y: sy }}>
        <motion.div
          className="absolute left-0 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border backdrop-blur-[1px]"
          animate={{ ...CURSOR_STATES[mode], scale: pressed ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          <AnimatePresence>
            {mode === 'view' && (
              <motion.span
                key={label}
                className="text-xs font-medium uppercase tracking-[0.2em] text-black"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
              >
                {label} ↗
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[211]" style={{ x, y }}>
        <motion.div
          className="absolute left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          animate={{ opacity: mode === 'view' ? 0 : 1 }}
        />
      </motion.div>
    </>
  )
}

/* ---------------- top scroll-progress bar ---------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-ember via-lamp to-ember"
      style={{ scaleX }}
    />
  )
}

/* ---------------- text reveals ---------------- */

const normalize = (w) => w.replace(/[^\p{L}\p{N}’']/gu, '').toLowerCase()

/** Words slide up out of a mask with a slight rotation. */
export function RevealWords({ text, as = 'h2', className, delay = 0, stagger = 0.05, play, highlight = [] }) {
  const Tag = motion[as]
  const words = text.split(' ')
  const trigger =
    play === undefined
      ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } }
      : { animate: play ? 'show' : 'hidden' }
  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="-mb-[0.24em] -mr-[0.12em] inline-block overflow-hidden pb-[0.24em] pr-[0.12em] align-top">
            <motion.span
              className={clsx(
                'inline-block origin-bottom-left will-change-transform',
                highlight.includes(normalize(w)) && 'text-shimmer italic',
              )}
              variants={{
                hidden: { y: '115%', rotate: 5 },
                show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE_OUT } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}

/** Letters flip up in 3D on a spring. */
export function FlipLetters({ text, as = 'h2', className, stagger = 0.025, highlight = [] }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      style={{ perspective: 800 }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            aria-hidden
            className={clsx('inline-block whitespace-nowrap', highlight.includes(normalize(w)) && 'italic text-lamp')}
          >
            {[...w].map((ch, j) => (
              <motion.span
                key={`${i}-${j}`}
                className="inline-block origin-bottom will-change-transform"
                variants={{
                  hidden: { y: '60%', rotateX: -90, opacity: 0 },
                  show: { y: '0%', rotateX: 0, opacity: 1, transition: { type: 'spring', stiffness: 160, damping: 16 } },
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}

/** Words sharpen from blurred/dim to full as you scroll through the paragraph. */
export function ScrollWords({ text, className, highlight = [] }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => {
        const start = i / words.length
        return (
          <Fragment key={i}>
            <ScrollWord progress={scrollYProgress} range={[start, start + 1 / words.length]} accent={highlight.includes(normalize(w))}>
              {w}
            </ScrollWord>
            {i < words.length - 1 && ' '}
          </Fragment>
        )
      })}
    </p>
  )
}

function ScrollWord({ children, progress, range, accent }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const blur = useTransform(progress, range, [6, 0])
  const y = useTransform(progress, range, [10, 0])
  const filter = useMotionTemplate`blur(${blur}px)`
  return (
    <motion.span aria-hidden className={clsx('inline-block', accent && 'italic text-lamp')} style={{ opacity, filter, y }}>
      {children}
    </motion.span>
  )
}

/** Fade + rise + unblur when scrolled into view. */
export function FadeUp({ children, className, delay = 0, y = 40, amount = 0.3 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}

/* ---------------- hover helpers ---------------- */

/** Element is pulled toward the pointer. */
export function Magnetic({ children, className, strength = 0.35 }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 })
  return (
    <motion.div
      ref={ref}
      className={clsx('inline-block', className)}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Letters roll up to a duplicate on group hover. */
export function RollText({ text, className }) {
  return (
    <span className={clsx('relative inline-flex overflow-hidden', className)}>
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) => {
        const c = ch === ' ' ? ' ' : ch
        return (
          <span
            key={i}
            aria-hidden
            className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 16}ms` }}
          >
            <span className="inline-block">{c}</span>
            <span className="absolute left-0 top-full inline-block">{c}</span>
          </span>
        )
      })}
    </span>
  )
}

/** Infinite marquee whose speed and skew react to scroll velocity; slows on hover. */
export function VelocityMarquee({ children, baseVelocity = -3, className }) {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false })
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10])
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const hovering = useRef(false)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    const f = factor.get()
    if (f < 0) direction.current = -1
    else if (f > 0) direction.current = 1
    let move = direction.current * baseVelocity * (delta / 1000) * (hovering.current ? 0.2 : 1)
    move += move * Math.abs(f)
    base.set(base.get() + move)
  })

  return (
    <div
      className={clsx('overflow-hidden', className)}
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <motion.div className="flex w-max will-change-transform" style={{ x, skewX }}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  )
}

/** 3D tilt toward the pointer with a moving spotlight. */
export function TiltCard({ children, className, max = 7 }) {
  const ref = useRef(null)
  const spring = { stiffness: 180, damping: 18 }
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)
  const px = useMotionValue(50)
  const py = useMotionValue(50)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${px}% ${py}%, rgba(255,255,255,0.10), transparent 45%)`
  return (
    <motion.div
      ref={ref}
      className={clsx('relative', className)}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        const fx = (e.clientX - r.left) / r.width
        const fy = (e.clientY - r.top) / r.height
        rotateY.set((fx - 0.5) * max * 2)
        rotateX.set(-(fy - 0.5) * max * 2)
        px.set(fx * 100)
        py.set(fy * 100)
      }}
      onPointerLeave={() => {
        rotateX.set(0)
        rotateY.set(0)
      }}
    >
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
    </motion.div>
  )
}

/** "01 —— label" section eyebrow: line draws in, label slides in. */
export function Eyebrow({ children, className, index }) {
  return (
    <motion.p
      className={clsx('flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/70', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 1 }}
    >
      {index && <span className="tabular-nums text-lamp">{index}</span>}
      <motion.span
        className="h-px w-10 origin-left bg-white/40"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
        transition={{ duration: 0.8, ease: EASE_IN_OUT }}
      />
      <motion.span
        variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
      >
        {children}
      </motion.span>
    </motion.p>
  )
}
