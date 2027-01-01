import { Fragment, useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BatteryFull,
  Bell,
  BookOpen,
  Bookmark,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Footprints,
  HeartHandshake,
  House,
  Leaf,
  Lock,
  MapPin,
  MessageCircle,
  PawPrint,
  Play,
  Search,
  Share2,
  Signal,
  SlidersHorizontal,
  Soup,
  Star,
  Trophy,
  UserRound,
  Users,
  Wifi,
} from 'lucide-react'
import { FadeUp } from './motion.jsx'

/* Better Place, drawn in code: the research schematics from the original boards, and the final
   screens developed from the low-fi wireframes. The screens are designed at 360 × 760 and scaled
   to whatever box they sit in, so they stay sharp everywhere. */

const INDIGO = '#4049b2' // the primary colour of the wireframes
const INK = '#1d1b33'
const MUTED = '#6d6a85'
const BG = '#f5f4fb'
const PINK = '#f29bb9'
const MINT = '#4fc3a1'
const SUN = '#f6b93b'

/* ============================== phone shell ============================== */

const W = 360
const H = 760

/** Scales a fixed 360 × 760 screen to the width of its box. */
function Scaled({ children }) {
  const box = useRef(null)
  const [s, setS] = useState(0)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setS(el.clientWidth / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className="relative w-full overflow-hidden" style={{ aspectRatio: `${W}/${H}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${s})`, opacity: s ? 1 : 0 }}>
        {children}
      </div>
    </div>
  )
}

/** A phone with one of the final screens inside. */
export function BpPhone({ screen, className, label }) {
  const Screen = SCREENS[screen]
  return (
    <div
      role="img"
      aria-label={label ?? `better place — ${screen} screen`}
      className={clsx('rounded-[13%/6.2%] bg-[#151313] p-[3.4%] shadow-[0_30px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15', className)}
    >
      <div className="relative overflow-hidden rounded-[10%/4.8%]">
        <Scaled>
          <Screen />
        </Scaled>
      </div>
    </div>
  )
}

/* ============================== screen parts ============================== */

function StatusBar({ dark }) {
  return (
    <div className={clsx('flex h-[44px] items-center justify-between px-[26px] text-[13px] font-semibold', dark ? 'text-white' : 'text-[#1d1b33]')}>
      <span>9:41</span>
      <span className="absolute left-1/2 top-[10px] h-[24px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-[5px]">
        <Signal className="size-[14px]" strokeWidth={2.4} />
        <Wifi className="size-[14px]" strokeWidth={2.4} />
        <BatteryFull className="size-[18px]" strokeWidth={2} />
      </span>
    </div>
  )
}

const NAV = [
  ['home', House],
  ['saved', Bookmark],
  ['chat', MessageCircle],
  ['account', UserRound],
]

function TabBar({ active }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-[74px] items-start justify-around border-t border-[#e7e5f2] bg-white px-[10px] pt-[10px]">
      {NAV.map(([k, I]) => (
        <span key={k} className="flex w-[64px] flex-col items-center gap-[4px] text-[10.5px] font-medium" style={{ color: k === active ? INDIGO : '#9b98b2' }}>
          <I className="size-[21px]" strokeWidth={k === active ? 2.3 : 1.9} fill={k === active ? `${INDIGO}22` : 'none'} />
          {k}
        </span>
      ))}
      <span className="absolute bottom-[7px] left-1/2 h-[4px] w-[118px] -translate-x-1/2 rounded-full bg-[#1d1b33]" />
    </div>
  )
}

// Illustrated covers for causes, instead of photographs.
const ILLOS = {
  read: { icon: BookOpen, from: '#ffd6e3', to: '#ffb38a', ink: '#c2456f', tag: 'education' },
  green: { icon: Leaf, from: '#c9f2e1', to: '#7fd6b4', ink: '#1f8a68', tag: 'environment' },
  food: { icon: Soup, from: '#fff0c2', to: '#ffc861', ink: '#b5761a', tag: 'hunger' },
  paws: { icon: PawPrint, from: '#dfe3ff', to: '#a9b1ff', ink: '#4049b2', tag: 'animals' },
  care: { icon: HeartHandshake, from: '#f4d9ff', to: '#d39bf2', ink: '#8a3db3', tag: 'elder care' },
}

function Illo({ kind, className, icon = 34 }) {
  const d = ILLOS[kind]
  const I = d.icon
  return (
    <div className={clsx('overflow-hidden', !/\babsolute\b/.test(className ?? '') && 'relative', className)} style={{ background: `linear-gradient(135deg, ${d.from}, ${d.to})` }}>
      <span className="absolute -right-[18%] -top-[30%] aspect-square w-[70%] rounded-full bg-white/25" />
      <span className="absolute -bottom-[35%] -left-[10%] aspect-square w-[55%] rounded-full bg-white/20" />
      <span className="absolute bottom-[14%] right-[12%] h-[10%] w-[26%] rounded-full bg-white/30" />
      <I className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: icon, height: icon, color: d.ink }} strokeWidth={1.6} />
    </div>
  )
}

