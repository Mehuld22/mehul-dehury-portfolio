import { Fragment, createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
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
  name.startsWith('wp-') ? { borderRadius: '14.95% / 7.005%' } : name.startsWith('ecourts-') ? { borderRadius: '9% / 4%' } : name.startsWith('bp-wire-') ? { borderRadius: '14% / 6.6%' } : undefined

/* ---------------- intro / preloader state ---------------- */

export const ReadyContext = createContext(false)
export const useReady = () => useContext(ReadyContext)

/* ---------------- smooth scroll (Lenis) ---------------- */

let lenisInstance = null
/** Pause / resume smooth scrolling (e.g. while a lightbox is open). */
export function setScrollLocked(locked) {
  if (lenisInstance) locked ? lenisInstance.stop() : lenisInstance.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

export function scrollToTarget(target, offset = 0) {
  if (lenisInstance) lenisInstance.scrollTo(target, { duration: 1.4, offset })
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
    // the wheel and trackpad scroll natively (no inertia lag); Lenis only animates jumps to sections
    const lenis = new Lenis({ smoothWheel: false, syncTouch: false, autoRaf: true })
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
      duration: reduce ? 0.3 : 1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(() => {
          setVisible(false)
          root.style.overflow = ''
          lenisInstance?.start()
          onDone()
        }, reduce ? 0 : 120)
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
            className="flex items-center justify-between text-[13px] uppercase tracking-[0.3em] text-white/40"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
          >
            <span>portfolio</span>
            <span>©2026</span>
          </motion.div>
          <div className="flex items-center justify-center">
            <div className="flex overflow-hidden font-logo text-[28vw] leading-[0.85] text-frost md:text-[16vw]">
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
              <p className="mb-3 font-mono text-[13px] text-white/50">loading portfolio…</p>
              <div className="h-px w-full bg-white/10">
                <div
                  className="h-px origin-left bg-gradient-to-r from-ember to-lamp"
                  style={{ transform: `scaleX(${count / 100})` }}
                />
              </div>
            </div>
            <span className="font-mono text-5xl tabular-nums leading-none text-lamp md:text-7xl">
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
  default: { width: 0, height: 0, backgroundColor: 'rgba(246,165,58,0)', borderColor: 'rgba(246,165,58,0)' },
  hover: { width: 46, height: 46, backgroundColor: 'rgba(246,165,58,0.1)', borderColor: 'rgba(246,165,58,0.45)' },
  view: { width: 104, height: 104, backgroundColor: 'rgba(255,255,255,1)', borderColor: 'rgba(255,255,255,1)' },
}

const STAR_PATH = 'M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z'

/** Fading sparkles left behind the cursor, drawn on one fixed canvas. */
function CursorTrail() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const parts = []
    let raf = 0
    let lx = null
    let ly = null
    const resize = () => {
      const dpr = 1
      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const star = (x, y, r, rot) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rot)
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.28, Math.sin(a + Math.PI / 4) * r * 0.28)
      }
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.life -= 0.022
        if (p.life <= 0) {
          parts.splice(i, 1)
          continue
        }
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.015
        p.rot += p.spin
        const warm = p.hot ? '255,236,200' : '246,165,58'
        ctx.fillStyle = `rgba(${warm},${p.life * 0.85})`
        if (p.kind) star(p.x, p.y, p.r * (0.4 + p.life * 0.6), p.rot)
        else ctx.fillRect(p.x, p.y, 1.4, 1.4)
      }
      raf = parts.length ? requestAnimationFrame(tick) : 0
    }
    const move = (e) => {
      const x = e.clientX
      const y = e.clientY
      if (lx === null) {
        lx = x
        ly = y
        return
      }
      const d = Math.hypot(x - lx, y - ly)
      if (d < 10) return
      const n = Math.min(3, Math.floor(d / 10))
      for (let i = 0; i < n; i++) {
        parts.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          r: 2 + Math.random() * 3,
          rot: Math.random() * 3,
          spin: (Math.random() - 0.5) * 0.08,
          life: 0.6 + Math.random() * 0.4,
          kind: Math.random() < 0.55,
          hot: Math.random() < 0.35,
        })
      }
      if (parts.length > 120) parts.splice(0, parts.length - 120)
      lx = x
      ly = y
      if (!raf) raf = requestAnimationFrame(tick)
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[209] size-full" />
}

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('default')
  const [label, setLabel] = useState('view')
  const [pressed, setPressed] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 700, damping: 45, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 700, damping: 45, mass: 0.4 })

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
      <CursorTrail />
      {/* soft halo on links, label disc on project cards */}
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[210]" style={{ x: sx, y: sy }}>
        <motion.div
          className="absolute left-0 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border"
          animate={{ ...CURSOR_STATES[mode], scale: pressed ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          <AnimatePresence>
            {mode === 'view' && (
              <motion.span
                key={label}
                className="text-[13px] font-medium uppercase tracking-[0.2em] text-black"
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
      {/* the star itself */}
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[211]" style={{ x, y }}>
        <motion.div
          className="absolute -left-[9px] -top-[9px] size-[18px]"
          animate={{ opacity: mode === 'view' ? 0 : 1, scale: pressed ? 0.7 : mode === 'hover' ? 1.35 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
          <span className="absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(246,165,58,0.55),transparent_65%)]" />
          <motion.svg
            viewBox="0 0 24 24"
            className="relative size-full"
            animate={{ rotate: mode === 'hover' ? 45 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <defs>
              <radialGradient id="cursor-star" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fffaf0" />
                <stop offset="55%" stopColor="#ffd9a0" />
                <stop offset="100%" stopColor="#f6a53a" />
              </radialGradient>
            </defs>
            <path d={STAR_PATH} fill="url(#cursor-star)" />
          </motion.svg>
        </motion.div>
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
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-ember via-lamp to-ember"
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
                'inline-block origin-bottom-left',
                highlight.includes(normalize(w)) && 'text-shimmer',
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
            className={clsx('inline-block whitespace-nowrap', highlight.includes(normalize(w)) && 'text-lamp')}
          >
            {[...w].map((ch, j) => (
              <motion.span
                key={`${i}-${j}`}
                className="inline-block origin-bottom"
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
  const y = useTransform(progress, range, [10, 0])
  return (
    <motion.span aria-hidden className={clsx('inline-block', accent && 'text-lamp')} style={{ opacity, y }}>
      {children}
    </motion.span>
  )
}

/** Fade + rise + unblur when scrolled into view. */
export function FadeUp({ children, className, delay = 0, y = 32, amount = 0.15 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: delay * 0.7 }}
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
export function VelocityMarquee({ children, baseVelocity = -3, className, skew = true }) {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false })
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10])
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const hovering = useRef(false)
  const direction = useRef(1)
  const box = useRef(null)
  const onScreen = useInView(box, { margin: '200px 0px' })

  useAnimationFrame((_, delta) => {
    if (!onScreen) return // no work while the strip is out of view
    const f = factor.get()
    if (f < 0) direction.current = -1
    else if (f > 0) direction.current = 1
    let move = direction.current * baseVelocity * (delta / 1000) * (hovering.current ? 0.2 : 1)
    move += move * Math.abs(f)
    base.set(base.get() + move)
  })

  return (
    <div
      ref={box}
      className={clsx('overflow-hidden', className)}
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <motion.div className="flex w-max will-change-transform" style={skew ? { x, skewX } : { x }}>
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
export function Eyebrow({ children, className, index, paper, icon: Icon }) {
  return (
    <motion.p
      className={clsx('flex items-center gap-3 font-mono text-[13px]', paper ? 'text-ink/60' : 'text-white/60', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 1 }}
    >
      {index && (
        <motion.span
          className={clsx('rounded-[4px] border px-1.5 py-0.5 tabular-nums', paper ? 'border-ember/40 text-ember' : 'border-lamp/40 text-lamp')}
          variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          {index}
        </motion.span>
      )}
      <motion.span
        variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 }}
      >
        {Icon ? <Icon aria-hidden className={clsx('mr-1.5 inline-block size-3.5 -translate-y-px align-middle', paper ? 'text-ember' : 'text-lamp')} strokeWidth={1.75} /> : '// '}
        {children}
      </motion.span>
    </motion.p>
  )
}

/**
 * Particle globe: a slowly turning sphere of evenly spread dots (Fibonacci lattice) on a slight tilt,
 * with a faint equatorial ring and two small orbiting moons. Depth fades the far side.
 * Interactive: the globe turns a little toward the pointer, the surface bulges out and glows under it,
 * and a click/tap scatters the dots outward before they spring back.
 * `cx`/`cy` place the centre (0–1 of the canvas); the radius comes from `span` (share of the width),
 * capped by `height` (share of the canvas height). `strands`×`dots` sets the dot budget; `intensity` dims it.
 * Pauses off-screen; draws a single still frame for reduced motion.
 */
export function ParticleField({ className, cx = 0.72, cy = 0.5, span = 0.62, strands = 34, dots = 120, height = 0.34, color = '246,165,58', intensity = 0.55 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const [cr, cg, cb] = color.split(',').map(Number)
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let last = 0
    let yaw = 0
    let lookX = 0 // smoothed pointer-driven extra yaw / pitch
    let lookY = 0
    const ptr = { x: -9999, y: -9999, sx: -9999, sy: -9999, inside: false, glow: 0 }

    // sphere points: unit vectors + a radial displacement spring (bulge / scatter)
    const N = Math.round(Math.min(1800, strands * dots * 0.36 * (0.6 + intensity * 0.4)))
    const golden = Math.PI * (3 - Math.sqrt(5))
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / N
      const r = Math.sqrt(1 - y * y)
      const t = golden * i
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r, d: 0, v: 0, s: 0.8 + rand(i, 31) * 0.9 }
    })
    // equatorial ring: a thin band of small dots
    const ring = Array.from({ length: 260 }, (_, i) => ({ a: (i / 260) * Math.PI * 2 + rand(i, 32) * 0.02, r: 1.55 + (rand(i, 33) - 0.5) * 0.12 }))
    const moons = [
      { r: 1.78, speed: 0.00022, phase: 0.6, tilt: 0.5, size: 2.6 },
      { r: 1.3, speed: -0.00034, phase: 2.4, tilt: -0.9, size: 1.8 },
    ]
    const stars = Array.from({ length: 140 }, (_, i) => ({ x: rand(i, 11), y: rand(i, 12), r: 0.4 + rand(i, 13) * 0.9, p: rand(i, 14) * 6.28 }))
    const RADIUS = 110

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const paint = (x, y, size, alpha, heat) => {
      const r = cr + (255 - cr) * heat
      const g = cg + (244 - cg) * heat
      const b = cb + (228 - cb) * heat
      ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${Math.min(1, alpha)})`
      ctx.fillRect(x - size / 2, y - size / 2, size, size)
    }

    const draw = (dt) => {
      ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 0.012)
      ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 0.012)
      ptr.glow += ((ptr.inside ? 1 : 0) - ptr.glow) * Math.min(1, dt * 0.004)

      const R = Math.min((w * span) / 2, h * height * 1.6) * 0.6
      const X = w * cx
      const Y = h * cy
      yaw += dt * 0.00012
      lookX += (ptr.glow * ((ptr.sx - X) / Math.max(w, 1)) * 1.2 - lookX) * Math.min(1, dt * 0.003)
      lookY += (ptr.glow * ((ptr.sy - Y) / Math.max(h, 1)) * 0.9 - lookY) * Math.min(1, dt * 0.003)
      const ay = yaw + lookX
      const ax = -0.38 + lookY
      const cyw = Math.cos(ay)
      const syw = Math.sin(ay)
      const cxp = Math.cos(ax)
      const sxp = Math.sin(ax)
      const rot = (x, y, z) => {
        const x1 = x * cyw + z * syw
        const z1 = -x * syw + z * cyw
        const y1 = y * cxp - z1 * sxp
        const z2 = y * sxp + z1 * cxp
        return [x1, y1, z2]
      }
      const proj = (x, y, z, k = 1) => {
        const persp = 1 / (1 - z * 0.22)
        return [X + x * R * k * persp, Y + y * R * k * persp, persp]
      }

      ctx.clearRect(0, 0, w, h)

      for (const st of stars) {
        const tw = 0.08 + 0.14 * (0.5 + 0.5 * Math.sin(last * 0.0008 + st.p))
        paint(st.x * w, st.y * h, st.r, tw * (0.6 + intensity), 0)
      }

      const g = ctx.createRadialGradient(X, Y, R * 0.2, X, Y, R * 1.8)
      g.addColorStop(0, `rgba(${cr},${cg},${cb},${0.1 * intensity})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      // ring + moons behind the sphere first, then the sphere, then the parts in front
      const ringPts = ring.map((p) => {
        const [x, y, z] = rot(Math.cos(p.a + yaw * 0.6) * p.r, 0, Math.sin(p.a + yaw * 0.6) * p.r)
        return [x, y, z]
      })
      const moonPts = moons.map((m) => {
        const a = m.phase + last * m.speed
        const [x, y, z] = rot(Math.cos(a) * m.r, Math.sin(a) * m.r * Math.sin(m.tilt) * 0.5, Math.sin(a) * m.r * Math.cos(m.tilt))
        return [x, y, z, m.size]
      })
      const drawRing = (front) => {
        for (const [x, y, z] of ringPts) {
          if (front !== z > 0) continue
          const [px, py] = proj(x, y, z)
          paint(px, py, 1.3, (0.16 + 0.42 * (0.5 + z * 0.5)) * intensity * 1.6, 0.15)
        }
        for (const [x, y, z, size] of moonPts) {
          if (front !== z > 0) continue
          const [px, py, k] = proj(x, y, z)
          ctx.shadowColor = `rgba(${cr},${cg},${cb},0.8)`
          ctx.shadowBlur = 10
          paint(px, py, size * k, 0.5 + 0.4 * intensity, 0.6)
          ctx.shadowBlur = 0
        }
      }
      drawRing(false)

      for (const p of pts) {
        const [x, y, z] = rot(p.x, p.y, p.z)
        let [px, py, k] = proj(x, y, z, 1 + p.d)
        // bulge under the pointer (front side only)
        let lit = 0
        if (ptr.glow > 0.01 && z > -0.1) {
          const dist = Math.hypot(px - ptr.sx, py - ptr.sy)
          if (dist < RADIUS) lit = (1 - dist / RADIUS) ** 2 * ptr.glow
        }
        const target = lit * 0.22
        p.v += (target - p.d) * 0.012 * dt * 0.06
        p.v *= Math.pow(0.9, dt * 0.06)
        p.d += p.v * dt * 0.06
        if (Math.abs(p.d) > 0.0005) [px, py, k] = proj(x, y, z, 1 + p.d)
        const depth = 0.5 + 0.5 * z
        const alpha = (0.06 + 0.7 * depth ** 1.6) * intensity * 1.5 + lit * 0.7
        paint(px, py, (0.6 + depth * 1.3) * p.s * k + lit * 1.6, alpha, Math.min(1, lit * 1.2 + Math.max(0, p.d) * 2))
      }

      drawRing(true)
    }

    const loop = (t) => {
      const dt = Math.min(48, last ? t - last : 16)
      last = t
      if (visible) draw(dt)
      raf = requestAnimationFrame(loop)
    }

    const local = (e) => {
      const r = canvas.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top, r]
    }
    const onMove = (e) => {
      const [x, y, r] = local(e)
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height
      if (inside && ptr.sx < -999) {
        ptr.sx = x
        ptr.sy = y
      }
      ptr.inside = inside
      ptr.x = x
      ptr.y = y
    }
    const onLeave = () => (ptr.inside = false)
    const onDown = (e) => {
      const [x, y, r] = local(e)
      if (x < 0 || y < 0 || x > r.width || y > r.height) return
      // scatter: every dot gets an outward kick, strongest near the click
      const R = Math.min((w * span) / 2, h * height * 1.6) * 0.6
      for (const p of pts) {
        const near = Math.max(0, 1 - Math.hypot(w * cx + p.x * R - x, h * cy + p.y * R - y) / (R * 3))
        p.v += 0.006 + near * 0.026 + Math.random() * 0.006
      }
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(0)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    if (reduce) draw(0)
    else {
      raf = requestAnimationFrame(loop)
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onDown, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, cx, cy, span, strands, dots, height, color, intensity])
  return <canvas ref={ref} aria-hidden className={clsx('pointer-events-none block size-full', className)} />
}

/**
 * Solar system, drawn the same way as the particle globe: every body is a turning sphere of square gold
 * dots (Fibonacci lattice) with depth fade, orbits are rings of dots, plus an asteroid belt and a faint
 * star field. It always fits inside its own canvas, so it never runs under nearby text.
 * Interactive like the globe: the pointer tilts the system, dots under it bulge out and glow warm white,
 * and a click/tap scatters every body's dots before they spring back.
 * Pauses off-screen; one still frame for reduced motion.
 */
const PLANETS = [
  { r: 0.24, size: 0.025, speed: 4.1, phase: 0.4, n: 70 },
  { r: 0.36, size: 0.036, speed: 1.6, phase: 2.1, n: 120, heat: 0.15 },
  { r: 0.48, size: 0.04, speed: 1.0, phase: 4.0, n: 140, moon: true },
  { r: 0.6, size: 0.03, speed: 0.53, phase: 5.3, n: 90, ember: true },
  { r: 0.82, size: 0.068, speed: 0.084, phase: 1.2, n: 300, ring: true },
  { r: 0.97, size: 0.05, speed: 0.034, phase: 3.4, n: 180 },
]
const fib = (n) => {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n
    const r = Math.sqrt(1 - y * y)
    return { x: Math.cos(golden * i) * r, y, z: Math.sin(golden * i) * r, d: 0, v: 0, s: 0.8 + rand(i, 61) * 0.7 }
  })
}

