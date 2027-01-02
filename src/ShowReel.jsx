import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Hand, MousePointer2, Play, RotateCcw, Sparkles } from 'lucide-react'
import { FadeUp, img } from './motion.jsx'
import { BpScreen } from './BetterPlaceArt.jsx'

/* The show reel, as a prototype you can use. Each case study's finished flow sits in a real
   device: a glowing spot shows where to tap next, and tapping it moves the story on. Until
   you touch it, a finger plays the demo for you; the moment you do, it's your turn. */

const EASE = [0.22, 1, 0.36, 1]

// [screen, title, what you tap, what the screen does, [x%, y%] of the tap, time-skip before the next screen]
const REELS = {
  woodpickers: {
    kind: 'phone',
    framed: true, // the exports already carry their own phone
    ratio: 640 / 1366,
    heading: 'order wood in nine taps',
    finish: 'screens',
    scenes: [
      ['wp-welcome.png', 'welcome', 'continue with google', 'a warm hello and one-tap sign in', [50, 82.8]],
      ['wp-home.png', 'home', 'open the featured beech', 'search, categories and a featured species', [80, 58]],
      ['wp-variety.png', 'choose a variety', 'continue with american beech', 'price per cubic foot, up front', [50, 91.8]],
      ['wp-product.png', 'product', 'choose dimensions', 'grain, properties and stock at a glance', [58.6, 91.8]],
      ['wp-configure.png', 'configure', 'add to order', 'set the size — the price updates live', [64, 91.8]],
      ['wp-payment.png', 'payment', 'pay ₹22,500', 'upi first, every cost spelled out', [50, 88.7]],
      ['wp-confirmed.png', 'confirmed', 'track the order', 'the order, locked in', [50, 84.2], 'a few hours later'],
      ['wp-status.png', 'track it', 'open your profile', 'every step until the wood arrives', [81.4, 92]],
      ['wp-profile.png', 'profile', 'open my orders', 'orders, addresses and help in one place', [29, 55]],
    ],
  },
  'nyay-setu': {
    kind: 'phone',
    ratio: 554 / 1200,
    heading: 'find a hearing in seven taps',
    finish: 'compare',
    scenes: [
      ['ecourts-v2-language.jpg', 'language first', 'continue in english', 'six languages, each in its own script', [49.5, 87.7]],
      ['ecourts-v2-home.jpg', 'home', 'search the case', 'one clear place to start', [82, 36.7]],
      ['ecourts-v2-find.jpg', 'find a case', 'find my case', 'by number, or by name and fir', [49.6, 88.4]],
      ['ecourts-v2-case.jpg', 'read the case', 'save it to my cases', 'what happened, and what’s next, in plain words', [41.6, 91.9]],
      ['ecourts-v2-cases.jpg', 'my cases', 'check today’s hearings', 'every case she follows, saved', [61.4, 93.6], 'on the morning of the hearing'],
      ['ecourts-v2-today.jpg', 'today in court', 'change the court', 'the day’s list, one tap away', [88, 20]],
      ['ecourts-v2-court.jpg', 'the court', 'use saket district court', 'picked once, remembered for every search', [49, 91.9]],
    ],
  },
  'better-place': {
    kind: 'phone',
    coded: true,
    ratio: 360 / 760,
    heading: 'from sign-up to saturday',
    finish: 'wireframes',
    scenes: [
      ['welcome', 'welcome', 'get started', 'find causes, go with friends, level up', [50, 88]],
      ['interests', 'your causes', 'continue', 'pick three — the feed starts here', [50, 93]],
      ['home', 'home', 'open the reading circle', 'recommendations sorted by level', [50, 79]],
      ['ngo', 'the ngo', 'volunteer', 'a video, reviews and friends going', [64.7, 93.4]],
      ['confirm', 're-confirm', 'confirm', 'one last look before you sign up', [73.6, 93]],
      ['done', 'you’re in', 'back to home', 'in your calendar, with a reminder', [50, 85.5], 'a few days later'],
      ['saved', 'saved', 'open the group chat', 'the drive, counting down', [27.8, 33.8]],
      ['eventChat', 'event chat', 'send', 'every volunteer on the drive, together', [89.7, 93.8], 'saturday morning'],
      ['eventDay', 'on the way', 'check in', 'two-wheeler directions with voice', [66.7, 93], 'after the event'],
      ['thanks', 'a thank-you', 'share your day', 'what your saturday did', [50, 93]],
      ['rewards', 'your impact', 'share your impact', 'level, goal and badges', [88.9, 9.2]],
    ],
  },
  'premium-ullu': {
    kind: 'web',
    heading: 'walk the website',
    finish: 'screens',
    scenes: [
      ['ullu-home.jpg', 'home', 'go to the shop', 'collection, dosage ritual, myths and the law', '/'],
      ['ullu-shop.jpg', 'shop', 'open the relief oil', 'filter by need, format and strength', '/shop'],
      ['ullu-product.jpg', 'product', 'read hemp 101', 'sizes, subscriptions and the lab report', '/shop/cbd-relief-oil'],
      ['ullu-learn.jpg', 'hemp 101', 'check if it’s legal', 'the plant, explained without the stigma', '/learn/hemp-101'],
      ['ullu-legal.jpg', 'is it legal?', 'read our story', 'the law, in four plain answers', '/is-it-legal'],
      ['ullu-about.jpg', 'our story', 'finish the tour', 'who’s behind it, and why', '/our-story'],
    ],
  },
}