function Faces({ n = 3, size = 22, ring = '#fff' }) {
  const tones = ['#ffb38a', '#7fd6b4', '#a9b1ff', '#f29bb9']
  return (
    <span className="flex">
      {Array.from({ length: n }, (_, i) => (
        <span
          key={i}
          className="grid place-items-center rounded-full text-[9px] font-bold text-white"
          style={{ width: size, height: size, background: tones[i % 4], marginLeft: i ? -size * 0.32 : 0, boxShadow: `0 0 0 2px ${ring}` }}
        >
          {'ASKM'[i]}
        </span>
      ))}
    </span>
  )
}

const Btn = ({ children, ghost, className }) => (
  <span
    className={clsx('grid h-[48px] place-items-center rounded-[14px] text-[15px] font-semibold', className)}
    style={ghost ? { color: INDIGO, boxShadow: `inset 0 0 0 1.5px ${INDIGO}40`, background: '#fff' } : { color: '#fff', background: INDIGO }}
  >
    {children}
  </span>
)

/* ============================== the screens ============================== */

function HomeScreen() {
  return (
    <div className="relative h-full font-[Satoshi,sans-serif]" style={{ background: BG, color: INK }}>
      <StatusBar />
      <div className="px-[20px]">
        <div className="mt-[6px] flex items-center justify-between">
          <div>
            <p className="text-[13px]" style={{ color: MUTED }}>
              good morning,
            </p>
            <p className="text-[22px] font-bold leading-tight">riya</p>
          </div>
          <div className="flex items-center gap-[10px]">
            <span className="relative grid size-[40px] place-items-center rounded-full bg-white shadow-[0_2px_8px_rgba(29,27,51,0.06)]">
              <Bell className="size-[19px]" strokeWidth={2} />
              <span className="absolute right-[10px] top-[9px] size-[8px] rounded-full ring-2 ring-white" style={{ background: PINK }} />
            </span>
            <span className="grid size-[40px] place-items-center rounded-full text-[15px] font-bold text-white" style={{ background: '#ffb38a' }}>
              R
            </span>
          </div>
        </div>

        <div className="relative mt-[16px] overflow-hidden rounded-[20px] p-[16px] text-white" style={{ background: INDIGO }}>
          <span className="absolute -right-[30px] -top-[40px] size-[130px] rounded-full bg-white/10" />
          <div className="relative flex items-center justify-between">
            <span className="text-[12px] font-medium text-white/75">monthly goal</span>
            <span className="flex items-center gap-[4px] rounded-full bg-white/15 px-[9px] py-[3px] text-[11px] font-semibold">
              <Trophy className="size-[12px]" style={{ color: SUN }} /> level 3 · helper
            </span>
          </div>
          <p className="relative mt-[6px] text-[26px] font-bold leading-none">
            6 <span className="text-[15px] font-medium text-white/70">of 10 hours</span>
          </p>
          <div className="relative mt-[12px] h-[8px] rounded-full bg-white/20">
            <div className="h-full w-[60%] rounded-full" style={{ background: SUN }} />
          </div>
          <p className="relative mt-[8px] text-[11.5px] text-white/75">4 more hours to your next badge</p>
        </div>

        <div className="mt-[16px] flex gap-[10px]">
          <span className="flex h-[46px] flex-1 items-center gap-[10px] rounded-[14px] bg-white px-[14px] text-[13.5px] shadow-[0_2px_8px_rgba(29,27,51,0.05)]" style={{ color: '#9b98b2' }}>
            <Search className="size-[17px]" /> causes, ngos or places
          </span>
          <span className="grid size-[46px] place-items-center rounded-[14px] bg-white shadow-[0_2px_8px_rgba(29,27,51,0.05)]">
            <SlidersHorizontal className="size-[18px]" />
          </span>
        </div>

        <div className="mt-[12px] flex gap-[8px] overflow-hidden whitespace-nowrap text-[12.5px] font-medium">
          {['all', 'community', 'city', 'national', 'international'].map((c, i) => (
            <span key={c} className="rounded-full px-[13px] py-[7px]" style={i ? { background: '#fff', color: MUTED } : { background: INK, color: '#fff' }}>
              {c}
            </span>
          ))}
        </div>

        <div className="mt-[18px] flex items-baseline justify-between">
          <p className="text-[16px] font-bold">recommended for you</p>
          <p className="text-[12.5px] font-semibold" style={{ color: INDIGO }}>
            see all
          </p>
        </div>
        <div className="mt-[10px] flex gap-[12px]">
          {[
            ['green', 'yamuna clean-up', 'sat, 21 dec · 4 km'],
            ['food', 'community kitchen', 'sun, 22 dec · 1 km'],
            ['paws', 'shelter walk', 'daily · 6 km'],
          ].map(([k, t, m]) => (
            <div key={t} className="w-[150px] shrink-0 overflow-hidden rounded-[16px] bg-white shadow-[0_2px_10px_rgba(29,27,51,0.06)]">
              <Illo kind={k} className="h-[78px]" icon={26} />
              <div className="p-[10px]">
                <p className="text-[13px] font-bold leading-tight">{t}</p>
                <p className="mt-[3px] text-[11px]" style={{ color: MUTED }}>
                  {m}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[14px] overflow-hidden rounded-[18px] bg-white shadow-[0_2px_10px_rgba(29,27,51,0.06)]">
          <Illo kind="read" className="h-[96px]" />
          <div className="p-[13px]">
            <p className="text-[11px] font-semibold tracking-[0.02em]" style={{ color: '#c2456f' }}>
              education · community
            </p>
            <p className="mt-[3px] text-[16px] font-bold">weekend reading circle</p>
            <div className="mt-[8px] flex items-center gap-[8px] text-[11.5px]" style={{ color: MUTED }}>
              <Faces n={2} size={20} /> 2 friends going
            </div>
          </div>
        </div>
      </div>
      <TabBar active="home" />
    </div>
  )
}

const DETAILS = [
  ['highlights', 'read with children, 8–12 yrs'],
  ['roles', 'reading buddy, storyteller'],
  ['location', 'lajpat nagar, delhi'],
  ['dates', 'sat 14 – sun 15 dec'],
  ['schedule', '10 am – 1 pm'],
  ['accommodation', 'not needed'],
  ['fees', 'free'],
]

function NgoPage({ dim }) {
  return (
    <div className="relative h-full font-[Satoshi,sans-serif]" style={{ background: '#fff', color: INK }}>
      <div className="relative h-[250px]">
        <Illo kind="read" className="absolute inset-0" icon={60} />
        <div className="absolute inset-x-0 top-0">
          <StatusBar />
        </div>
        <div className="absolute inset-x-[18px] top-[50px] flex justify-between">
          <span className="grid size-[38px] place-items-center rounded-full bg-white/85">
            <ChevronLeft className="size-[20px]" />
          </span>
          <span className="grid size-[38px] place-items-center rounded-full bg-white/85">
            <Bookmark className="size-[18px]" />
          </span>
        </div>
        <span className="absolute bottom-[16px] left-[18px] flex items-center gap-[8px] rounded-full bg-black/55 py-[5px] pl-[5px] pr-[12px] text-[11.5px] font-medium text-white">
          <span className="grid size-[24px] place-items-center rounded-full bg-white">
            <Play className="ml-[2px] size-[11px]" fill={INK} color={INK} />
          </span>
          a message from the team · 1:12
        </span>
      </div>
      <div className="-mt-[14px] relative rounded-t-[22px] bg-white px-[20px] pt-[18px]">
        <span className="rounded-full px-[10px] py-[4px] text-[11px] font-semibold" style={{ background: '#ffe3ec', color: '#c2456f' }}>
          education · community
        </span>
        <p className="mt-[10px] text-[22px] font-bold leading-tight">weekend reading circle</p>
        <div className="mt-[6px] flex items-center gap-[6px] text-[12.5px]" style={{ color: MUTED }}>
          pustak ghar <BadgeCheck className="size-[15px]" style={{ color: INDIGO }} />
          <span className="mx-[2px]">·</span>
          <Star className="size-[13px]" fill={SUN} color={SUN} /> 4.8 <span>(126 reviews)</span>
        </div>
        <div className="mt-[14px] grid grid-cols-3 rounded-[14px] py-[10px] text-center" style={{ background: BG }}>
          {[
            ['24/30', 'spots filled'],
            ['3', 'friends going'],
            ['2 km', 'from you'],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="text-[15px] font-bold">{v}</p>
              <p className="text-[10.5px]" style={{ color: MUTED }}>
                {l}
              </p>
            </div>
          ))}
        </div>
        <ul className="mt-[6px]">
          {DETAILS.map(([k, v]) => (
            <li key={k} className="flex items-center justify-between border-b border-[#efedf6] py-[9px] text-[13px]">
              <span style={{ color: MUTED }}>{k}</span>
              <span className="flex items-center gap-[4px] font-semibold">
                {v} <ChevronRight className="size-[14px]" style={{ color: '#b3b0c8' }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex gap-[10px] border-t border-[#efedf6] bg-white px-[20px] pb-[26px] pt-[12px]">
        <Btn ghost className="w-[96px]">
          donate
        </Btn>
        <Btn className="flex-1">volunteer</Btn>
      </div>
      {dim && <div className="absolute inset-0 bg-[#1d1b33]/55" />}
    </div>
  )
}

function ConfirmScreen() {
  return (
    <div className="relative h-full font-[Satoshi,sans-serif]" style={{ color: INK }}>
      <NgoPage dim />
      <div className="absolute inset-x-0 bottom-0 rounded-t-[26px] bg-white px-[20px] pb-[28px] pt-[10px]">
        <span className="mx-auto block h-[5px] w-[40px] rounded-full bg-[#dcdaea]" />
        <p className="mt-[16px] text-[20px] font-bold">confirm your spot</p>
        <p className="mt-[4px] text-[13px]" style={{ color: MUTED }}>
          weekend reading circle · pustak ghar
        </p>
        <ul className="mt-[14px] space-y-[10px] rounded-[16px] p-[14px] text-[13px]" style={{ background: BG }}>
          {[
            [Users, 'role', 'reading buddy'],
            [CalendarDays, 'date', 'sat, 14 dec'],
            [Clock, 'time', '10 am – 1 pm'],
            [MapPin, 'place', 'lajpat nagar, delhi'],
          ].map(([I, k, v]) => (
            <li key={k} className="flex items-center gap-[10px]">
              <span className="grid size-[30px] place-items-center rounded-[9px] bg-white">
                <I className="size-[15px]" style={{ color: INDIGO }} />
              </span>
              <span className="w-[42px]" style={{ color: MUTED }}>
                {k}
              </span>
              <span className="font-semibold">{v}</span>
            </li>
          ))}
        </ul>
        <p className="mt-[12px] flex items-center gap-[8px] text-[12px]" style={{ color: MUTED }}>
          <Bell className="size-[14px]" style={{ color: INDIGO }} /> we’ll remind you a day before
        </p>
        <div className="mt-[16px] flex gap-[10px]">
          <Btn ghost className="flex-1">
            cancel
          </Btn>
          <Btn className="flex-1">confirm</Btn>
        </div>
      </div>
    </div>
  )
}

function DoneScreen() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  return (
    <div className="relative h-full font-[Satoshi,sans-serif]" style={{ background: '#fff', color: INK }}>
      <StatusBar />
      <div className="px-[20px] text-center">
        <span className="relative mx-auto mt-[18px] grid size-[76px] place-items-center rounded-full" style={{ background: `${MINT}26` }}>
          <span className="grid size-[54px] place-items-center rounded-full" style={{ background: MINT }}>
            <Check className="size-[28px] text-white" strokeWidth={3} />
          </span>
        </span>
        <p className="mt-[14px] text-[24px] font-bold">you’re in!</p>
        <p className="mt-[4px] text-[13px]" style={{ color: MUTED }}>
          weekend reading circle · reading buddy
        </p>
        <p className="mx-auto mt-[10px] flex w-fit items-center gap-[6px] rounded-full px-[12px] py-[5px] text-[12px] font-semibold" style={{ background: '#fff4da', color: '#a86a06' }}>
          <Flame className="size-[13px]" /> +30 points when you check in
        </p>
      </div>
      <div className="mx-[20px] mt-[16px] rounded-[18px] border border-[#efedf6] p-[14px]">
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-bold">december</p>
          <span className="flex gap-[14px]" style={{ color: MUTED }}>
            <ChevronLeft className="size-[17px]" />
            <ChevronRight className="size-[17px]" />
          </span>
        </div>
        <div className="mt-[10px] grid grid-cols-7 gap-y-[6px] text-center text-[12px]">
          {['m', 't', 'w', 't', 'f', 's', 's'].map((d, i) => (
            <span key={i} className="text-[10.5px] font-semibold" style={{ color: '#9b98b2' }}>
              {d}
            </span>
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <span key={`b${i}`} />
          ))}
          {days.map((d) => (
            <span
              key={d}
              className={clsx('mx-auto grid size-[28px] place-items-center rounded-full', d === 14 || d === 15 ? 'font-bold text-white' : '')}
              style={{
                background: d === 14 || d === 15 ? INDIGO : d === 13 ? '#ffe3ec' : undefined,
                color: d === 14 || d === 15 ? '#fff' : d === 13 ? '#c2456f' : undefined,
              }}
            >
              {d}
            </span>
          ))}
        </div>
        <p className="mt-[10px] flex items-center gap-[6px] border-t border-[#efedf6] pt-[10px] text-[12px]" style={{ color: MUTED }}>
          <span className="size-[8px] rounded-full" style={{ background: '#f07a9a' }} /> reminder set for fri, 13 dec
        </p>
      </div>
      <div className="absolute inset-x-[20px] bottom-[28px] space-y-[10px]">
        <Btn>back to home</Btn>
        <Btn ghost>cancel the event</Btn>
      </div>
    </div>
  )
}

function RewardsScreen() {
  const badges = [
    [Footprints, 'first step', '#ffb38a'],
    [BookOpen, 'bookworm', PINK],
    [Flame, 'weekend hero', SUN],
    [Lock, 'team player', '#d8d6e6'],
  ]
  return (
    <div className="relative h-full font-[Satoshi,sans-serif]" style={{ background: BG, color: INK }}>
      <StatusBar />
      <div className="px-[20px]">
        <div className="mt-[6px] flex items-center justify-between">
          <p className="text-[22px] font-bold">your impact</p>
          <span className="grid size-[40px] place-items-center rounded-full bg-white">
            <Share2 className="size-[18px]" />
          </span>
        </div>
        <div className="mt-[14px] flex items-center gap-[16px] rounded-[20px] bg-white p-[16px]">
          <svg viewBox="0 0 80 80" className="size-[84px] shrink-0 -rotate-90">
            <circle cx="40" cy="40" r="33" fill="none" stroke="#eceaf6" strokeWidth="9" />
            <circle cx="40" cy="40" r="33" fill="none" stroke={INDIGO} strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray="64 100" />
          </svg>
          <div>
            <p className="text-[12px] font-semibold tracking-[0.02em]" style={{ color: INDIGO }}>
              level 3 · helper
            </p>
            <p className="mt-[2px] text-[24px] font-bold leading-none">
              640 <span className="text-[13px] font-medium" style={{ color: MUTED }}>/ 1000 pts</span>
            </p>
            <p className="mt-[6px] text-[12px]" style={{ color: MUTED }}>
              12 hours · 5 ngos · 3 causes
            </p>
          </div>
        </div>

        <div className="mt-[12px] rounded-[20px] bg-white p-[16px]">
          <div className="flex items-baseline justify-between">
            <p className="text-[14px] font-bold">december goal</p>
            <p className="text-[12px] font-semibold" style={{ color: INDIGO }}>
              6 / 10 hours
            </p>
          </div>
          <div className="mt-[10px] flex gap-[4px]">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className="h-[10px] flex-1 rounded-full" style={{ background: i < 6 ? SUN : '#eceaf6' }} />
            ))}
          </div>
        </div>

        <p className="mt-[16px] text-[15px] font-bold">badges</p>
        <div className="mt-[10px] grid grid-cols-4 gap-[8px] text-center">
          {badges.map(([I, t, c]) => (
            <div key={t}>
              <span className="mx-auto grid size-[56px] place-items-center rounded-[18px]" style={{ background: `${c}33` }}>
                <I className="size-[24px]" style={{ color: c === '#d8d6e6' ? '#a19eb8' : c }} strokeWidth={2} />
              </span>
              <p className="mt-[5px] text-[10.5px] font-medium leading-tight" style={{ color: MUTED }}>
                {t}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-[14px] flex items-center gap-[12px] rounded-[18px] p-[12px] text-white" style={{ background: INDIGO }}>
          <span className="grid size-[44px] shrink-0 place-items-center rounded-[13px] bg-white/15">
            <Play className="ml-[2px] size-[16px]" fill="#fff" />
          </span>
          <div className="text-[12.5px] leading-snug">
            <p className="font-bold">pustak ghar sent you a thank-you</p>
            <p className="text-white/70">watch · 0:42</p>
          </div>
        </div>

        <p className="mt-[14px] text-[15px] font-bold">friends this month</p>
        <ul className="mt-[6px]">
          {[
            ['aman', 9, '#7fd6b4'],
            ['you', 6, '#ffb38a'],
            ['kavya', 4, '#a9b1ff'],
          ].map(([n, h, c], i) => (
            <li key={n} className="flex items-center gap-[10px] py-[5px] text-[13px]">
              <span className="w-[12px] text-[12px] font-bold" style={{ color: MUTED }}>
                {i + 1}
              </span>
              <span className="grid size-[28px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: c }}>
                {n[0].toUpperCase()}
              </span>
              <span className={clsx('flex-1', n === 'you' && 'font-bold')}>{n}</span>
              <span className="font-semibold">{h} hrs</span>
            </li>
          ))}
        </ul>
      </div>
      <TabBar active="account" />
    </div>
  )
}

const SCREENS = { home: HomeScreen, ngo: () => <NgoPage />, confirm: ConfirmScreen, done: DoneScreen, rewards: RewardsScreen }

/* ============================== final designs section ============================== */

/** The final screens, with the low-fi wireframe each came from one tap away. */
export function FinalScreens({ study }) {
  const f = study.wireframes
  const [view, setView] = useState('final')
  return (
    <>
      <div className="mt-10 inline-flex rounded-full border border-white/15 p-1 font-mono text-[12.5px]">
        {['final', 'wireframe'].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            className={clsx('rounded-full px-4 py-1.5 transition-colors', view === v ? 'text-black' : 'text-white/65 hover:text-white')}
            style={view === v ? { background: study.tint } : undefined}
          >
            {v}
          </button>
        ))}
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-5">
        {f.items.map((it, i) => (
          <li key={it.screen}>
            <FadeUp delay={(i % 5) * 0.06}>
              <div className="relative mx-auto max-w-[240px]">
                {view === 'final' || !it.wire ? (
                  <BpPhone screen={it.screen} label={`better place — ${it.title}`} />
                ) : (
                  <img src={`${import.meta.env.BASE_URL}img/${it.wire}`} alt={`${it.title} — low-fi wireframe`} className="w-full" style={{ borderRadius: '14% / 6.6%' }} />
                )}
                {view === 'wireframe' && !it.wire && (
                  <span className="absolute inset-x-0 -bottom-3 mx-auto w-fit rounded-full bg-black/80 px-3 py-1 font-mono text-[11.5px] text-white/80">new in the final design</span>
                )}
              </div>
              <div className="mt-6">
                <p className="font-mono text-[12.5px]" style={{ color: study.tint }}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-display text-xl">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{it.body}</p>
              </div>
            </FadeUp>
          </li>
        ))}
      </ul>
      {f.note && <p className="mt-12 max-w-3xl border-t border-white/10 pt-6 text-sm text-white/50">{f.note}</p>}
    </>
  )
}

/* ============================== research schematics ============================== */

const Node = ({ children, className, style }) => (
  <span className={clsx('inline-flex items-center rounded-lg px-3 py-1.5 text-sm leading-snug', className)} style={style}>
    {children}
  </span>
)

/** The ngo mind map: what ngo websites show, the kinds of volunteering, and how ngos are grouped. */
function NgoMap({ map, tint }) {
  const side = (s) => map.branches.filter((b) => b.side === s)
  const Card = ({ b, align }) => (
    <div className={clsx('relative flex flex-col justify-center rounded-xl border border-white/10 bg-ink-3 p-5', align === 'right' && 'md:items-end md:text-right')}>
      <p className="font-display text-xl" style={{ color: tint }}>
        {b.title}
      </p>
      <ul className={clsx('mt-3 flex flex-wrap gap-2', align === 'right' && 'md:justify-end')}>
        {b.items.map((x) => (
          <li key={x}>
            <Node className="border border-white/15 text-white/80">{x}</Node>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_7rem_1fr] md:gap-0">
      <div className="order-2 grid gap-4 md:order-1 md:grid-rows-2">
        {side('left').map((b) => (
          <Card key={b.title} b={b} align="right" />
        ))}
      </div>
      <div className="relative order-1 grid place-items-center py-2 md:order-2 md:py-0">
        <span aria-hidden className="absolute left-0 top-1/4 hidden h-1/2 w-px md:block" style={{ background: `${tint}80` }} />
        <span aria-hidden className="absolute right-0 top-1/4 hidden h-1/2 w-px md:block" style={{ background: `${tint}80` }} />
        <span aria-hidden className="absolute inset-x-0 top-1/2 hidden h-px md:block" style={{ background: `${tint}80` }} />
        <span aria-hidden className="absolute left-0 top-1/4 hidden h-px w-3 md:block" style={{ background: `${tint}80` }} />
        <span aria-hidden className="absolute bottom-1/4 left-0 hidden h-px w-3 md:block" style={{ background: `${tint}80` }} />
        <span aria-hidden className="absolute right-0 top-1/4 hidden h-px w-3 md:block" style={{ background: `${tint}80` }} />
        <span aria-hidden className="absolute bottom-1/4 right-0 hidden h-px w-3 md:block" style={{ background: `${tint}80` }} />
        <span className="relative grid size-20 place-items-center rounded-full font-display text-2xl text-black" style={{ background: tint }}>
          {map.center}
        </span>
      </div>
      <div className="order-3 grid gap-4 md:grid-rows-2">
        {side('right').map((b) => (
          <Card key={b.title} b={b} />
        ))}
      </div>
    </div>
  )
}

/** The question plan for the two user groups, as chains of questions. */
function QuestionTree({ groups, tint }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      {groups.map((g, gi) => (
        <div key={g.name} className="rounded-xl border border-white/10 bg-ink-3 p-5 md:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg font-display text-xl text-black" style={{ background: gi ? '#8f96ff' : tint }}>
              {g.letter}
            </span>
            <p className="font-display text-xl">{g.name}</p>
          </div>
          <ul className="mt-5 space-y-3">
            {g.chains.map((c, ci) => (
              <li key={ci} className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
                {c.map((step, si) => (
                  <Fragment key={si}>
                    {si > 0 && <ArrowRight aria-hidden className="size-3.5 shrink-0 text-white/35" />}
                    {Array.isArray(step) ? (
                      <span className="flex flex-col gap-1.5">
                        {step.map((x) => (
                          <Node key={x} className="border border-dashed border-white/25 text-white/70">
                            {x}
                          </Node>
                        ))}
                      </span>
                    ) : (
                      <Node className="bg-white/[0.07] text-white/85">{step}</Node>
                    )}
                  </Fragment>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** Sticky-note clusters, like the affinity boards. */
function Stickies({ boards }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {boards.map((b) => (
        <div key={b.title} className="rounded-xl border border-white/10 bg-ink-3 p-5 md:p-6">
          <p className="font-display text-xl">{b.title}</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {b.clusters.map((c) => (
              <div key={c.title}>
                <p className="font-mono text-[12.5px] text-white/55">{c.title}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {c.notes.map((n, i) => (
                    <li
                      key={n}
                      className="grid min-h-[4.2rem] w-[calc(50%-0.25rem)] place-items-center p-2.5 text-center text-[13px] font-medium leading-tight text-[#1d1b33] shadow-[0_8px_16px_-8px_rgba(0,0,0,0.6)]"
                      style={{ background: c.color, transform: `rotate(${((i * 37) % 5) - 2}deg)` }}
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** The research boards section: the ngo map, the question plan and the two affinity boards. */
export function ResearchBoards({ study }) {
  const b = study.boards
  const blocks = [
    ['ngo research', <NgoMap key="m" map={b.ngoMap} tint={study.tint} />],
    ['the questions', <QuestionTree key="q" groups={b.questions} tint={study.tint} />],
    ['what we heard', <Stickies key="s" boards={b.stickies} />],
  ]
  return (
    <div className="mt-14 space-y-14">
      {blocks.map(([t, el], i) => (
        <FadeUp key={t} amount={0.1}>
          <p className="mb-5 flex items-center gap-3 font-mono text-[12.5px] text-white/55">
            <span style={{ color: study.tint }}>{String(i + 1).padStart(2, '0')}</span>
            {t}
          </p>
          {el}
        </FadeUp>
      ))}
    </div>
  )
}

/* ============================== journey maps ============================== */

const ROWS = [
  ['actions', 'what they do'],
  ['touch', 'what they use'],
  ['thoughts', 'what they think'],
  ['opps', 'what we can do'],
]

function JourneyBoard({ board, tint }) {
  const cols = board.phases.flatMap((p) => p.steps.map((s) => ({ ...s, phase: p })))
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-ink-3 [scrollbar-width:thin]" data-lenis-prevent>
      <table className="w-full min-w-[760px] border-collapse text-left text-[13px] leading-snug" style={{ minWidth: 150 + cols.length * 118 }}>
        <thead>
          <tr>
            <th className="sticky left-0 z-10 w-[150px] bg-ink-3 p-4 align-bottom font-mono text-[12px] font-normal text-white/50">phase</th>
            {board.phases.map((p) => (
              <th key={p.name} colSpan={p.steps.length} className="p-0 align-bottom">
                <span className="m-1 block rounded-md px-3 py-2 font-display text-base font-normal" style={{ background: p.color, color: p.dark ? '#fff' : '#1d1b33' }}>
                  {p.name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([k, label]) => (
            <tr key={k} className="border-t border-white/10">
              <th className="sticky left-0 z-10 bg-ink-3 p-4 align-top font-normal">
                <span className="block font-display text-base text-white">{k === 'touch' ? 'touchpoint' : k === 'opps' ? 'opportunities' : k}</span>
                <span className="font-mono text-[11.5px] text-white/45">{label}</span>
              </th>
              {cols.map((c, i) => {
                const v = c[k]
                const list = v == null ? [] : Array.isArray(v) ? v : [v]
                return (
                  <td key={i} className="p-1.5 align-top">
                    <div className="flex flex-col gap-1.5">
                      {list.map((x) => {
                        const t = typeof x === 'string' ? x : x.t
                        const mood = typeof x === 'string' ? 0 : x.m
                        const style =
                          k === 'actions'
                            ? { background: `${c.phase.color}33`, color: '#fff' }
                            : k === 'thoughts'
                              ? { background: mood > 0 ? '#9be2a3' : '#f58ba0', color: '#1d1b33' }
                              : k === 'opps'
                                ? { background: 'transparent', color: tint, boxShadow: `inset 0 0 0 1px ${tint}66` }
                                : { background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)' }
                        return (
                          <span key={t} className="block rounded-md px-2.5 py-2" style={style}>
                            {t}
                          </span>
                        )
                      })}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Both journey maps through the app. */
export function JourneyBoards({ study }) {
  const j = study.appJourney
  return (
    <div className="mt-14 space-y-12">
      {j.boards.map((b, i) => (
        <FadeUp key={b.title} amount={0.1}>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className="flex items-center gap-3 font-mono text-[12.5px] text-white/55">
              <span style={{ color: study.tint }}>{String(i + 1).padStart(2, '0')}</span>
              {b.title}
            </p>
            <p className="flex items-center gap-4 font-mono text-[11.5px] text-white/50">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-[#9be2a3]" /> feels good
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-[#f58ba0]" /> low point
              </span>
              <span className="md:hidden">scroll →</span>
            </p>
          </div>
          <JourneyBoard board={b} tint={study.tint} />
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/65">{b.caption}</p>
        </FadeUp>
      ))}
    </div>
  )
}

/* ============================== user flow ============================== */

const Y = '#f6c453' // the flow's screens, as on the original board
const YL = '#fbe3a4' // what sits inside a screen
const B = '#5b63d6' // first-time setup

const Box = ({ children, tone = Y, className, dashed }) => (
  <span
    className={clsx('inline-flex items-center justify-center rounded-md px-3 py-2 text-center text-[13px] font-medium leading-tight', className)}
    style={{ background: tone, color: tone === B || tone === '#111' ? '#fff' : '#1d1b33', outline: dashed ? '1.5px dashed rgba(255,255,255,0.5)' : undefined, outlineOffset: 3 }}
  >
    {children}
  </span>
)

const Arrow = ({ down, className }) =>
  down ? <ArrowDown aria-hidden className={clsx('mx-auto size-4 text-white/40', className)} /> : <ArrowRight aria-hidden className={clsx('size-4 shrink-0 text-white/40', className)} />

const Chain = ({ items, tone, end }) => (
  <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
    {items.map((x, i) => (
      <Fragment key={x}>
        {i > 0 && <Arrow />}
        <Box tone={tone}>{x}</Box>
      </Fragment>
    ))}
    {end && (
      <>
        <Arrow />
        {end}
      </>
    )}
  </div>
)

/** The user flow from opening the app to registering for a role, redrawn from the original board. */
export function UserFlow({ study }) {
  const main = <Box tone="#fff">main page</Box>
  const tabs = [
    { name: 'home', kids: ['recommendations, sorted by level', 'ngo pages with details and requirements'] },
    { name: 'saved', kids: ['permanently enrolled'] },
    { name: 'chat', kids: ['friends', 'ngos joined'] },
    { name: 'account', kids: ['dashboard'], sub: ['short paragraph with images', 'rewards', 'month goals', 'friends'] },
  ]
  return (
    <div className="mt-14 space-y-5 rounded-xl border border-white/10 bg-ink-3 p-5 md:p-8">
      <FadeUp amount={0.1}>
        <p className="font-mono text-[12.5px] text-white/55">01 · getting in</p>
        <div className="mt-4 space-y-3">
          <Chain items={['open app', 'sign up', 'enter details', 'create avatar']} end={<Box tone="#f0795a" className="rotate-0 rounded-[3px]">app training?</Box>} />
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 pl-4 md:pl-10">
            <span className="font-mono text-[12px] text-white/50">yes</span>
            <Arrow />
            <Chain items={['set up profile', 'connect with friends', 'interested areas']} tone={B} end={main} />
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 pl-4 md:pl-10">
            <span className="font-mono text-[12px] text-white/50">no</span>
            <Arrow />
            {main}
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
            <span className="font-mono text-[12px] text-white/50">returning</span>
            <Arrow />
            <Chain items={['open app', 'log in']} end={main} />
          </div>
        </div>
      </FadeUp>

      <FadeUp amount={0.1} className="border-t border-white/10 pt-6">
        <p className="font-mono text-[12.5px] text-white/55">02 · the main page</p>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {tabs.map((t) => (
            <div key={t.name} className="flex flex-col gap-2 rounded-lg border border-white/10 p-3">
              <Box>{t.name}</Box>
              {t.kids.map((k) => (
                <Fragment key={k}>
                  <Arrow down className="size-3.5" />
                  <Box tone={YL} dashed={t.name === 'home' && k.startsWith('ngo')}>
                    {k}
                  </Box>
                </Fragment>
              ))}
              {t.sub && (
                <div className="mt-1 flex flex-col gap-1.5 border-l border-white/15 pl-3">
                  {t.sub.map((s) => (
                    <Box key={s} tone={YL} className="text-[12px]">
                      {s}
                    </Box>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[11.5px] text-white/45">an ngo you save becomes a permanent enrolment under saved.</p>
      </FadeUp>

      <FadeUp amount={0.1} className="border-t border-white/10 pt-6">
        <p className="font-mono text-[12.5px] text-white/55">03 · on an ngo page</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {['short paragraph with images', 'donate', 'volunteer', 'other ways to help'].map((x) => (
            <Box key={x} tone={x === 'volunteer' ? Y : YL} className={x === 'volunteer' ? 'rounded-full px-4' : ''}>
              {x}
            </Box>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
          <Box className="rounded-full px-4">volunteer</Box>
          <Arrow />
          <span className="flex flex-wrap gap-1.5 rounded-lg border border-white/10 p-2">
            {['highlights', 'roles', 'location', 'dates', 'schedule', 'accommodation', 'fees'].map((x) => (
              <Box key={x} tone={YL} className="text-[12px]">
                {x}
              </Box>
            ))}
          </span>
          <Arrow />
          <Box tone="#111" className="rounded-full px-4">
            register
          </Box>
          <Arrow />
          <Box tone={YL}>rewards on your dashboard</Box>
        </div>
      </FadeUp>
    </div>
  )
}

