import { useCallback, useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Clapperboard, Maximize2, Minimize2, Pause, Play, RotateCcw } from 'lucide-react'
import { FadeUp, img } from './motion.jsx'
import { BpPhone } from './BetterPlaceArt.jsx'

/* A show reel for each case study: the finished product played as a short film, scene by
   scene. Phone apps glide through a three-phone stage; the website pans down each full page
   inside a browser. It plays while on screen, pauses when scrolled away, and can be scrubbed. */

const EASE = [0.22, 1, 0.36, 1]

const REELS = {
  woodpickers: {
    kind: 'phone',
    title: 'the app, start to finish',
    scenes: [
      ['wp-welcome.png', 'welcome', 'a warm hello and one-tap sign in'],
      ['wp-home.png', 'home', 'search, categories and a featured species'],
      ['wp-variety.png', 'choose a variety', 'price per cubic foot, up front'],
      ['wp-product.png', 'product', 'grain, properties and stock at a glance'],
      ['wp-configure.png', 'configure', 'set the size — the price updates live'],
      ['wp-payment.png', 'payment', 'secure, with every cost spelled out'],
      ['wp-confirmed.png', 'confirmed', 'the order, locked in'],
      ['wp-status.png', 'track it', 'every step until the wood arrives'],
      ['wp-profile.png', 'profile', 'orders, addresses and help in one place'],
    ],
  },
  'nyay-setu': {
    kind: 'phone',
    title: 'the app, start to finish',
    scenes: [
      ['ecourts-v2-language.jpg', 'her language first', 'six languages, each in its own script'],
      ['ecourts-v2-home.jpg', 'home', 'one clear place to start'],
      ['ecourts-v2-find.jpg', 'find a case', 'by number, or by name and fir'],
      ['ecourts-v2-case.jpg', 'read the case', 'what happened, and what’s next, in plain words'],
      ['ecourts-v2-cases.jpg', 'my cases', 'every case she follows, saved'],
      ['ecourts-v2-today.jpg', 'today in court', 'the day’s list, one tap away'],
      ['ecourts-v2-court.jpg', 'the court', 'where to go, and when'],
    ],
  },
  'premium-ullu': {
    kind: 'web',
    title: 'the website, page by page',
    scenes: [
      ['ullu-home.jpg', 'home', 'collection, dosage ritual, myths and the law', '/', 9],
      ['ullu-shop.jpg', 'shop', 'filter by need, format and strength', '/shop', 5],
      ['ullu-product.jpg', 'product', 'sizes, subscriptions and the lab report', '/shop/cbd-relief-oil', 6],
      ['ullu-learn.jpg', 'hemp 101', 'the plant, explained without the stigma', '/learn/hemp-101', 6],
      ['ullu-legal.jpg', 'is it legal?', 'the law, in four plain answers', '/is-it-legal', 5],
      ['ullu-about.jpg', 'our story', 'who’s behind it, and why', '/our-story', 5],
    ],
  },
  'better-place': {
    kind: 'coded',
    title: 'the app, start to finish',
    scenes: [
      ['welcome', 'welcome', 'find causes, go with friends, level up'],
      ['interests', 'your causes', 'pick three — the feed starts here'],
      ['home', 'home', 'recommendations sorted by level'],
      ['ngo', 'the ngo', 'a video, reviews and friends going'],
      ['confirm', 're-confirm', 'one last look before you sign up'],
      ['done', 'you’re in', 'in your calendar, with a reminder'],
      ['eventChat', 'event chat', 'every volunteer on the drive, together'],
      ['eventDay', 'on the way', 'two-wheeler directions with voice'],
      ['thanks', 'a thank-you', 'what your saturday did'],
      ['rewards', 'your impact', 'level, goal and badges'],
    ],
  },
}

const PHONE_MS = 3200

const mmss = (ms) => {
  const s = Math.max(0, Math.round(ms / 1000))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

/* ---------- one screen in a phone ---------- */

function Phone({ reel, scene, className }) {
  if (reel.kind === 'coded') return <BpPhone screen={scene[0]} label={`better place — ${scene[1]}`} className={className} />
  return (
    <div className={clsx('rounded-[13%/6.2%] bg-[#111] p-[3.2%] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15', className)}>
      <div className="relative aspect-[9/19.4] overflow-hidden rounded-[10%/4.8%] bg-white">
        <img src={img(scene[0])} alt={scene[1]} loading="lazy" decoding="async" draggable={false} className="absolute inset-x-0 top-0 w-full" />
      </div>
    </div>
  )
}

/* ---------- the phone stage: previous, current and next ---------- */

function PhoneStage({ reel, index }) {
  const n = reel.scenes.length
  const slots = [-2, -1, 0, 1, 2]
  return (
    <div className="relative h-full w-full [perspective:1400px]">
      {slots.map((d) => {
        const i = (index + d + n) % n
        const abs = Math.abs(d)
        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 w-[min(44%,38cqh)] max-w-[240px] sm:w-[min(27%,38cqh)]"
            initial={false}
            animate={{
              x: `calc(-50% + ${d * 78}%)`,
              y: '-50%',
              scale: abs === 0 ? 1 : abs === 1 ? 0.78 : 0.6,
              rotateY: d * -16,
              opacity: abs === 0 ? 1 : abs === 1 ? 0.5 : 0,
              filter: abs === 0 ? 'blur(0px) brightness(1)' : 'blur(1.5px) brightness(0.55)',
              zIndex: 10 - abs,
            }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <Phone reel={reel} scene={reel.scenes[i]} />
          </motion.div>
        )
      })}
    </div>
  )
}

/* ---------- the web stage: one browser, panning down each page ---------- */

function WebStage({ reel, index, domain, playing, sceneMs, reduce }) {
  const scene = reel.scenes[index]
  const frame = useRef(null)
  const [pan, setPan] = useState(0)
  const measure = (el) => {
    const f = frame.current
    if (!f || !el) return
    setPan(Math.max(0, el.offsetHeight - f.clientHeight))
  }
  return (
    <div className="absolute inset-[5%] flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141414] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] sm:inset-x-[9%]">
      <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-white/10 px-3 sm:h-9 sm:px-4">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span key={c} className="size-2 rounded-full sm:size-2.5" style={{ background: c }} />
        ))}
        <span className="ml-3 h-5 flex-1 truncate rounded-md bg-white/5 px-3 text-[11px] leading-5 text-white/45">
          {domain}
          {scene[3] !== '/' ? scene[3] : ''}
        </span>
      </div>
      <div ref={frame} className="relative flex-1 overflow-hidden bg-white">
        <AnimatePresence initial={false}>
          <motion.img
            key={scene[0]}
            src={img(scene[0])}
            alt={`${scene[1]} page`}
            draggable={false}
            onLoad={(e) => measure(e.currentTarget)}
            className="absolute inset-x-0 top-0 w-full"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: playing && !reduce ? -pan : 0 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.6 },
              y: { duration: playing ? (sceneMs - 900) / 1000 : 0.6, ease: [0.45, 0, 0.35, 1], delay: playing ? 0.5 : 0 },
            }}
          />
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ---------- the player ---------- */

export function ShowReel({ study }) {
  const reel = REELS[study.slug]
  const reduce = useReducedMotion()
  const root = useRef(null)
  const stage = useRef(null)
  const inView = useInView(root, { amount: 0.45 })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ended, setEnded] = useState(false)
  const [full, setFull] = useState(false)
  const bars = useRef([])
  const clock = useRef(null)
  const elapsed = useRef(0)

  const scenes = reel?.scenes ?? []
  const msOf = (s) => (reel?.kind === 'web' ? (s[4] ?? 6) * 1000 : PHONE_MS)
  const total = scenes.reduce((t, s) => t + msOf(s), 0)
  const before = scenes.slice(0, index).reduce((t, s) => t + msOf(s), 0)
  const sceneMs = scenes[index] ? msOf(scenes[index]) : PHONE_MS
  const playing = inView && !paused && !ended && !reduce

  const go = useCallback(
    (i) => {
      elapsed.current = 0
      setEnded(false)
      setIndex(((i % scenes.length) + scenes.length) % scenes.length)
    },
    [scenes.length],
  )

  // paint the progress bars and the clock without re-rendering every frame
  const paint = useCallback(() => {
    bars.current.forEach((b, i) => {
      if (!b) return
      b.style.transform = `scaleX(${i < index ? 1 : i > index ? 0 : Math.min(1, elapsed.current / sceneMs)})`
    })
    if (clock.current) clock.current.textContent = `${mmss(before + elapsed.current)} / ${mmss(total)}`
  }, [index, sceneMs, before, total])

  useEffect(() => {
    paint()
    if (!playing) return
    let raf
    let last = performance.now()
    const tick = (now) => {
      elapsed.current += now - last
      last = now
      if (elapsed.current >= sceneMs) {
        if (index === scenes.length - 1) {
          elapsed.current = sceneMs
          paint()
          setEnded(true)
          return
        }
        go(index + 1)
        return
      }
      paint()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, index, sceneMs, scenes.length, go, paint])

  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === stage.current)
    document.addEventListener('fullscreenchange', on)
    return () => document.removeEventListener('fullscreenchange', on)
  }, [])

  if (!reel) return null

  const scene = scenes[index]
  const toggle = () => {
    if (ended) {
      go(0)
      setPaused(false)
    } else setPaused((p) => !p)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(index + 1)
    else if (e.key === 'ArrowLeft') go(index - 1)
    else if (e.key === ' ' || e.key === 'k') {
      e.preventDefault()
      toggle()
    } else return
    e.preventDefault()
  }
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else stage.current?.requestFullscreen?.()
  }

  return (
    <section ref={root} id="cs-reel" className="px-5 py-20 md:px-8 md:py-28" aria-label={`${study.title} show reel`}>
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[12.5px] text-white/55">
                <Clapperboard className="size-4" style={{ color: study.tint }} />
                show reel · {mmss(total)}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1]">{reel.title}</h2>
            </div>
            <p className="max-w-sm text-white/65 md:text-right">
              {scenes.length} {reel.kind === 'web' ? 'pages' : 'screens'}, played in order. use ← → to step through, or click a scene below.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.1} amount={0.2}>
          <div
            ref={stage}
            tabIndex={0}
            onKeyDown={onKey}
            className={clsx(
              'group relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-ink-2 outline-none focus-visible:ring-2 focus-visible:ring-white/50',
              full ? 'flex h-screen flex-col rounded-none' : '',
            )}
          >
            {/* the stage */}
            <div className={clsx('relative w-full [container-type:size]', full ? 'flex-1' : reel.kind === 'web' ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[4/5] sm:aspect-[16/9]')}>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ background: `radial-gradient(60% 70% at 50% 45%, ${study.tint}30, transparent 70%)` }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
              />
              {reel.kind === 'web' ? (
                <WebStage reel={reel} index={index} domain={study.domain} playing={playing} sceneMs={sceneMs} reduce={reduce} />
              ) : (
                <PhoneStage reel={reel} index={index} />
              )}

              {/* step buttons */}
              {[
                [-1, ChevronLeft, 'left-3', 'previous scene'],
                [1, ChevronRight, 'right-3', 'next scene'],
              ].map(([d, I, pos, label]) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => go(index + d)}
                  aria-label={label}
                  className={clsx(
                    'absolute top-1/2 z-20 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition hover:bg-black/75 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100',
                    pos,
                  )}
                >
                  <I className="size-5" />
                </button>
              ))}

              {/* replay card */}
              <AnimatePresence>
                {ended && (
                  <motion.button
                    type="button"
                    onClick={toggle}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute left-1/2 top-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black shadow-xl"
                  >
                    <RotateCcw className="size-4" /> watch again
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* the caption */}
            <div className="pointer-events-none relative z-20 min-h-[104px] border-t border-white/10 px-4 py-3 sm:absolute sm:bottom-[84px] sm:left-6 sm:min-h-0 sm:max-w-[320px] sm:border-0 sm:p-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="sm:rounded-xl sm:border sm:border-white/10 sm:bg-black/55 sm:px-4 sm:py-3 sm:backdrop-blur-md"
                >
                  <p className="font-mono text-[11.5px]" style={{ color: study.tint }}>
                    scene {String(index + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
                  </p>
                  <p className="mt-1 font-display text-xl leading-tight sm:text-2xl">{scene[1]}</p>
                  <p className="mt-1 text-[13px] leading-snug text-white/70">{scene[2]}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* the controls */}
            <div className="relative z-20 flex items-center gap-3 border-t border-white/10 bg-black/30 px-3 py-3 sm:gap-4 sm:px-5">
              <button
                type="button"
                onClick={toggle}
                aria-label={ended ? 'replay' : playing || (!paused && !reduce) ? 'pause' : 'play'}
                className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-black transition hover:scale-105"
              >
                {ended ? <RotateCcw className="size-4" /> : paused || reduce ? <Play className="ml-0.5 size-4" fill="currentColor" /> : <Pause className="size-4" fill="currentColor" />}
              </button>
              <div className="flex flex-1 gap-1">
                {scenes.map((s, i) => (
                  <button
                    key={s[0]}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`scene ${i + 1}: ${s[1]}`}
                    aria-current={i === index ? 'step' : undefined}
                    className="group/seg relative h-6 flex-1"
                    style={{ flexGrow: msOf(s) }}
                  >
                    <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15 transition-[height] group-hover/seg:h-[5px]">
                      <span
                        ref={(el) => (bars.current[i] = el)}
                        className="absolute inset-0 origin-left rounded-full"
                        style={{ background: study.tint, transform: 'scaleX(0)' }}
                      />
                    </span>
                    <span className="pointer-events-none absolute bottom-full left-1/2 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-0.5 text-[11px] text-white group-hover/seg:block">
                      {s[1]}
                    </span>
                  </button>
                ))}
              </div>
              <span ref={clock} className="hidden shrink-0 font-mono text-[12px] tabular-nums text-white/60 sm:block">
                00:00 / {mmss(total)}
              </span>
              <button
                type="button"
                onClick={fullscreen}
                aria-label={full ? 'exit full screen' : 'full screen'}
                className="grid size-9 shrink-0 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                {full ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
              </button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

export default ShowReel