/* What happens inside each screen before you move on: typing, choosing, saving.
   Rects are [left, top, width, height] in % of the screen; sizes in % of its width (cqw). */
const WP_INK = '#2b1d17'
const ACTS = {
  woodpickers: [
    [],
    [{ k: 'type', label: 'search for beech', r: [20.6, 27.7, 54.6, 3.7], text: 'Beech', bg: '#ffffff', fs: 4.2, pad: 1, color: WP_INK, font: 'Satoshi, Inter, sans-serif' }],
    [{ k: 'press', label: 'pick american beech', r: [10, 49.6, 80, 9.7], radius: '3cqw' }],
    [{ k: 'heart', label: 'save it to your wishlist', c: [84.4, 10.7], size: 5.2, toast: 'Added to your wishlist' }],
    [{ k: 'ring', label: 'make it kiln-dried', r: [35.8, 51.6, 22, 3.8], radius: '999px', color: '#5a2a1d' }],
    [{ k: 'press', label: 'pay with google pay', r: [10, 35.3, 80, 9.8], radius: '3cqw' }],
    [],
    [],
    [],
  ],
  'nyay-setu': [
    [
      { k: 'press', label: 'hear each language read aloud', r: [6.2, 63.9, 87, 7.5], radius: '2.5cqw', toast: '🔊  Reading each language aloud', ty: 76 },
      { k: 'lang', label: 'choose english', c: [72.7, 34.2] },
    ],
    [{ k: 'type', label: 'type the case number', r: [13.4, 34.9, 57.6, 4], text: 'DLST01 012345 2023', bg: '#ffffff', fs: 3.3, pad: 0.6, color: '#1d2433', mono: true }],
    [],
    [{ k: 'press', label: 'remind me', r: [50.2, 39.9, 39.4, 5.4], radius: '2cqw', toast: 'Reminder set · 13 Jan, 7 pm', ty: 47.6 }],
    [],
    [],
    [],
  ],
  'better-place': [
    [],
    [{ k: 'ring', label: 'add health', r: [66.7, 34.2, 27.8, 12.1], radius: '5cqw', color: '#4049b2', check: true }],
    [],
    [{ k: 'press', label: 'save it for later', r: [84.4, 6.6, 10.6, 5], radius: '999px', toast: 'Saved for later' }],
    [],
    [],
    [],
    [
      { k: 'type', label: 'write to the group', r: [12.8, 91, 68.3, 5.5], text: 'See you all there! 👋', bg: '#f5f4fb', fs: 3.75, color: '#1d1b33', pad: 3.9, radius: '999px' },
      { k: 'bubble', label: 'send it', c: [89.7, 93.8], top: 62.6, text: 'See you all there! 👋', clears: 0 },
    ],
    [],
    [{ k: 'press', label: 'play the thank-you', r: [41.1, 27.9, 17.8, 8.4], radius: '999px' }],
    [],
  ],
  'premium-ullu': [],
}
const centre = (a) => (a.c ? { x: a.c[0], y: a.c[1] } : { x: a.r[0] + a.r[2] / 2, y: a.r[1] + a.r[3] / 2 })
const typeMs = (a) => a.text.length * 70 + 350

/* ---------- what the screen does ---------- */

