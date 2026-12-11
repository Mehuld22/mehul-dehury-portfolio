import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import clsx from 'clsx'

/* ---------------- sound: one shared Web Audio synth ---------------- */

const store = {
  muted: typeof localStorage !== 'undefined' && localStorage.getItem('piano-muted') === '1',
  unlocked: false,
  subs: new Set(),
}
const emit = () => store.subs.forEach((f) => f())
const subscribe = (f) => (store.subs.add(f), () => store.subs.delete(f))
let ctx = null
let master = null

function ensureContext() {
  if (ctx) return ctx
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = 0.55
  const tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = 2600
  master.connect(tone).connect(ctx.destination)
  return ctx
}

/** Browsers only allow sound after a click, tap or key press. */
function unlock() {
  const c = ensureContext()
  if (!c) return
  if (c.state === 'suspended') c.resume()
  if (!store.unlocked) {
    store.unlocked = true
    emit()
  }
}

if (typeof window !== 'undefined') {
  const once = () => {
    unlock()
    window.removeEventListener('pointerdown', once, true)
    window.removeEventListener('keydown', once, true)
  }
  window.addEventListener('pointerdown', once, true)
  window.addEventListener('keydown', once, true)
}

export function playNote(freq, velocity = 1) {
  if (store.muted || !store.unlocked || !ctx || ctx.state !== 'running') return
  const t = ctx.currentTime
  const voice = (type, mult, peak, decay) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = type
    o.frequency.value = freq * mult
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak * velocity, t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
    o.connect(g).connect(master)
    o.start(t)
    o.stop(t + decay + 0.05)
  }
  voice('triangle', 1, 0.22, 1.5) // body
  voice('sine', 2, 0.06, 0.6) // brightness
  voice('sine', 3, 0.025, 0.25) // hammer
}

export function useSound() {
  const muted = useSyncExternalStore(subscribe, () => store.muted, () => true)
  const unlocked = useSyncExternalStore(subscribe, () => store.unlocked, () => false)
  const toggle = useCallback(() => {
    unlock()
    store.muted = !store.muted
    localStorage.setItem('piano-muted', store.muted ? '1' : '0')
    emit()
  }, [])
  return { muted, unlocked, toggle }
}

export function SoundToggle({ className }) {
  const { muted, toggle } = useSound()
  const Icon = muted ? VolumeX : Volume2
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!muted}
      aria-label={muted ? 'turn piano sound on' : 'turn piano sound off'}
      title={muted ? 'sound off' : 'sound on'}
      className={clsx('grid size-10 place-items-center rounded-md border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white', className)}
    >
      <Icon className="size-4" />
    </button>
  )
}

/* ---------------- keys ---------------- */

const NOTE_NAMES = ['c', 'c#', 'd', 'd#', 'e', 'f', 'f#', 'g', 'g#', 'a', 'a#', 'b']
const WHITE_STEPS = [0, 2, 4, 5, 7, 9, 11]
// the usual music-app layout: home row = white keys, the row above = black keys
const KEYBOARD = "awsedftgyhujkolp;'"
const freqOf = (midi) => 440 * 2 ** ((midi - 69) / 12)

/** White keys from `base` (a C), with black keys wherever a real piano has them. */
function buildKeys(whiteCount, base) {
  const whites = Array.from({ length: whiteCount }, (_, i) => base + Math.floor(i / 7) * 12 + WHITE_STEPS[i % 7])
  const keys = whites.map((midi, i) => ({ midi, white: true, slot: i }))
  whites.forEach((midi, i) => {
    const pc = midi % 12
    if (i < whiteCount - 1 && pc !== 4 && pc !== 11) keys.push({ midi: midi + 1, white: false, slot: i + 1 })
  })
  return keys.map((k) => ({ ...k, freq: freqOf(k.midi), name: NOTE_NAMES[k.midi % 12], char: KEYBOARD[k.midi - base] }))
}

/**
 * A black-and-white piano that plays on hover (mouse), tap, or a finger dragged across it.
 * `vertical` turns it sideways: low notes at the bottom, black keys against the right edge.
 * `labels` names the white keys (e.g. letters of a word). `keyboard` maps the computer keyboard
 * while the piano is on screen. Nothing animates until a key is struck.
 */
export function PianoKeys({ whites = 10, base = 48, labels, keyboard = false, vertical = false, size = 'md', className, label = 'piano' }) {
  const W = labels ? labels.length : whites
  const keys = useRef(buildKeys(W, base)).current
  const keyEls = useRef([])
  const timers = useRef([])
  const lastTouched = useRef(-1)
  const root = useRef(null)

  const press = useCallback(
    (i, velocity = 1) => {
      const el = keyEls.current[i]
      if (!el) return
      playNote(keys[i].freq, velocity)
      el.dataset.down = 'true'
      clearTimeout(timers.current[i])
      timers.current[i] = setTimeout(() => delete el.dataset.down, 170)
    },
    [keys],
  )

  useEffect(() => {
    if (!keyboard) return
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(root.current)
    const down = (e) => {
      if (!visible || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      if (/input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return
      const i = keys.findIndex((k) => k.char === e.key.toLowerCase())
      if (i >= 0) press(i)
    }
    window.addEventListener('keydown', down)
    return () => (io.disconnect(), window.removeEventListener('keydown', down))
  }, [keyboard, keys, press])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const onPointerMove = (e) => {
    if (e.pointerType === 'mouse' || !e.buttons) return
    const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-key]')
    if (!hit || !root.current.contains(hit)) return
    const i = Number(hit.dataset.key)
    if (i !== lastTouched.current) {
      lastTouched.current = i
      press(i, 0.85)
    }
  }

  const small = size === 'sm'
  const unit = 100 / W
  const blackPos = (slot) =>
    vertical
      ? { bottom: `${slot * unit - unit * 0.32}%`, height: `${unit * 0.64}%`, right: 0, width: '60%' }
      : { left: `${slot * unit - unit * 0.32}%`, width: `${unit * 0.64}%`, top: 0, height: '60%' }

  return (
    <div
      ref={root}
      role="group"
      aria-label={label}
      className={clsx(
        'piano relative flex select-none overflow-hidden border border-black bg-black',
        vertical ? 'touch-pan-x flex-col-reverse' : 'touch-pan-y',
        small ? 'h-6 w-[78px] rounded-[3px]' : 'rounded-md',
        className,
      )}
      onPointerMove={onPointerMove}
      onPointerUp={() => (lastTouched.current = -1)}
      onPointerCancel={() => (lastTouched.current = -1)}
    >
      {keys.map((k, i) => (
        <button
          key={k.midi}
          type="button"
          tabIndex={-1}
          data-key={i}
          data-white={k.white || undefined}
          ref={(el) => (keyEls.current[i] = el)}
          aria-label={`play ${k.white && labels ? labels[k.slot] : k.name}`}
          onPointerEnter={(e) => e.pointerType === 'mouse' && press(i, 0.8)}
          onPointerDown={() => {
            lastTouched.current = i
            press(i, 1)
          }}
          style={k.white ? undefined : blackPos(k.slot)}
          className={clsx(
            'piano-key outline-none',
            k.white
              ? clsx('relative flex-1 bg-[#f4f4f2]', vertical ? 'border-t border-black/80' : 'border-l border-black/80', 'first:border-0')
              : clsx('absolute z-10 bg-[#111]', small ? 'rounded-[1px]' : vertical ? 'rounded-l-[4px]' : 'rounded-b-[4px]'),
          )}
        >
          {!small && k.white && (
            <span
              aria-hidden
              className={clsx(
                'piano-key-label absolute leading-none text-black/55',
                vertical ? 'left-3 top-1/2 -translate-y-1/2' : 'inset-x-0 bottom-2 text-center md:bottom-3',
                labels ? 'font-display text-[clamp(1rem,3vw,2.4rem)] text-black/80' : 'font-mono text-[10px]',
              )}
            >
              {labels ? labels[k.slot] : k.name}
            </span>
          )}
          {!small && keyboard && k.char && (
            <span
              aria-hidden
              className={clsx(
                'piano-key-char absolute hidden font-mono text-[9px] leading-none md:block',
                k.white ? 'text-black/30' : 'text-white/35',
                vertical ? (k.white ? 'right-2 top-1/2 -translate-y-1/2' : 'left-2 top-1/2 -translate-y-1/2') : k.white ? 'left-1/2 top-2 -translate-x-1/2' : 'bottom-2 left-1/2 -translate-x-1/2',
              )}
            >
              {k.char}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