export function SolarSystem({ className, color = '246,165,58', intensity = 0.6 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const [cr, cg, cb] = color.split(',').map(Number)
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let visible = true
    let time = 0
    let spin = 0
    let tiltX = 0
    let tiltY = 0
    const ptr = { x: -9999, y: -9999, sx: -9999, sy: -9999, inside: false, glow: 0 }
    const RADIUS = 70

    const sun = fib(520)
    const bodies = PLANETS.map((p) => ({ ...p, pts: fib(p.n) }))
    const orbitDots = PLANETS.map((p, o) => {
      const n = Math.round(90 + p.r * 160)
      return Array.from({ length: n }, (_, i) => ({ a: (i / n) * Math.PI * 2 + rand(i + o * 500, 62) * 0.03, j: (rand(i + o * 500, 63) - 0.5) * 0.008 }))
    })
    const belt = Array.from({ length: 360 }, (_, i) => ({ a: rand(i, 41) * Math.PI * 2, r: 0.69 + rand(i, 42) * 0.07, sp: 0.18 + rand(i, 44) * 0.06, y: (rand(i, 45) - 0.5) * 0.02 }))
    const ring = Array.from({ length: 150 }, (_, i) => ({ a: (i / 150) * Math.PI * 2, r: 1.7 + (rand(i, 46) - 0.5) * 0.35 }))
    const stars = Array.from({ length: 110 }, (_, i) => ({ x: rand(i, 51), y: rand(i, 52), r: 0.4 + rand(i, 53) * 0.9, p: rand(i, 54) * 6.28 }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const paint = (x, y, size, alpha, heat, base = [cr, cg, cb]) => {
      const r = base[0] + (255 - base[0]) * heat
      const g = base[1] + (244 - base[1]) * heat
      const b = base[2] + (228 - base[2]) * heat
      ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${Math.min(1, alpha)})`
      ctx.fillRect(x - size / 2, y - size / 2, size, size)
    }
    const lightAt = (x, y) => {
      if (ptr.glow < 0.01) return 0
      const d = Math.hypot(x - ptr.sx, y - ptr.sy)
      return d < RADIUS ? (1 - d / RADIUS) ** 2 * ptr.glow : 0
    }

    const draw = (dt) => {
      ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 0.012)
      ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 0.012)
      ptr.glow += ((ptr.inside ? 1 : 0) - ptr.glow) * Math.min(1, dt * 0.004)
      time += dt * 0.00032
      spin += dt * 0.0004
      const tx = ptr.inside ? ptr.x / w - 0.5 : 0
      const ty = ptr.inside ? ptr.y / h - 0.5 : 0
      tiltX += (tx - tiltX) * Math.min(1, dt * 0.003)
      tiltY += (ty - tiltY) * Math.min(1, dt * 0.003)
      const incl = Math.min(0.72, Math.max(0.32, 0.5 + tiltY * 0.35))
      const turn = tiltX * 0.5
      const X = w / 2
      const Y = h / 2
      const R = Math.min(w / 2, h / 2 / incl) * 0.92
      const ct = Math.cos(turn)
      const st = Math.sin(turn)
      // orbit-plane point → screen; z > 0 is in front of the sun
      const at = (r, a, lift = 0) => {
        const x = Math.cos(a) * r
        const z = Math.sin(a) * r
        return [X + (x * ct - z * st * 0.25) * R, Y + (z * incl + lift) * R, z]
      }
      // a dot sphere at (px,py) of screen radius rad, turning at `rot`
      const sphere = (pts, px, py, rad, rot, bright, heatBase, base) => {
        const c = Math.cos(rot)
        const sn = Math.sin(rot)
        const cp = Math.cos(-0.38)
        const sp = Math.sin(-0.38)
        for (const p of pts) {
          const x1 = p.x * c + p.z * sn
          const z1 = -p.x * sn + p.z * c
          const y1 = p.y * cp - z1 * sp
          const z2 = p.y * sp + z1 * cp
          const k = rad * (1 + p.d)
          const sx = px + x1 * k
          const sy = py + y1 * k
          const lit = z2 > -0.1 ? lightAt(sx, sy) : 0
          p.v += (lit * 0.25 - p.d) * 0.012 * dt * 0.06
          p.v *= Math.pow(0.9, dt * 0.06)
          p.d += p.v * dt * 0.06
          const depth = 0.5 + 0.5 * z2
          const alpha = (0.05 + 0.75 * depth ** 1.6) * bright + lit * 0.7
          paint(sx, sy, (0.5 + depth * 1.2) * p.s + lit * 1.4, alpha, Math.min(1, heatBase * depth + lit * 1.2 + Math.max(0, p.d) * 2), base)
        }
      }

      ctx.clearRect(0, 0, w, h)
      for (const s of stars) paint(s.x * w, s.y * h, s.r, (0.08 + 0.14 * (0.5 + 0.5 * Math.sin(last * 0.0008 + s.p))) * (0.6 + intensity), 0)
      const glow = ctx.createRadialGradient(X, Y, 0, X, Y, R * 0.7)
      glow.addColorStop(0, `rgba(${cr},${cg},${cb},${0.16 * intensity})`)
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      const orbits = (front) => {
        orbitDots.forEach((dots, o) => {
          for (const d of dots) {
            const [x, y, z] = at(PLANETS[o].r, d.a, d.j)
            if (front !== z > 0) continue
            const lit = lightAt(x, y)
            paint(x, y, 1.2 + lit, (0.18 + 0.3 * (0.5 + (z / PLANETS[o].r) * 0.5)) * intensity * 1.5 + lit * 0.5, lit)
          }
        })
        for (const b of belt) {
          const [x, y, z] = at(b.r, b.a + time * b.sp, b.y)
          if (front !== z > 0) continue
          const lit = lightAt(x, y)
          paint(x, y, 1.1 + lit, (0.14 + 0.3 * (0.5 + (z / b.r) * 0.5)) * intensity * 1.4 + lit * 0.5, 0.2 + lit)
        }
      }

      const placed = bodies.map((b) => {
        const a = b.phase + time * b.speed
        const [x, y, z] = at(b.r, a)
        return { b, x, y, z, a }
      })
      const drawBody = ({ b, x, y, z, a }) => {
        const rad = b.size * R * (0.9 + 0.1 * (z / b.r))
        const base = b.ember ? [224, 48, 36] : [cr, cg, cb]
        const bright = intensity * 1.6 * (0.8 + 0.2 * (z / b.r))
        const ringPass = (front) => {
          for (const q of ring) {
            const rz = Math.sin(q.a + spin * 0.4)
            if (front !== rz > 0) continue
            const rx = x + Math.cos(q.a + spin * 0.4) * q.r * rad
            const ry = y + rz * q.r * rad * 0.28 - Math.cos(q.a + spin * 0.4) * q.r * rad * 0.12
            paint(rx, ry, 1, (0.25 + 0.35 * (0.5 + rz * 0.5)) * intensity * 1.5, 0.25)
          }
        }
        if (b.ring) ringPass(false)
        sphere(b.pts, x, y, rad, spin * (1.5 + b.speed * 0.2), bright, b.heat ?? 0.35, base)
        if (b.ring) ringPass(true)
        if (b.moon) {
          const ma = a * 9
          const mx = x + Math.cos(ma) * rad * 2.4
          const my = y + Math.sin(ma) * rad * 2.4 * incl
          paint(mx, my, 2.2, 0.75 * (Math.sin(ma) > 0 || Math.hypot(mx - x, my - y) > rad ? 1 : 0.15), 0.6)
        }
      }

      orbits(false)
      placed.filter((p) => p.z <= 0).forEach(drawBody)
      sphere(sun, X, Y, R * 0.14, spin * 0.6, intensity * 2.8, 0.85)
      orbits(true)
      placed.filter((p) => p.z > 0).forEach(drawBody)
    }

    const loop = (t) => {
      const dt = Math.min(48, last ? t - last : 16)
      last = t
      if (visible) draw(dt)
      raf = requestAnimationFrame(loop)
    }
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height
      if (inside && ptr.sx < -999) {
        ptr.sx = x
        ptr.sy = y
      }
      ptr.inside = inside
      ptr.x = x
      ptr.y = y
    }
    const onLeave = () => (ptr.inside = false)
    const onDown = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (x < 0 || y < 0 || x > r.width || y > r.height) return
      for (const list of [sun, ...bodies.map((b) => b.pts)]) for (const p of list) p.v += 0.02 + Math.random() * 0.03
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(0)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    if (reduce) draw(0)
    else {
      raf = requestAnimationFrame(loop)
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onDown, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, color, intensity])
  return <canvas ref={ref} aria-hidden className={clsx('block size-full', className)} />
}