function Typed({ a, live }) {
  const [n, setN] = useState(live ? 0 : a.text.length)
  useEffect(() => {
    if (!live) return
    const chars = [...a.text]
    let i = 0
    const t = setInterval(() => {
      i += 1
      setN(i)
      if (i >= chars.length) clearInterval(t)
    }, 70)
    return () => clearInterval(t)
  }, [live, a.text])
  const shown = [...a.text].slice(0, n).join('')
  return (
    <span
      className="absolute flex items-center overflow-hidden whitespace-nowrap normal-case"
      style={{
        left: `${a.r[0]}%`,
        top: `${a.r[1]}%`,
        width: `${a.r[2]}%`,
        height: `${a.r[3]}%`,
        background: a.bg,
        color: a.color,
        fontSize: `${a.fs}cqw`,
        paddingLeft: a.pad ? `${a.pad}cqw` : 0,
        borderRadius: a.radius,
        fontFamily: a.font || (a.mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'Inter, system-ui, sans-serif'),
        fontWeight: 500,
        letterSpacing: a.mono ? '0.04em' : 0,
      }}
    >
      {shown}
      <span className="ml-[1px] inline-block h-[1.1em] w-[1.5px] animate-pulse" style={{ background: a.color, opacity: n < a.text.length ? 1 : 0 }} />
    </span>
  )
}

