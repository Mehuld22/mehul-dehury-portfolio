import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import clsx from 'clsx'

/* ---------------- sound: one shared Web Audio synth ---------------- */

// Major pentatonic steps: any run of keys sounds pleasant together.
const STEPS = [0, 2, 4, 7, 9]
const NAMES = ['c', 'd', 'e', 'g', 'a']

/** The i-th pentatonic note above `base` (a MIDI note number). */
export function pentatonic(i, base = 60) {
  const midi = base + Math.floor(i / 5) * 12 + STEPS[i % 5]
  return { midi, name: NAMES[i % 5], freq: 440 * 2 ** ((midi - 69) / 12) }
}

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

const KEYMAP = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"]

/**
 * A strip of keys that play on hover (mouse), on tap, and on a finger dragged across them.
 * `labels` replaces the note names (e.g. letters of a word). `keyboard` maps a–l to the keys
 * while the strip is on screen. Nothing animates until a key is pressed.
 */
export function PianoKeys({ count = 12, base = 60, labels, keyboard = false, size = 'md', className, label = 'piano' }) {
  const n = labels ? labels.length : count
  const notes = useRef(Array.from({ length: n }, (_, i) => pentatonic(i, base))).current
  const keyEls = useRef([])
  const timers = useRef([])
  const lastTouched = useRef(-1)
  const root = useRef(null)

  const press = useCallback(
    (i, velocity = 1) => {
      const el = keyEls.current[i]
      if (!el) return
      playNote(notes[i].freq, velocity)
      el.dataset.down = 'true'
      clearTimeout(timers.current[i])
      timers.current[i] = setTimeout(() => delete el.dataset.down, 160)
    },
    [notes],
  )

  // a–l on the keyboard while this strip is visible
  useEffect(() => {
    if (!keyboard) return
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(root.current)
    const down = (e) => {
      if (!visible || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      if (/input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return
      const i = KEYMAP.indexOf(e.key.toLowerCase())
      if (i >= 0 && i < n) press(i)
    }
    window.addEventListener('keydown', down)
    return () => (io.disconnect(), window.removeEventListener('keydown', down))
  }, [keyboard, n, press])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // touch / pen: play the key under the finger as it slides sideways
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

  const tall = { sm: 'h-6', md: 'h-24 md:h-32', lg: 'h-28 md:h-44' }[size]

  return (
    <div
      ref={root}
      role="group"
      aria-label={label}
      className={clsx('flex select-none touch-pan-y', size === 'sm' ? 'gap-[3px]' : 'gap-1 md:gap-1.5', className)}
      onPointerMove={onPointerMove}
      onPointerUp={() => (lastTouched.current = -1)}
      onPointerCancel={() => (lastTouched.current = -1)}
    >
      {notes.map((note, i) => (
        <button
          key={i}
          type="button"
          tabIndex={-1}
          data-key={i}
          ref={(el) => (keyEls.current[i] = el)}
          aria-label={`play ${labels ? labels[i] : note.name}`}
          onPointerEnter={(e) => e.pointerType === 'mouse' && press(i, 0.8)}
          onPointerDown={(e) => {
            lastTouched.current = i
            if (e.pointerType !== 'mouse') press(i)
            else press(i, 1)
          }}
          className={clsx(
            'piano-key group relative flex-1 overflow-hidden outline-none border border-white/10 bg-white/[0.03]',
            size === 'sm' ? 'w-[5px] flex-none rounded-[2px]' : 'rounded-b-md rounded-t-[3px]',
            tall,
          )}
        >
          <span aria-hidden className="piano-key-glow absolute inset-0" />
          {keyboard && size !== 'sm' && i < KEYMAP.length && (
            <span aria-hidden className="piano-key-label absolute left-2 top-2 hidden font-mono text-[10px] text-white/25 md:block">
              {KEYMAP[i]}
            </span>
          )}
          {size !== 'sm' && (
            <span
              aria-hidden
              className={clsx(
                'piano-key-label absolute inset-x-0 bottom-2 text-center md:bottom-3',
                labels ? 'font-display text-[clamp(1rem,3.2vw,2.6rem)] leading-none text-white/80' : 'font-mono text-[10px] text-white/35',
              )}
            >
              {labels ? labels[i] : note.name}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