function Effects({ acts, step, live, pressed, toast, tint }) {
  const cleared = new Set(acts.filter((a, i) => i < step && a.clears != null).map((a) => a.clears))
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {acts.map((a, i) => {
        const doneIt = i < step || (i === live && a.k === 'type')
        if (!doneIt || cleared.has(i)) return null
        if (a.k === 'type') return <Typed key={i} a={a} live={i === live} />
        if (a.k === 'ring')
          return (
            <motion.span
              key={i}
              className="absolute"
              style={{ left: `${a.r[0]}%`, top: `${a.r[1]}%`, width: `${a.r[2]}%`, height: `${a.r[3]}%`, borderRadius: a.radius, boxShadow: `inset 0 0 0 2px ${a.color}`, background: `${a.color}14` }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {a.check && (
                <span className="absolute right-[7%] top-[8%] grid size-[20%] min-h-[14px] min-w-[14px] place-items-center rounded-full" style={{ background: a.color }}>
                  <Check className="size-[70%] text-white" strokeWidth={3.5} />
                </span>
              )}
            </motion.span>
          )
        if (a.k === 'heart')
          return (
            <motion.span
              key={i}
              className="absolute"
              style={{ left: `${a.c[0]}%`, top: `${a.c[1]}%`, x: '-50%', y: '-50%' }}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.35, 1] }}
              transition={{ duration: 0.45 }}
            >
              <svg viewBox="0 0 24 24" style={{ width: `${a.size}cqw`, height: `${a.size}cqw` }}>
                <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.5.7-1.3 2.2-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" fill="#e0475e" />
              </svg>
            </motion.span>
          )
        if (a.k === 'lang')
          return (
            <motion.span key={i} className="absolute inset-0 normal-case" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
              {/* hindi, no longer chosen (a white patch first hides the old blue border) */}
              <span className="absolute bg-white" style={{ left: '5.6%', top: '29%', width: '43.5%', height: '10.4%', borderRadius: '3.8cqw' }} />
              <span className="absolute border border-[#e6e8ee] bg-white" style={{ left: '6.24%', top: '29.4%', width: '42.2%', height: '9.64%', borderRadius: '3.4cqw' }}>
                <span className="absolute font-bold leading-none text-[#1c2642]" style={{ left: '10.5%', top: '20%', fontSize: '5cqw', fontFamily: "'Kohinoor Devanagari', 'Noto Sans Devanagari', sans-serif" }}>हिंदी</span>
                <span className="absolute leading-none text-[#a9afbf]" style={{ left: '10.5%', top: '60%', fontSize: '3.3cqw', fontFamily: 'Satoshi, Inter, sans-serif' }}>Hindi</span>
              </span>
              {/* english, chosen */}
              <span className="absolute" style={{ left: '51.7%', top: '29.4%', width: '42%', height: '9.64%', borderRadius: '3.4cqw', background: 'rgba(29,78,215,0.09)', boxShadow: 'inset 0 0 0 2px #2146b5', mixBlendMode: 'multiply' }} />
              <motion.span
                className="absolute grid place-items-center rounded-full bg-[#1c4ed2]"
                style={{ left: `${51.7 + 42 * 0.829}%`, top: `${29.4 + 9.64 * 0.346}%`, width: `${42 * 0.148}%`, aspectRatio: 1, x: '-50%', y: '-50%' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                <Check className="size-[60%] text-white" strokeWidth={3} />
              </motion.span>
              {/* the button follows the language */}
              <span className="absolute grid place-items-center bg-[#1d4ed7] font-medium text-white" style={{ left: '6.24%', top: '84.75%', width: '87.5%', height: '6.3%', borderRadius: '3cqw', fontSize: '3.9cqw', fontFamily: 'Satoshi, Inter, sans-serif' }}>
                Continue
              </span>
            </motion.span>
          )
        if (a.k === 'bubble')
          return (
            <motion.span
              key={i}
              className="absolute right-[4.4%] max-w-[64%] rounded-[5cqw] rounded-br-[1.7cqw] normal-case text-white"
              style={{ top: `${a.top}%`, background: '#4049b2', fontSize: '3.75cqw', padding: '2.5cqw 3.6cqw', fontFamily: 'Satoshi, sans-serif', lineHeight: 1.3 }}
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {a.text}
            </motion.span>
          )
        return null
      })}
      {/* a momentary press */}
      <AnimatePresence>
        {pressed && (
          <motion.span
            key={pressed.k}
            className="absolute"
            style={{ left: `${pressed.a.r[0]}%`, top: `${pressed.a.r[1]}%`, width: `${pressed.a.r[2]}%`, height: `${pressed.a.r[3]}%`, borderRadius: pressed.a.radius, background: 'rgba(0,0,0,0.16)', boxShadow: `0 0 0 2px ${tint}` }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 0.97 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 0.18 }}
          />
        )}
      </AnimatePresence>
      {/* what the app says back */}
      <AnimatePresence>
        {toast && (
          <motion.span
            key={toast.k}
            className="absolute left-1/2 whitespace-nowrap rounded-full bg-[#1b1b1f]/90 normal-case text-white shadow-lg"
            style={{ top: `${toast.y}%`, fontSize: '3.3cqw', padding: '2.2cqw 4.4cqw', fontFamily: 'Inter, system-ui, sans-serif', x: '-50%' }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {toast.text}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

const LOOK_MS = 1500 // how long the demo lingers on a screen before reaching for the next tap
const MOVE_MS = 800
const PRESS_MS = 380
const START = { x: 78, y: 108 }

/* ---------- small pieces ---------- */

function Ripple({ at, tint }) {
  return (
    <AnimatePresence>
      {at && (
        <motion.span
          key={at.k}
          className="pointer-events-none absolute z-30 size-16 rounded-full"
          style={{ left: `${at.x}%`, top: `${at.y}%`, x: '-50%', y: '-50%', background: `${tint}66` }}
          initial={{ scale: 0.2, opacity: 0.9 }}
          animate={{ scale: 1.6, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
    </AnimatePresence>
  )
}

function Hotspot({ x, y, tint, label, onTap, loud, show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          key={`${x}-${y}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onTap()
          }}
          aria-label={label}
          className="absolute z-20 grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{ left: `${x}%`, top: `${y}%`, x: '-50%', y: '-50%' }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: loud ? 1.35 : 1 }}
          exit={{ opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.35, ease: EASE, delay: loud ? 0 : 0.35 }}
        >
          <span className="absolute inset-0 animate-ping rounded-full" style={{ background: `${tint}55` }} />
          <span className="absolute inset-[9px] rounded-full border-2 border-white shadow-[0_0_0_4px_rgba(0,0,0,0.25)]" style={{ background: `${tint}cc` }} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ---------- the phone ---------- */

function PhoneScreen({ reel, scene }) {
  if (reel.coded) return <BpScreen screen={scene[0]} />
  return <img src={img(scene[0])} alt="" draggable={false} className="absolute inset-0 size-full select-none object-cover object-top" />
}

function PhoneDevice({ reel, index, dir, children, onMiss, reduce }) {
  const scene = reel.scenes[index]
  const fade = reel.framed || reduce
  const inner = (
    <div className="absolute inset-0 [container-type:inline-size]" onClick={onMiss}>
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={index}
          custom={dir}
          className="absolute inset-0"
          variants={
            fade
              ? { in: { opacity: 0, scale: 1.015 }, on: { opacity: 1, scale: 1 }, out: { opacity: 0 } }
              : {
                  in: (d) => ({ x: d > 0 ? '100%' : '-30%', opacity: d > 0 ? 1 : 0.6 }),
                  on: { x: 0, opacity: 1 },
                  out: (d) => ({ x: d > 0 ? '-30%' : '100%', opacity: d > 0 ? 0.4 : 1 }),
                }
          }
          initial="in"
          animate="on"
          exit="out"
          transition={{ duration: fade ? 0.45 : 0.55, ease: EASE }}
        >
          <PhoneScreen reel={reel} scene={scene} />
        </motion.div>
      </AnimatePresence>
      {children}
    </div>
  )
  if (reel.framed) {
    return (
      <div className="relative h-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.55)]" style={{ aspectRatio: reel.ratio }}>
        {inner}
      </div>
    )
  }
  return (
    <div className="h-full rounded-[2.6rem] bg-[#0e0e0e] p-[3.2%] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/15" style={{ aspectRatio: reel.ratio * 1.035 }}>
      <div className="relative size-full overflow-hidden rounded-[2.1rem] bg-white">{inner}</div>
    </div>
  )
}

/* ---------- the browser ---------- */

function WebDevice({ reel, index, domain, scroller, tabRefs, onPick, nextIndex, tint, children }) {
  const scene = reel.scenes[index]
  return (
    <div className="relative flex size-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141414] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex h-9 shrink-0 items-center gap-1.5 px-3.5">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-3 h-5 flex-1 truncate rounded-md bg-white/5 px-3 text-[11px] leading-5 text-white/50">
          {domain}
          {scene[4] !== '/' ? scene[4] : ''}
        </span>
      </div>
      <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-white/10 px-2.5 pb-2 [scrollbar-width:none]">
        {reel.scenes.map((s, i) => (
          <button
            key={s[0]}
            ref={(el) => (tabRefs.current[i] = el)}
            type="button"
            onClick={() => onPick(i)}
            className={clsx('relative shrink-0 rounded-md px-2.5 py-1 text-[11.5px] transition', i === index ? 'bg-white/15 text-white' : 'text-white/50 hover:text-white/80')}
          >
            {i === nextIndex && <span className="absolute inset-0 animate-pulse rounded-md border" style={{ borderColor: tint, background: `${tint}22` }} />}
            <span className="relative">{s[1]}</span>
          </button>
        ))}
      </div>
      <div ref={scroller} className="relative flex-1 overflow-y-auto overscroll-contain bg-white [scrollbar-width:thin]">
        <motion.img
          key={scene[0]}
          src={img(scene[0])}
          alt={`${scene[1]} page`}
          draggable={false}
          className="block w-full select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>
      {children}
    </div>
  )
}

/* ---------- the player ---------- */

export function ShowReel({ study }) {
  const reel = REELS[study.slug]
  const reduce = useReducedMotion()
  const root = useRef(null)
  const inView = useInView(root, { amount: 0.4 })
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [auto, setAuto] = useState(!reduce)
  const [done, setDone] = useState(false)
  const [visited, setVisited] = useState(() => new Set([0]))
  const [phase, setPhase] = useState('look') // look → move → press
  const [finger, setFinger] = useState(START)
  const [ripple, setRipple] = useState(null)
  const [loud, setLoud] = useState(false)
  const [toast, setToast] = useState(null)
  const [skip, setSkip] = useState(null)
  const [webSpot, setWebSpot] = useState(null)
  const [step, setStep] = useState(0) // actions done on this screen
  const [live, setLive] = useState(-1) // the action playing out now
  const [pressed, setPressed] = useState(null)
  const [said, setSaid] = useState(null)
  const scroller = useRef(null)
  const tabRefs = useRef([])
  const device = useRef(null)
  const toastTimer = useRef(null)

  // the device tilts a little toward the pointer
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 })

  const scenes = reel?.scenes ?? []
  const last = scenes.length - 1
  const web = reel?.kind === 'web'
  const scene = scenes[index]
  const acts = ACTS[study.slug]?.[index] ?? []
  const act = step < acts.length ? acts[step] : null
  const task = act ? act.label : scene?.[2]

  // on the website, the next tap is the next page's tab
  const measureWeb = useCallback(() => {
    if (!web) return
    const t = tabRefs.current[Math.min(index + 1, last)]
    const d = device.current
    if (!t || !d) return
    const a = t.getBoundingClientRect()
    const b = d.getBoundingClientRect()
    const x = Math.round(((a.left + a.width / 2 - b.left) / b.width) * 1000) / 10
    const y = Math.round(((a.top + a.height / 2 - b.top) / b.height) * 1000) / 10
    setWebSpot((o) => (o && o.x === x && o.y === y ? o : { x, y }))
  }, [web, index, last])
  useLayoutEffect(() => {
    measureWeb()
    window.addEventListener('resize', measureWeb)
    return () => window.removeEventListener('resize', measureWeb)
  }, [measureWeb])
  const sx = act ? centre(act).x : web ? webSpot?.x : scene?.[4][0]
  const sy = act ? centre(act).y : web ? webSpot?.y : scene?.[4][1]
  const spot = useMemo(() => (sx == null ? null : { x: sx, y: sy }), [sx, sy])

  const yourTurn = useCallback(() => {
    setAuto(false)
    setToast('your turn — tap the glowing spot')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const go = useCallback(
    (i, by = 'user') => {
      if (i < 0 || i > last || i === index) return
      setDir(i > index ? 1 : -1)
      const gap = i === index + 1 ? scenes[index][5] : null
      if (gap) {
        setSkip(gap)
        setTimeout(() => setSkip(null), 1400)
      }
      setIndex(i)
      setStep(0)
      setLive(-1)
      setSaid(null)
      setPhase('look')
      setVisited((v) => new Set(v).add(i))
      if (by === 'user' && auto) yourTurn()
      if (web && scroller.current) scroller.current.scrollTop = 0
    },
    [index, last, scenes, auto, web, yourTurn],
  )

  const tap = useCallback(
    (by = 'user') => {
      if (!spot || live >= 0) return
      setRipple({ x: spot.x, y: spot.y, k: Date.now() })
      if (act) {
        if (by === 'user' && auto) yourTurn()
        const k = Date.now()
        if (act.k === 'press') {
          setPressed({ a: act, k })
          setTimeout(() => setPressed(null), 260)
        }
        if (act.toast) {
          setTimeout(() => setSaid({ text: act.toast, k, y: act.ty ?? 7.5 }), 250)
          setTimeout(() => setSaid((t) => (t?.k === k ? null : t)), 2000)
        }
        const wait = act.k === 'type' ? typeMs(act) : 450
        setLive(step)
        setTimeout(() => {
          setLive(-1)
          setStep((n) => n + 1)
          setPhase('look')
        }, wait)
        return
      }
      if (index === last) {
        if (by === 'user' && auto) setAuto(false)
        setTimeout(() => setDone(true), 380)
        return
      }
      setTimeout(() => go(index + 1, by), 260)
    },
    [spot, index, last, go, auto, act, step, live, yourTurn],
  )

  // the demo: look around, reach for the next tap, press it
  useEffect(() => {
    if (!auto || !inView || done || reduce || !spot) return
    let t
    let raf
    if (phase === 'look') {
      if (web && scroller.current && step === 0) {
        const el = scroller.current
        const end = Math.max(0, (el.scrollHeight - el.clientHeight) * 0.5)
        const start = performance.now()
        const dur = 2400
        const step = (now) => {
          const k = Math.min(1, (now - start) / dur)
          el.scrollTop = end * (1 - Math.cos(k * Math.PI)) * 0.5
          if (k < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
        t = setTimeout(() => setPhase('move'), dur + 300)
      } else t = setTimeout(() => setPhase('move'), step === 0 ? LOOK_MS : 650)
    } else if (phase === 'move') {
      setFinger({ x: spot.x, y: spot.y })
      t = setTimeout(() => setPhase('press'), MOVE_MS + 120)
    } else if (phase === 'press') {
      t = setTimeout(() => tap('demo'), PRESS_MS)
    }
    return () => {
      clearTimeout(t)
      cancelAnimationFrame(raf)
    }
  }, [auto, inView, done, reduce, phase, spot, web, tap, step])

  if (!reel) return null

  const miss = () => {
    setLoud(true)
    setTimeout(() => setLoud(false), 450)
    if (auto) yourTurn()
  }
  const replay = () => {
    setDone(false)
    setVisited(new Set([0]))
    setDir(-1)
    setIndex(0)
    setStep(0)
    setLive(-1)
    setSaid(null)
    setPhase('look')
    setFinger(START)
    setAuto(!reduce)
    if (scroller.current) scroller.current.scrollTop = 0
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(index + 1)
    else if (e.key === 'ArrowLeft') go(index - 1)
    else if (e.key === 'Enter') tap()
    else return
    e.preventDefault()
  }
  const finish = () => {
    const el = document.getElementById(`cs-${reel.finish}`)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' })
  }
  const demoOn = auto && !done && !reduce && inView

  const overlay = (
    <>
      {!web && (
        <AnimatePresence>
          <motion.div key={index} className="pointer-events-none absolute inset-0 z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <Effects acts={acts} step={step} live={live} pressed={pressed} toast={said} tint={study.tint} />
          </motion.div>
        </AnimatePresence>
      )}
      <Hotspot x={spot?.x} y={spot?.y} tint={study.tint} label={task} onTap={() => tap()} loud={loud} show={!!spot && !done && live < 0 && !(web && !act) && !(demoOn && phase !== 'look')} />
      <Ripple at={ripple} tint={study.tint} />
      <AnimatePresence>
        {demoOn && (
          <motion.span
            className="pointer-events-none absolute z-40"
            initial={{ opacity: 0, left: `${finger.x}%`, top: `${finger.y}%` }}
            animate={{ opacity: 1, left: `${finger.x}%`, top: `${finger.y}%`, scale: phase === 'press' ? 0.8 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ left: { duration: MOVE_MS / 1000, ease: EASE }, top: { duration: MOVE_MS / 1000, ease: EASE }, scale: { duration: 0.15 }, opacity: { duration: 0.3 } }}
          >
            {web ? (
              <MousePointer2 className="size-6 -translate-x-[3px] -translate-y-[2px] text-black drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]" fill="#fff" strokeWidth={1.5} />
            ) : (
              <span className="block size-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/90 bg-white/35 shadow-[0_6px_20px_rgba(0,0,0,0.35)] backdrop-blur-[2px]" />
            )}
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {skip && (
          <motion.span
            className="pointer-events-none absolute left-1/2 top-[42%] z-40 whitespace-nowrap rounded-full bg-black/80 px-4 py-2 font-mono text-[12px] text-white shadow-xl backdrop-blur"
            initial={{ opacity: 0, y: 10, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -8, x: '-50%' }}
            transition={{ duration: 0.35 }}
          >
            {skip}…
          </motion.span>
        )}
      </AnimatePresence>
    </>
  )

  return (
    <section ref={root} id="cs-reel" className="overflow-hidden px-5 py-20 md:px-8 md:py-28" aria-label={`${study.title}: try the flow`}>
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
        {/* the story */}
        <div className="min-w-0 lg:col-span-5 lg:py-4">
          <FadeUp>
            <p className="flex items-center gap-2.5 font-mono text-[12.5px] text-white/55">
              <Sparkles className="size-4" style={{ color: 'var(--tint)' }} />
              interactive demo · {scenes.length} {web ? 'pages' : 'screens'}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1]">{reel.heading}</h2>
            <p className="mt-5 max-w-md text-white/65">
              {web ? 'scroll the page, then click the glowing tab' : 'tap the glowing spot on the screen'} to move through the real flow — or let the demo drive.
            </p>
          </FadeUp>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => (done ? replay() : auto ? yourTurn() : setAuto(true))}
              className={clsx('flex items-center gap-2 rounded-full px-4 py-2 text-sm transition', auto && !done ? 'bg-white text-black' : 'border border-white/20 text-white hover:bg-white/10')}
            >
              {done ? <RotateCcw className="size-4" /> : auto ? <Hand className="size-4" /> : <Play className="size-4" />}
              {done ? 'play again' : auto ? 'let me try' : 'watch the demo'}
            </button>
            <span className="font-mono text-[12px] text-white/50">
              {String(visited.size).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')} seen
            </span>
          </div>

          <ol className="mt-8 hidden space-y-1 lg:block">
            {scenes.map((s, i) => {
              const on = i === index
              const seen = visited.has(i) && !on
              return (
                <li key={s[0]}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    className={clsx('group flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition', on ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]')}
                  >
                    <span
                      className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border font-mono text-[10.5px] transition"
                      style={
                        on
                          ? { background: study.tint, borderColor: study.tint, color: '#111' }
                          : seen
                            ? { borderColor: study.tint, color: 'var(--tint)' }
                            : { borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.5)' }
                      }
                    >
                      {seen ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className={clsx('block text-[15px] leading-snug transition', on ? 'text-white' : 'text-white/55 group-hover:text-white/80')}>{s[1]}</span>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            className="block overflow-hidden text-[13px] leading-snug text-white/60"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EASE }}
                          >
                            <span className="block pt-1">{s[3]}</span>
                            <span className="mt-1.5 block space-y-0.5 pb-1">
                              {[...(ACTS[study.slug]?.[i] ?? []).map((x) => x.label), s[2]].map((l, j) => (
                                <span key={l} className={clsx('flex items-center gap-1.5 font-mono text-[11.5px] transition', j < step ? 'text-white/40 line-through' : '')} style={j < step ? undefined : { color: 'var(--tint)', opacity: j === step ? 1 : 0.55 }}>
                                  {j < step ? <Check className="size-3" /> : <ArrowRight className="size-3" />} {l}
                                </span>
                              ))}
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        {/* the device */}
        <div className="min-w-0 lg:col-span-7">
          <div
            tabIndex={0}
            onKeyDown={onKey}
            onPointerMove={(e) => {
              if (reduce || e.pointerType !== 'mouse') return
              const r = e.currentTarget.getBoundingClientRect()
              mx.set((e.clientX - r.left) / r.width - 0.5)
              my.set((e.clientY - r.top) / r.height - 0.5)
            }}
            onPointerLeave={() => {
              mx.set(0)
              my.set(0)
            }}
            className={clsx(
              'relative flex items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-ink-2 outline-none [perspective:1600px] focus-visible:ring-2 focus-visible:ring-white/50',
              web ? 'h-[min(62vh,480px)] sm:h-[min(70vh,600px)]' : 'h-[min(72vh,580px)] sm:h-[min(78vh,660px)]',
            )}
          >
            <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(55% 60% at 50% 50%, ${study.tint}38, transparent 72%)` }} />
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

            <motion.div
              className={clsx('relative', web ? 'mt-10 h-[76%] w-[92%]' : 'h-[80%]')}
              style={{ rotateX: rx, rotateY: ry }}
              drag={web || reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(index + 1)
                else if (info.offset.x > 60) go(index - 1)
              }}
            >
              <div ref={device} className="relative h-full">
                {web ? (
                  <WebDevice
                    reel={reel}
                    index={index}
                    domain={study.domain}
                    scroller={scroller}
                    tabRefs={tabRefs}
                    onPick={(i) => (i === index + 1 ? tap() : go(i))}
                    nextIndex={done || index === last ? -1 : index + 1}
                    tint={study.tint}
                  >
                    {overlay}
                  </WebDevice>
                ) : (
                  <PhoneDevice reel={reel} index={index} dir={dir} onMiss={miss} reduce={reduce}>
                    {overlay}
                  </PhoneDevice>
                )}
              </div>
            </motion.div>

            {/* what to do on this screen */}
            <AnimatePresence mode="wait">
              {!done && (
                <motion.div
                  key={`${index}-${step}`}
                  className="pointer-events-none absolute left-4 top-4 z-30 max-w-[62%] rounded-2xl border border-white/10 bg-black/60 px-3.5 py-2.5 backdrop-blur-md md:left-5 md:top-5"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p className="font-mono text-[11px]" style={{ color: 'var(--tint)' }}>
                    {String(index + 1).padStart(2, '0')} · {scene[1]}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[13.5px] text-white">
                    {web ? <MousePointer2 className="size-3.5 shrink-0" /> : <Hand className="size-3.5 shrink-0" />} {task}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {[
              [-1, ChevronLeft, 'left-3', 'previous screen'],
              [1, ChevronRight, 'right-3', 'next screen'],
            ].map(([d, I, pos, label]) => (
              <button
                key={d}
                type="button"
                onClick={() => go(index + d)}
                disabled={index + d < 0 || index + d > last}
                aria-label={label}
                className={clsx('absolute bottom-3 z-30 grid size-10 place-items-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition hover:bg-black/75 disabled:opacity-30', pos)}
              >
                <I className="size-5" />
              </button>
            ))}

            <div className="absolute bottom-[27px] left-1/2 z-30 flex -translate-x-1/2 gap-1.5">
              {scenes.map((s, i) => (
                <button
                  key={s[0]}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`go to ${s[1]}`}
                  className="h-1.5 rounded-full transition-all"
                  style={{ width: i === index ? 20 : 6, background: i === index ? study.tint : visited.has(i) ? `${study.tint}88` : 'rgba(255,255,255,0.25)' }}
                />
              ))}
            </div>

            <AnimatePresence>
              {toast && (
                <motion.p
                  className="absolute right-4 top-4 z-30 hidden items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] text-black shadow-xl sm:flex md:right-5 md:top-5"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Hand className="size-4" /> {toast}
                </motion.p>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {done && (
                <motion.div className="absolute inset-0 z-40 grid place-items-center bg-black/55 p-6 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div
                    className="w-full max-w-xs rounded-3xl border border-white/10 bg-ink-2 p-6 text-center shadow-2xl"
                    initial={{ y: 24, scale: 0.95 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <span className="mx-auto grid size-14 place-items-center rounded-full" style={{ background: study.tint }}>
                      <Check className="size-7 text-black" strokeWidth={3} />
                    </span>
                    <p className="mt-4 font-display text-3xl">flow complete</p>
                    <p className="mt-2 text-sm text-white/60">
                      {scenes.length} {web ? 'pages' : 'screens'}, start to finish.
                    </p>
                    <div className="mt-5 flex flex-col gap-2">
                      <button type="button" onClick={finish} className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm text-black">
                        see every screen <ArrowRight className="size-4" />
                      </button>
                      <button type="button" onClick={replay} className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-white hover:bg-white/10">
                        <RotateCcw className="size-4" /> play again
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:hidden">
            {scenes.map((s, i) => (
              <button
                key={s[0]}
                type="button"
                onClick={() => go(i)}
                className="shrink-0 rounded-full border px-3 py-1.5 text-[12.5px] transition"
                style={i === index ? { background: study.tint, borderColor: study.tint, color: '#111' } : { borderColor: 'rgba(255,255,255,0.15)', color: visited.has(i) ? '#fff' : 'rgba(255,255,255,0.55)' }}
              >
                {i + 1}. {s[1]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShowReel
