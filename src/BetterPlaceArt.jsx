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
  Mail,
  Eye,
  Plus,
  UserPlus,
  Link,
  Send,
  Paperclip,
  Navigation,
  Bike,
  Mic,
  Gift,
  Heart,
  Target,
  X,
  Stethoscope,
  Baby,
  LifeBuoy,
  Megaphone,
  Pin,
  Sprout,
  Pencil,
  Repeat,
  Award,
  Brush,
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
const MINT = '#17705a'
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
      <div className="absolute left-0 top-0 origin-top-left normal-case" style={{ width: W, height: H, transform: `scale(${s})`, opacity: s ? 1 : 0 }}>
        {children}
      </div>
    </div>
  )
}

/** Just the screen, no phone around it, for the interactive demo. */
export function BpScreen({ screen }) {
  const Screen = SCREENS[screen]
  return (
    <Scaled>
      <Screen />
    </Scaled>
  )
}

/** A phone with one of the final screens inside. */
export function BpPhone({ screen, className, label }) {
  const Screen = SCREENS[screen]
  return (
    <div
      role="img"
      aria-label={label ?? `better place — ${screen} screen`}
      className={clsx('keep-dark rounded-[13%/6.2%] bg-[#151313] p-[3.4%] shadow-[0_30px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15', className)}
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
        <span key={k} className="flex w-[64px] flex-col items-center gap-[4px] text-[10.5px] font-medium" style={{ color: k === active ? INDIGO : '#6b6887' }}>
          <I className="size-[21px]" strokeWidth={k === active ? 2.3 : 1.9} fill={k === active ? `${INDIGO}22` : 'none'} />
          {k[0].toUpperCase() + k.slice(1)}
        </span>
      ))}
      <span className="absolute bottom-[7px] left-1/2 h-[4px] w-[118px] -translate-x-1/2 rounded-full bg-[#1d1b33]" />
    </div>
  )
}

// Illustrated covers for causes, instead of photographs.
const ILLOS = {
  read: { icon: BookOpen, from: '#ffd6e3', to: '#ffb38a', ink: '#a3325a', tag: 'education' },
  green: { icon: Leaf, from: '#c9f2e1', to: '#7fd6b4', ink: '#17705a', tag: 'environment' },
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
              Good morning,
            </p>
            <p className="text-[22px] font-bold leading-tight">Riya</p>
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
            <span className="text-[12px] font-medium text-white/75">Monthly goal</span>
            <span className="flex items-center gap-[4px] rounded-full bg-white/15 px-[9px] py-[3px] text-[11px] font-semibold">
              <Trophy className="size-[12px]" style={{ color: SUN }} /> Level 3 · helper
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
          <span className="flex h-[46px] flex-1 items-center gap-[10px] rounded-[14px] bg-white px-[14px] text-[13.5px] shadow-[0_2px_8px_rgba(29,27,51,0.05)]" style={{ color: '#6b6887' }}>
            <Search className="size-[17px]" /> Causes, NGOs or places
          </span>
          <span className="grid size-[46px] place-items-center rounded-[14px] bg-white shadow-[0_2px_8px_rgba(29,27,51,0.05)]">
            <SlidersHorizontal className="size-[18px]" />
          </span>
        </div>

        <div className="mt-[12px] flex gap-[8px] overflow-hidden whitespace-nowrap text-[12.5px] font-medium">
          {['All', 'Community', 'City', 'National', 'International'].map((c, i) => (
            <span key={c} className="rounded-full px-[13px] py-[7px]" style={i ? { background: '#fff', color: MUTED } : { background: INK, color: '#fff' }}>
              {c}
            </span>
          ))}
        </div>

        <div className="mt-[18px] flex items-baseline justify-between">
          <p className="text-[16px] font-bold">Recommended for you</p>
          <p className="text-[12.5px] font-semibold" style={{ color: INDIGO }}>
            See all
          </p>
        </div>
        <div className="mt-[10px] flex gap-[12px]">
          {[
            ['green', 'Yamuna clean-up', 'Sat, 21 Dec · 4 km'],
            ['food', 'Community kitchen', 'Sun, 22 Dec · 1 km'],
            ['paws', 'Shelter walk', 'Daily · 6 km'],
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
            <p className="text-[11px] font-semibold tracking-[0.02em]" style={{ color: '#a3325a' }}>
              Education · community
            </p>
            <p className="mt-[3px] text-[16px] font-bold">Weekend reading circle</p>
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
  ['Highlights', 'Read with children, 8–12 yrs'],
  ['Roles', 'Reading buddy, storyteller'],
  ['Location', 'Lajpat Nagar, Delhi'],
  ['Dates', 'Sat 14 – Sun 15 Dec'],
  ['Schedule', '10 am – 1 pm'],
  ['Accommodation', 'Not needed'],
  ['Fees', 'Free'],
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
          A message from the team · 1:12
        </span>
      </div>
      <div className="-mt-[14px] relative rounded-t-[22px] bg-white px-[20px] pt-[18px]">
        <span className="rounded-full px-[10px] py-[4px] text-[11px] font-semibold" style={{ background: '#ffe3ec', color: '#a3325a' }}>
          Education · community
        </span>
        <p className="mt-[10px] text-[22px] font-bold leading-tight">Weekend reading circle</p>
        <div className="mt-[6px] flex items-center gap-[6px] text-[12.5px]" style={{ color: MUTED }}>
          Pustak Ghar <BadgeCheck className="size-[15px]" style={{ color: INDIGO }} />
          <span className="mx-[2px]">·</span>
          <Star className="size-[13px]" fill={SUN} color={SUN} /> 4.8 <span>(126 reviews)</span>
        </div>
        <div className="mt-[14px] grid grid-cols-3 rounded-[14px] py-[10px] text-center" style={{ background: BG }}>
          {[
            ['24/30', 'Spots filled'],
            ['3', 'Friends going'],
            ['2 km', 'From you'],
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
          Donate
        </Btn>
        <Btn className="flex-1">Volunteer</Btn>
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
        <p className="mt-[16px] text-[20px] font-bold">Confirm your spot</p>
        <p className="mt-[4px] text-[13px]" style={{ color: MUTED }}>
          Weekend reading circle · Pustak Ghar
        </p>
        <ul className="mt-[14px] space-y-[10px] rounded-[16px] p-[14px] text-[13px]" style={{ background: BG }}>
          {[
            [Users, 'Role', 'Reading buddy'],
            [CalendarDays, 'Date', 'Sat, 14 Dec'],
            [Clock, 'Time', '10 am – 1 pm'],
            [MapPin, 'Place', 'Lajpat Nagar, Delhi'],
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
          <Bell className="size-[14px]" style={{ color: INDIGO }} /> We’ll remind you a day before
        </p>
        <div className="mt-[16px] flex gap-[10px]">
          <Btn ghost className="flex-1">
            Cancel
          </Btn>
          <Btn className="flex-1">Confirm</Btn>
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
        <p className="mt-[14px] text-[24px] font-bold">You’re in!</p>
        <p className="mt-[4px] text-[13px]" style={{ color: MUTED }}>
          Weekend reading circle · reading buddy
        </p>
        <p className="mx-auto mt-[10px] flex w-fit items-center gap-[6px] rounded-full px-[12px] py-[5px] text-[12px] font-semibold" style={{ background: '#fff4da', color: '#875300' }}>
          <Flame className="size-[13px]" /> +30 points when you check in
        </p>
      </div>
      <div className="mx-[20px] mt-[16px] rounded-[18px] border border-[#efedf6] p-[14px]">
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-bold">December</p>
          <span className="flex gap-[14px]" style={{ color: MUTED }}>
            <ChevronLeft className="size-[17px]" />
            <ChevronRight className="size-[17px]" />
          </span>
        </div>
        <div className="mt-[10px] grid grid-cols-7 gap-y-[6px] text-center text-[12px]">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i} className="text-[10.5px] font-semibold" style={{ color: '#6b6887' }}>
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
                color: d === 14 || d === 15 ? '#fff' : d === 13 ? '#a3325a' : undefined,
              }}
            >
              {d}
            </span>
          ))}
        </div>
        <p className="mt-[10px] flex items-center gap-[6px] border-t border-[#efedf6] pt-[10px] text-[12px]" style={{ color: MUTED }}>
          <span className="size-[8px] rounded-full" style={{ background: '#f07a9a' }} /> Reminder set for Fri, 13 Dec
        </p>
      </div>
      <div className="absolute inset-x-[20px] bottom-[28px] space-y-[10px]">
        <Btn>Back to home</Btn>
        <Btn ghost>Cancel the event</Btn>
      </div>
    </div>
  )
}

function RewardsScreen() {
  const badges = [
    [Footprints, 'First step', '#ffb38a'],
    [BookOpen, 'Bookworm', PINK],
    [Flame, 'Weekend hero', SUN],
    [Lock, 'Team player', '#d8d6e6'],
  ]
  return (
    <div className="relative h-full font-[Satoshi,sans-serif]" style={{ background: BG, color: INK }}>
      <StatusBar />
      <div className="px-[20px]">
        <div className="mt-[6px] flex items-center justify-between">
          <p className="text-[22px] font-bold">Your impact</p>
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
              Level 3 · helper
            </p>
            <p className="mt-[2px] text-[24px] font-bold leading-none">
              640 <span className="text-[13px] font-medium" style={{ color: MUTED }}>/ 1000 pts</span>
            </p>
            <p className="mt-[6px] text-[12px]" style={{ color: MUTED }}>
              12 hours · 5 NGOs · 3 causes
            </p>
          </div>
        </div>

        <div className="mt-[12px] rounded-[20px] bg-white p-[16px]">
          <div className="flex items-baseline justify-between">
            <p className="text-[14px] font-bold">December goal</p>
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

        <p className="mt-[16px] text-[15px] font-bold">Badges</p>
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
            <p className="font-bold">Pustak Ghar sent you a thank-you</p>
            <p className="text-white/70">Watch · 0:42</p>
          </div>
        </div>

        <p className="mt-[14px] text-[15px] font-bold">Friends this month</p>
        <ul className="mt-[6px]">
          {[
            ['Aman', 9, '#7fd6b4'],
            ['You', 6, '#ffb38a'],
            ['Kavya', 4, '#a9b1ff'],
          ].map(([n, h, c], i) => (
            <li key={n} className="flex items-center gap-[10px] py-[5px] text-[13px]">
              <span className="w-[12px] text-[12px] font-bold" style={{ color: MUTED }}>
                {i + 1}
              </span>
              <span className="grid size-[28px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: c }}>
                {n[0].toUpperCase()}
              </span>
              <span className={clsx('flex-1', n === 'You' && 'font-bold')}>{n}</span>
              <span className="font-semibold">{h} hrs</span>
            </li>
          ))}
        </ul>
      </div>
      <TabBar active="account" />
    </div>
  )
}


/* ============================== the rest of the flow ============================== */

const Page = ({ children, bg = BG, tab }) => (
  <div className="relative h-full overflow-hidden font-[Satoshi,sans-serif]" style={{ background: bg, color: INK }}>
    {children}
    {tab && <TabBar active={tab} />}
  </div>
)

const Steps = ({ n, of = 4 }) => (
  <div className="flex items-center gap-[10px] px-[20px] pt-[6px]">
    <ChevronLeft className="size-[20px]" />
    <div className="flex flex-1 gap-[5px]">
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className="h-[5px] flex-1 rounded-full" style={{ background: i < n ? INDIGO : '#e1dfee' }} />
      ))}
    </div>
    <span className="text-[12px] font-semibold" style={{ color: MUTED }}>
      {n}/{of}
    </span>
  </div>
)

const Field = ({ label, value, icon: I, masked, focus }) => (
  <div className="mt-[12px]">
    <p className="text-[12px] font-semibold" style={{ color: MUTED }}>
      {label}
    </p>
    <div
      className="mt-[6px] flex h-[48px] items-center gap-[10px] rounded-[14px] bg-white px-[14px] text-[14px]"
      style={{ boxShadow: focus ? `inset 0 0 0 2px ${INDIGO}` : 'inset 0 0 0 1px #e4e2ee' }}
    >
      {I && <I className="size-[17px]" style={{ color: '#6b6887' }} />}
      <span className="flex-1" style={{ letterSpacing: masked ? '3px' : undefined }}>
        {value}
      </span>
      {masked && <Eye className="size-[17px]" style={{ color: '#6b6887' }} />}
    </div>
  </div>
)

const Chip = ({ children, on, icon: I }) => (
  <span
    className="inline-flex items-center gap-[6px] rounded-full px-[13px] py-[8px] text-[12.5px] font-semibold"
    style={on ? { background: INDIGO, color: '#fff' } : { background: '#fff', color: INK, boxShadow: 'inset 0 0 0 1px #e4e2ee' }}
  >
    {I && <I className="size-[14px]" />}
    {children}
  </span>
)

const Title = ({ children, sub }) => (
  <div className="px-[20px] pt-[22px]">
    <p className="text-[24px] font-bold leading-tight">{children}</p>
    {sub && (
      <p className="mt-[6px] text-[13.5px] leading-snug" style={{ color: MUTED }}>
        {sub}
      </p>
    )}
  </div>
)

const Bottom = ({ children }) => <div className="absolute inset-x-[20px] bottom-[28px] space-y-[10px]">{children}</div>

function Avatar({ size = 120, skin = '#f2c6a0', hair = INK, ring }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size}>
      <circle cx="60" cy="60" r="58" fill={ring ?? '#e6e4fb'} />
      <path d="M22,120 C24,94 40,84 60,84 C80,84 96,94 98,120 Z" fill={INDIGO} />
      <circle cx="60" cy="54" r="24" fill={skin} />
      <path d="M35,52 C34,34 46,24 60,24 C76,24 87,34 85,52 C80,42 72,38 60,39 C50,40 41,44 35,52 Z" fill={hair} />
      <circle cx="51" cy="56" r="2.6" fill={INK} />
      <circle cx="69" cy="56" r="2.6" fill={INK} />
      <path d="M51,65 Q60,72 69,65" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

function WelcomeScreen() {
  return (
    <Page bg={INDIGO}>
      <div className="text-white">
        <StatusBar dark />
      </div>
      <span className="absolute -right-[60px] top-[80px] size-[220px] rounded-full bg-white/10" />
      <span className="absolute -left-[50px] top-[300px] size-[150px] rounded-full bg-white/[0.07]" />
      <div className="relative mx-auto mt-[60px] grid w-[250px] grid-cols-2 gap-[12px]">
        {['read', 'green', 'food', 'paws'].map((k, i) => (
          <Illo key={k} kind={k} className={clsx('h-[110px] rounded-[24px]', i % 2 && 'translate-y-[22px]')} icon={30} />
        ))}
      </div>
      <div className="absolute inset-x-[24px] bottom-[30px] text-white">
        <span className="grid size-[46px] place-items-center rounded-[14px] bg-white">
          <HeartHandshake className="size-[24px]" style={{ color: INDIGO }} />
        </span>
        <p className="mt-[16px] text-[32px] font-bold leading-[1.05]">Better Place</p>
        <p className="mt-[8px] text-[15px] leading-snug text-white/80">Find causes near you, volunteer with friends, and level up as you go.</p>
        <span className="mt-[22px] grid h-[50px] place-items-center rounded-[14px] bg-white text-[15px] font-semibold" style={{ color: INDIGO }}>
          Get started
        </span>
        <p className="mt-[14px] text-center text-[13.5px] text-white/80">
          I already have an account · <span className="font-semibold text-white">Log in</span>
        </p>
      </div>
    </Page>
  )
}

function SignupScreen() {
  return (
    <Page bg="#fff">
      <StatusBar />
      <Steps n={1} />
      <Title sub="One account for every NGO — no more forms on each website.">Create your account</Title>
      <div className="px-[20px]">
        <span className="mt-[20px] flex h-[48px] items-center justify-center gap-[10px] rounded-[14px] text-[14px] font-semibold" style={{ boxShadow: 'inset 0 0 0 1px #e4e2ee' }}>
          <span className="grid size-[20px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: '#ea4335' }}>
            G
          </span>
          Continue with Google
        </span>
        <p className="my-[14px] flex items-center gap-[10px] text-[12px]" style={{ color: '#6b6887' }}>
          <span className="h-px flex-1 bg-[#e4e2ee]" /> Or with email <span className="h-px flex-1 bg-[#e4e2ee]" />
        </p>
        <Field label="Full name" value="Riya Sharma" />
        <Field label="Email" value="riya@example.com" icon={Mail} focus />
        <Field label="Password" value="••••••••" icon={Lock} masked />
        <p className="mt-[12px] flex items-center gap-[6px] text-[12px]" style={{ color: MINT }}>
          <Check className="size-[14px]" strokeWidth={3} /> Strong password
        </p>
      </div>
      <Bottom>
        <Btn>Create account</Btn>
        <p className="text-center text-[11.5px]" style={{ color: MUTED }}>
          By continuing you agree to the terms and privacy policy
        </p>
      </Bottom>
    </Page>
  )
}

function LoginScreen() {
  return (
    <Page bg="#fff">
      <StatusBar />
      <div className="px-[20px] pt-[30px]">
        <Avatar size={76} />
        <p className="mt-[16px] text-[26px] font-bold leading-tight">Welcome back, Riya</p>
        <p className="mt-[6px] text-[13.5px]" style={{ color: MUTED }}>
          You’re 4 hours from your next badge.
        </p>
        <span className="mt-[22px] flex h-[48px] items-center justify-center gap-[10px] rounded-[14px] text-[14px] font-semibold" style={{ boxShadow: 'inset 0 0 0 1px #e4e2ee' }}>
          <span className="grid size-[20px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: '#ea4335' }}>
            G
          </span>
          Continue with Google
        </span>
        <Field label="Email" value="riya@example.com" icon={Mail} />
        <Field label="Password" value="••••••••" icon={Lock} masked focus />
        <p className="mt-[12px] text-right text-[12.5px] font-semibold" style={{ color: INDIGO }}>
          Forgot password?
        </p>
      </div>
      <Bottom>
        <Btn>Log in</Btn>
        <p className="text-center text-[13px]" style={{ color: MUTED }}>
          New here? <span className="font-semibold" style={{ color: INDIGO }}>Create an account</span>
        </p>
      </Bottom>
    </Page>
  )
}

function DetailsScreen() {
  return (
    <Page bg="#fff">
      <StatusBar />
      <Steps n={2} />
      <Title sub="Only what NGOs need — filled in once, shared when you sign up.">A little about you</Title>
      <div className="px-[20px]">
        <Field label="City" value="New Delhi" icon={MapPin} />
        <p className="mt-[16px] text-[12px] font-semibold" style={{ color: MUTED }}>
          How much time can you give?
        </p>
        <div className="mt-[8px] flex flex-wrap gap-[8px]">
          <Chip>A few hours a month</Chip>
          <Chip on>Weekends</Chip>
          <Chip>Every week</Chip>
        </div>
        <p className="mt-[16px] text-[12px] font-semibold" style={{ color: MUTED }}>
          How would you like to help?
        </p>
        <div className="mt-[8px] flex flex-wrap gap-[8px]">
          <Chip on>On-site</Chip>
          <Chip on>Online</Chip>
          <Chip>One-time</Chip>
          <Chip>Long-term</Chip>
        </div>
        <p className="mt-[16px] text-[12px] font-semibold" style={{ color: MUTED }}>
          Languages
        </p>
        <div className="mt-[8px] flex flex-wrap gap-[8px]">
          <Chip on>Hindi</Chip>
          <Chip on>English</Chip>
          <Chip icon={Plus}>Add</Chip>
        </div>
      </div>
      <Bottom>
        <Btn>Continue</Btn>
      </Bottom>
    </Page>
  )
}

function AvatarScreen() {
  const skins = ['#f7d7b8', '#f2c6a0', '#dca67c', '#b97d55', '#8a5a3b']
  return (
    <Page bg="#fff">
      <StatusBar />
      <Steps n={3} />
      <Title sub="It grows with you — new looks unlock as you level up.">Make your avatar</Title>
      <div className="relative mx-auto mt-[18px] w-fit">
        <Avatar size={150} />
        <span className="absolute -bottom-[6px] left-1/2 flex -translate-x-1/2 items-center gap-[4px] whitespace-nowrap rounded-full bg-white px-[10px] py-[4px] text-[11px] font-bold shadow-[0_4px_12px_rgba(29,27,51,0.12)]" style={{ color: INDIGO }}>
          <Award className="size-[12px]" /> Level 1 · newcomer
        </span>
      </div>
      <div className="mt-[24px] px-[20px]">
        <p className="text-[12px] font-semibold" style={{ color: MUTED }}>
          Skin tone
        </p>
        <div className="mt-[8px] flex gap-[10px]">
          {skins.map((c, i) => (
            <span key={c} className="size-[36px] rounded-full" style={{ background: c, boxShadow: i === 1 ? `0 0 0 3px #fff, 0 0 0 5px ${INDIGO}` : undefined }} />
          ))}
        </div>
        <p className="mt-[16px] text-[12px] font-semibold" style={{ color: MUTED }}>
          Hair
        </p>
        <div className="mt-[8px] grid grid-cols-4 gap-[10px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="grid h-[58px] place-items-center rounded-[14px]" style={{ background: i === 0 ? '#eeedfb' : BG, boxShadow: i === 0 ? `inset 0 0 0 2px ${INDIGO}` : undefined }}>
              <svg viewBox="0 0 40 30" width="34">
                <path d={['M4,26 C3,10 12,4 20,4 C30,4 37,10 36,26 C32,16 26,13 20,14 C14,14 8,18 4,26 Z', 'M4,28 C2,8 12,2 20,2 C30,2 38,8 36,28 L30,28 C30,18 26,14 20,14 C14,14 10,18 10,28 Z', 'M6,22 C6,10 12,6 20,6 C28,6 34,10 34,22 C30,14 10,14 6,22 Z', 'M5,26 C4,14 10,8 20,8 C30,8 36,14 35,26 C33,18 28,12 20,12 C14,12 8,18 5,26 Z M14,8 C16,2 24,2 26,8 Z'][i]} fill={INK} />
              </svg>
            </span>
          ))}
        </div>
        <p className="mt-[16px] flex items-center gap-[6px] text-[12px]" style={{ color: '#6b6887' }}>
          <Lock className="size-[13px]" /> Hats and badges unlock at level 2
        </p>
      </div>
      <Bottom>
        <Btn>Continue</Btn>
      </Bottom>
    </Page>
  )
}

function TourScreen() {
  return (
    <Page bg="#fff">
      <StatusBar />
      <Steps n={4} />
      <div className="flex justify-end px-[20px] pt-[10px]">
        <span className="text-[13px] font-semibold" style={{ color: MUTED }}>
          Skip tour
        </span>
      </div>
      <div className="mx-[20px] mt-[10px] overflow-hidden rounded-[26px]">
        <Illo kind="green" className="h-[300px]" icon={80} />
      </div>
      <div className="px-[24px] pt-[22px] text-center">
        <p className="text-[12px] font-semibold" style={{ color: INDIGO }}>
          Quick tour · 1 of 3
        </p>
        <p className="mt-[8px] text-[24px] font-bold leading-tight">Causes near you, sorted by level</p>
        <p className="mt-[8px] text-[13.5px] leading-snug" style={{ color: MUTED }}>
          Community, city, national or international — filter by what you can give.
        </p>
        <div className="mt-[16px] flex justify-center gap-[6px]">
          <span className="h-[6px] w-[22px] rounded-full" style={{ background: INDIGO }} />
          <span className="size-[6px] rounded-full bg-[#dcdaea]" />
          <span className="size-[6px] rounded-full bg-[#dcdaea]" />
        </div>
      </div>
      <Bottom>
        <Btn>Next</Btn>
      </Bottom>
    </Page>
  )
}

function InterestsScreen() {
  const causes = [
    [BookOpen, 'Education', true],
    [Sprout, 'Environment', true],
    [Soup, 'Hunger', false],
    [PawPrint, 'Animals', true],
    [HeartHandshake, 'Elder care', false],
    [Stethoscope, 'Health', false],
    [Baby, 'Children', true],
    [LifeBuoy, 'Disaster relief', false],
    [Brush, 'Art & culture', false],
  ]
  return (
    <Page bg="#fff">
      <StatusBar />
      <Title sub="Pick three or more — your recommendations start here.">What do you care about?</Title>
      <div className="mt-[18px] grid grid-cols-3 gap-[10px] px-[20px]">
        {causes.map(([I, t, on]) => (
          <span
            key={t}
            className="relative flex h-[92px] flex-col items-center justify-center gap-[8px] rounded-[18px] text-center text-[12px] font-semibold leading-tight"
            style={on ? { background: '#eeedfb', boxShadow: `inset 0 0 0 2px ${INDIGO}`, color: INDIGO } : { background: BG }}
          >
            {on && (
              <span className="absolute right-[7px] top-[7px] grid size-[17px] place-items-center rounded-full" style={{ background: INDIGO }}>
                <Check className="size-[11px] text-white" strokeWidth={3} />
              </span>
            )}
            <I className="size-[24px]" strokeWidth={1.8} />
            {t}
          </span>
        ))}
      </div>
      <Bottom>
        <Btn>Continue · 4 picked</Btn>
      </Bottom>
    </Page>
  )
}

function FriendsScreen() {
  const people = [
    ['Aman', 'Volunteers with 3 NGOs', '#7fd6b4', true],
    ['Kavya', 'Level 4 · mentor', '#a9b1ff', true],
    ['Sameer', 'New to Better Place', '#ffb38a', false],
    ['Neha', 'In your contacts', '#f29bb9', false],
  ]
  return (
    <Page bg="#fff">
      <StatusBar />
      <Title sub="See where your friends are going, and go together.">Volunteer with friends</Title>
      <div className="px-[20px]">
        <span className="mt-[16px] flex h-[46px] items-center gap-[10px] rounded-[14px] px-[14px] text-[13.5px]" style={{ background: BG, color: '#6b6887' }}>
          <Search className="size-[17px]" /> Search by name or number
        </span>
        <ul className="mt-[8px]">
          {people.map(([n, sub, c, added]) => (
            <li key={n} className="flex items-center gap-[12px] border-b border-[#efedf6] py-[12px]">
              <span className="grid size-[42px] place-items-center rounded-full text-[15px] font-bold text-white" style={{ background: c }}>
                {n[0].toUpperCase()}
              </span>
              <div className="flex-1">
                <p className="text-[14px] font-bold">{n}</p>
                <p className="text-[12px]" style={{ color: MUTED }}>
                  {sub}
                </p>
              </div>
              <span
                className="flex items-center gap-[5px] rounded-full px-[12px] py-[7px] text-[12px] font-semibold"
                style={added ? { background: '#e6f7f1', color: '#17705a' } : { background: INDIGO, color: '#fff' }}
              >
                {added ? <Check className="size-[13px]" strokeWidth={3} /> : <UserPlus className="size-[13px]" />}
                {added ? 'Added' : 'Add'}
              </span>
            </li>
          ))}
        </ul>
        <span className="mt-[14px] flex items-center gap-[10px] rounded-[14px] p-[14px] text-[13px] font-semibold" style={{ background: '#eeedfb', color: INDIGO }}>
          <Link className="size-[17px]" /> Invite with a link · you both get 20 points
        </span>
      </div>
      <Bottom>
        <Btn>Done</Btn>
        <p className="text-center text-[13px] font-semibold" style={{ color: MUTED }}>
          Skip for now
        </p>
      </Bottom>
    </Page>
  )
}

function SavedScreen() {
  return (
    <Page tab="saved">
      <StatusBar />
      <div className="px-[20px]">
        <p className="mt-[6px] text-[22px] font-bold">Saved</p>
        <div className="mt-[12px] flex rounded-[14px] bg-white p-[4px] text-[13px] font-semibold">
          <span className="flex-1 rounded-[11px] py-[8px] text-center text-white" style={{ background: INDIGO }}>
            Enrolled · 2
          </span>
          <span className="flex-1 py-[8px] text-center" style={{ color: MUTED }}>
            Saved for later · 3
          </span>
        </div>
        {[
          ['read', 'Weekend reading circle', 'Pustak Ghar', 'Sat, 14 Dec', 'In 3 days', 'reading buddy'],
          ['green', 'Yamuna clean-up', 'Green Yamuna', 'Every 3rd Sunday', 'Long-term', 'team lead'],
        ].map(([k, t, o, d, when, role]) => (
          <div key={t} className="mt-[12px] overflow-hidden rounded-[18px] bg-white">
            <div className="flex gap-[12px] p-[12px]">
              <Illo kind={k} className="size-[70px] shrink-0 rounded-[14px]" icon={26} />
              <div className="flex-1">
                <p className="text-[14.5px] font-bold leading-tight">{t}</p>
                <p className="mt-[2px] text-[12px]" style={{ color: MUTED }}>
                  {o} · {role}
                </p>
                <p className="mt-[8px] flex items-center gap-[5px] text-[12px] font-semibold">
                  <CalendarDays className="size-[13px]" style={{ color: INDIGO }} /> {d}
                </p>
              </div>
              <span className="h-fit rounded-full px-[9px] py-[3px] text-[10.5px] font-bold" style={{ background: when === 'In 3 days' ? '#ffe3ec' : '#e6f7f1', color: when === 'In 3 days' ? '#a3325a' : '#17705a' }}>
                {when}
              </span>
            </div>
            <div className="flex border-t border-[#efedf6] text-[12.5px] font-semibold">
              <span className="flex flex-1 items-center justify-center gap-[6px] py-[10px]" style={{ color: INDIGO }}>
                <MessageCircle className="size-[14px]" /> Group chat
              </span>
              <span className="flex flex-1 items-center justify-center gap-[6px] border-l border-[#efedf6] py-[10px]" style={{ color: INDIGO }}>
                <Navigation className="size-[14px]" /> Directions
              </span>
            </div>
          </div>
        ))}
        <p className="mt-[16px] text-[13px] font-bold">Saved for later</p>
        <div className="mt-[8px] flex gap-[10px]">
          {['food', 'paws', 'care'].map((k) => (
            <Illo key={k} kind={k} className="h-[70px] flex-1 rounded-[14px]" icon={22} />
          ))}
        </div>
      </div>
    </Page>
  )
}

function HelpScreen() {
  return (
    <Page bg="#fff">
      <StatusBar />
      <div className="flex items-center gap-[10px] px-[20px] pt-[6px]">
        <ChevronLeft className="size-[20px]" />
        <p className="text-[15px] font-bold">Other ways to help</p>
      </div>
      <p className="px-[20px] pt-[6px] text-[13px]" style={{ color: MUTED }}>
        Pustak Ghar · can’t make the dates? You can still help.
      </p>
      <div className="mx-[20px] mt-[16px] rounded-[20px] p-[16px]" style={{ background: BG }}>
        <p className="flex items-center gap-[8px] text-[14.5px] font-bold">
          <Gift className="size-[18px]" style={{ color: '#a3325a' }} /> Donate
        </p>
        <div className="mt-[12px] grid grid-cols-4 gap-[8px] text-center text-[13px] font-bold">
          {['₹100', '₹250', '₹500', 'Other'].map((a, i) => (
            <span key={a} className="rounded-[12px] py-[10px]" style={i === 1 ? { background: INDIGO, color: '#fff' } : { background: '#fff' }}>
              {a}
            </span>
          ))}
        </div>
        <p className="mt-[10px] flex items-center gap-[6px] text-[12px]" style={{ color: MUTED }}>
          <Repeat className="size-[13px]" /> Make it monthly
          <span className="ml-auto h-[20px] w-[34px] rounded-full bg-[#dcdaea] p-[2px]">
            <span className="block size-[16px] rounded-full bg-white" />
          </span>
        </p>
      </div>
      {[
        [Megaphone, 'Spread the word', 'Share this drive with your friends', '#f6b93b'],
        [Pencil, 'Share a skill', 'Design, writing, teaching or tech — from home', INDIGO],
        [BookOpen, 'Give books', 'Drop off at a collection point near you', MINT],
      ].map(([I, t, b, c]) => (
        <div key={t} className="mx-[20px] mt-[10px] flex items-center gap-[12px] rounded-[18px] border border-[#efedf6] p-[14px]">
          <span className="grid size-[42px] place-items-center rounded-[13px]" style={{ background: `${c}22` }}>
            <I className="size-[19px]" style={{ color: c }} />
          </span>
          <div className="flex-1">
            <p className="text-[14px] font-bold">{t}</p>
            <p className="text-[12px]" style={{ color: MUTED }}>
              {b}
            </p>
          </div>
          <ChevronRight className="size-[17px]" style={{ color: '#b3b0c8' }} />
        </div>
      ))}
      <Bottom>
        <Btn>Donate ₹250</Btn>
      </Bottom>
    </Page>
  )
}

function ChatListScreen() {
  const rows = [
    ['Weekend reading circle', 'Kavya: See you all on Saturday!', '2m', 3, 'read', true],
    ['Aman', 'That clean-up was so much fun', '1h', 0, '#7fd6b4'],
    ['Yamuna clean-up', 'Green Yamuna: Gloves provided 🧤', '3h', 1, 'green', true],
    ['Kavya', 'Sending you the form', 'Mon', 0, '#a9b1ff'],
    ['Pustak Ghar', 'Thank you for signing up, Riya!', 'Sun', 0, 'read', true],
  ]
  return (
    <Page tab="chat">
      <StatusBar />
      <div className="px-[20px]">
        <div className="mt-[6px] flex items-center justify-between">
          <p className="text-[22px] font-bold">Chat</p>
          <span className="grid size-[38px] place-items-center rounded-full bg-white">
            <Pencil className="size-[17px]" />
          </span>
        </div>
        <span className="mt-[12px] flex h-[44px] items-center gap-[10px] rounded-[14px] bg-white px-[14px] text-[13.5px]" style={{ color: '#6b6887' }}>
          <Search className="size-[17px]" /> Search chats
        </span>
        <div className="mt-[12px] flex gap-[8px]">
          <Chip on>All</Chip>
          <Chip>Friends</Chip>
          <Chip>NGOs joined</Chip>
        </div>
        <ul className="mt-[10px] overflow-hidden rounded-[18px] bg-white">
          {rows.map(([n, m, t, u, av, group]) => (
            <li key={n} className="flex items-center gap-[12px] border-b border-[#f1f0f7] px-[12px] py-[11px] last:border-0">
              {group ? (
                <Illo kind={av} className="size-[44px] shrink-0 rounded-[14px]" icon={18} />
              ) : (
                <span className="grid size-[44px] shrink-0 place-items-center rounded-full text-[15px] font-bold text-white" style={{ background: av }}>
                  {n[0].toUpperCase()}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold">{n}</p>
                <p className="truncate text-[12.5px]" style={{ color: u ? INK : MUTED, fontWeight: u ? 600 : 400 }}>
                  {m}
                </p>
              </div>
              <div className="flex flex-col items-end gap-[5px]">
                <span className="text-[11px]" style={{ color: '#6b6887' }}>
                  {t}
                </span>
                {u > 0 && (
                  <span className="grid size-[19px] place-items-center rounded-full text-[10.5px] font-bold text-white" style={{ background: INDIGO }}>
                    {u}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}

function EventChatScreen() {
  const Msg = ({ who, c, children, me }) => (
    <div className={clsx('flex items-end gap-[8px]', me && 'flex-row-reverse')}>
      {!me && (
        <span className="grid size-[28px] shrink-0 place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: c }}>
          {who[0].toUpperCase()}
        </span>
      )}
      <div className="max-w-[230px]">
        {!me && (
          <p className="mb-[3px] text-[11px] font-semibold" style={{ color: MUTED }}>
            {who}
          </p>
        )}
        <p className={clsx('rounded-[18px] px-[13px] py-[9px] text-[13.5px] leading-snug', me ? 'rounded-br-[6px] text-white' : 'rounded-bl-[6px] bg-white')} style={me ? { background: INDIGO } : undefined}>
          {children}
        </p>
      </div>
    </div>
  )
  return (
    <Page>
      <StatusBar />
      <div className="flex items-center gap-[10px] border-b border-[#e7e5f2] bg-white px-[16px] pb-[12px] pt-[4px]">
        <ChevronLeft className="size-[20px]" />
        <Illo kind="read" className="size-[38px] rounded-[12px]" icon={16} />
        <div className="flex-1">
          <p className="text-[14.5px] font-bold leading-tight">Weekend reading circle</p>
          <p className="flex items-center gap-[6px] text-[11.5px]" style={{ color: MUTED }}>
            <Faces n={3} size={14} /> 24 volunteers · 5 online
          </p>
        </div>
        <CalendarDays className="size-[19px]" style={{ color: INDIGO }} />
      </div>
      <div className="mx-[16px] mt-[12px] flex items-start gap-[10px] rounded-[14px] p-[11px] text-[12.5px] leading-snug" style={{ background: '#fff4da' }}>
        <Pin className="mt-[2px] size-[14px] shrink-0" style={{ color: '#875300' }} />
        <p>
          <span className="font-bold">Pustak Ghar:</span> Bring a book you loved as a kid. We start at 10 sharp — see you there!
        </p>
      </div>
      <div className="space-y-[14px] px-[16px] pt-[16px]">
        <Msg who="Kavya" c="#a9b1ff">
          First time as a storyteller — any tips? 😅
        </Msg>
        <Msg who="Aman" c="#7fd6b4">
          Do the voices. The kids love it
        </Msg>
        <Msg me>I’m bringing a stack of Panchatantra stories 📚</Msg>
        <Msg who="Kavya" c="#a9b1ff">
          Perfect, let’s pair up!
        </Msg>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-[10px] border-t border-[#e7e5f2] bg-white px-[16px] pb-[26px] pt-[10px]">
        <Paperclip className="size-[20px]" style={{ color: '#6b6887' }} />
        <span className="flex h-[42px] flex-1 items-center rounded-full px-[14px] text-[13.5px]" style={{ background: BG, color: '#6b6887' }}>
          Message the group
        </span>
        <span className="grid size-[42px] place-items-center rounded-full" style={{ background: INDIGO }}>
          <Send className="size-[17px] text-white" />
        </span>
      </div>
    </Page>
  )
}

function EventDayScreen() {
  return (
    <Page bg="#e9eef2">
      {/* the map */}
      <svg viewBox="0 0 360 760" className="absolute inset-0 size-full">
        <rect width="360" height="760" fill="#eef1ee" />
        <path d="M-10,180 C80,160 140,240 240,220 S380,260 380,260 L380,330 C300,320 240,300 160,320 S0,300 -10,300 Z" fill="#cfe9dc" />
        <circle cx="300" cy="90" r="60" fill="#cfe9dc" />
        {[70, 150, 250, 350, 430].map((y) => (
          <path key={y} d={`M-10,${y} L370,${y - 30}`} stroke="#fff" strokeWidth="14" />
        ))}
        {[60, 170, 280].map((x) => (
          <path key={x} d={`M${x},-10 L${x + 40},560`} stroke="#fff" strokeWidth="12" />
        ))}
        <path d="M95,470 C110,400 150,380 190,330 S220,220 250,160" fill="none" stroke={INDIGO} strokeWidth="6" strokeLinecap="round" strokeDasharray="1 11" />
        <circle cx="95" cy="470" r="11" fill={INDIGO} stroke="#fff" strokeWidth="4" />
      </svg>
      <div className="absolute left-[233px] top-[120px] flex flex-col items-center">
        <span className="grid size-[42px] place-items-center rounded-full border-[3px] border-white shadow-[0_6px_16px_rgba(0,0,0,0.2)]" style={{ background: '#a3325a' }}>
          <BookOpen className="size-[19px] text-white" />
        </span>
        <span className="-mt-[4px] size-[10px] rotate-45 bg-[#a3325a]" />
      </div>
      <div className="relative">
        <StatusBar />
      </div>
      <div className="absolute inset-x-[16px] top-[52px] flex items-center gap-[10px] rounded-[16px] bg-white p-[12px] shadow-[0_6px_20px_rgba(29,27,51,0.12)]">
        <span className="grid size-[40px] place-items-center rounded-[12px]" style={{ background: INDIGO }}>
          <Navigation className="size-[19px] text-white" />
        </span>
        <div className="flex-1">
          <p className="text-[15px] font-bold leading-tight">Turn left in 300 m</p>
          <p className="text-[12px]" style={{ color: MUTED }}>
            Onto Ring Road · 1.2 km to go
          </p>
        </div>
      </div>
      <span className="absolute right-[16px] top-[124px] flex items-center gap-[6px] rounded-full bg-[#1d1b33] px-[12px] py-[7px] text-[11.5px] font-semibold text-white">
        <Bike className="size-[14px]" /> Two-wheeler · <Mic className="size-[13px]" /> Voice on
      </span>
      <div className="absolute inset-x-0 bottom-0 rounded-t-[26px] bg-white px-[20px] pb-[28px] pt-[10px] shadow-[0_-10px_30px_rgba(29,27,51,0.1)]">
        <span className="mx-auto block h-[5px] w-[40px] rounded-full bg-[#dcdaea]" />
        <div className="mt-[14px] flex items-center justify-between">
          <div>
            <p className="text-[12px] font-semibold" style={{ color: '#a3325a' }}>
              Today · 10 am
            </p>
            <p className="text-[18px] font-bold">Weekend reading circle</p>
            <p className="text-[12.5px]" style={{ color: MUTED }}>
              Arriving 9:46 · 6 min by scooter
            </p>
          </div>
          <Faces n={3} size={26} />
        </div>
        <p className="mt-[10px] flex items-center gap-[6px] text-[12px]" style={{ color: MUTED }}>
          <Users className="size-[14px]" style={{ color: INDIGO }} /> Aman and 2 friends are already there
        </p>
        <div className="mt-[14px] flex gap-[10px]">
          <Btn ghost className="w-[110px]">
            Message
          </Btn>
          <Btn className="flex-1">Check in</Btn>
        </div>
      </div>
    </Page>
  )
}

function ThanksScreen() {
  return (
    <Page bg="#1d1b33">
      <div className="text-white">
        <StatusBar dark />
      </div>
      <div className="relative mx-[16px] mt-[10px] h-[380px] overflow-hidden rounded-[26px]">
        <Illo kind="read" className="absolute inset-0" icon={90} />
        <span className="absolute left-1/2 top-1/2 grid size-[64px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90">
          <Play className="ml-[4px] size-[24px]" fill={INK} color={INK} />
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-[16px] text-white">
          <p className="text-[11.5px] font-semibold text-white/80">A thank-you from Pustak Ghar · 0:42</p>
          <div className="mt-[8px] h-[4px] rounded-full bg-white/30">
            <div className="h-full w-[18%] rounded-full bg-white" />
          </div>
        </div>
        <X className="absolute right-[14px] top-[14px] size-[22px] text-[#1d1b33]" />
      </div>
      <div className="px-[20px] pt-[20px] text-white">
        <p className="text-[24px] font-bold leading-tight">18 kids read with you today 💛</p>
        <p className="mt-[6px] text-[13.5px] text-white/70">Thank you for giving your Saturday, Riya.</p>
        <div className="mt-[16px] flex gap-[10px]">
          <div className="flex-1 rounded-[16px] bg-white/10 p-[12px]">
            <p className="text-[20px] font-bold" style={{ color: SUN }}>
              +30
            </p>
            <p className="text-[11.5px] text-white/70">Points earned</p>
          </div>
          <div className="flex flex-1 items-center gap-[10px] rounded-[16px] bg-white/10 p-[12px]">
            <span className="grid size-[36px] place-items-center rounded-[11px]" style={{ background: `${PINK}40` }}>
              <BookOpen className="size-[18px]" style={{ color: PINK }} />
            </span>
            <p className="text-[11.5px] leading-tight text-white/80">
              <span className="block text-[13px] font-bold text-white">Bookworm</span>Badge unlocked
            </p>
          </div>
        </div>
      </div>
      <Bottom>
        <span className="flex h-[48px] items-center justify-center gap-[8px] rounded-[14px] bg-white text-[15px] font-semibold" style={{ color: INDIGO }}>
          <Share2 className="size-[17px]" /> Share your day
        </span>
      </Bottom>
    </Page>
  )
}

function MissionScreen() {
  return (
    <Page bg="#fff">
      <StatusBar />
      <div className="flex justify-end px-[20px]">
        <X className="size-[22px]" style={{ color: MUTED }} />
      </div>
      <div className="px-[24px] text-center">
        <p className="mt-[6px] text-[12px] font-semibold" style={{ color: INDIGO }}>
          December mission
        </p>
        <div className="relative mx-auto mt-[14px] size-[180px]">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#eceaf6" strokeWidth="10" />
            <circle cx="50" cy="50" r="42" fill="none" stroke={SUN} strokeWidth="10" strokeLinecap="round" pathLength="100" strokeDasharray="80 100" />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div>
              <p className="text-[40px] font-bold leading-none">8</p>
              <p className="text-[12px]" style={{ color: MUTED }}>
                of 10 hours
              </p>
            </div>
          </div>
        </div>
        <p className="mt-[18px] text-[26px] font-bold leading-tight">So close — and it still counts</p>
        <p className="mx-auto mt-[8px] max-w-[280px] text-[14px] leading-snug" style={{ color: MUTED }}>
          You gave 8 hours this month. That’s 8 hours of reading, cleaning and cooking that happened because of you.
        </p>
        <div className="mt-[18px] flex justify-center gap-[8px]">
          <Chip icon={Heart}>3 NGOs</Chip>
          <Chip icon={Users}>2 friends joined</Chip>
        </div>
      </div>
      <Bottom>
        <Btn>Set January’s goal</Btn>
        <Btn ghost>Carry 2 hours over</Btn>
      </Bottom>
    </Page>
  )
}

const SCREENS = {
  home: HomeScreen,
  ngo: () => <NgoPage />,
  confirm: ConfirmScreen,
  done: DoneScreen,
  rewards: RewardsScreen,
  welcome: WelcomeScreen,
  signup: SignupScreen,
  login: LoginScreen,
  details: DetailsScreen,
  avatar: AvatarScreen,
  tour: TourScreen,
  interests: InterestsScreen,
  friends: FriendsScreen,
  saved: SavedScreen,
  help: HelpScreen,
  chats: ChatListScreen,
  eventChat: EventChatScreen,
  eventDay: EventDayScreen,
  thanks: ThanksScreen,
  mission: MissionScreen,
}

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
            style={view === v ? { background: 'var(--tint)' } : undefined}
          >
            {v}
          </button>
        ))}
      </div>
      <ul className={clsx('mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6', view === 'final' ? 'md:grid-cols-3 xl:grid-cols-5' : 'xl:grid-cols-4')}>
        {f.items.filter((it) => view === 'final' || !it.finalOnly).map((it, i) => (
          <li key={it.screen}>
            <FadeUp delay={(i % 5) * 0.06}>
              <div className="relative mx-auto max-w-[240px]">
                {view === 'final' ? (
                  <BpPhone screen={it.screen} label={`better place — ${it.title}`} />
                ) : it.wire ? (
                  <img src={`${import.meta.env.BASE_URL}img/${it.wire}`} alt={`${it.title} — low-fi wireframe`} className="w-full" style={{ borderRadius: '14% / 6.6%' }} />
                ) : (
                  // no wireframe was drawn for this screen: an empty, dashed phone says so instead of showing the final
                  <div
                    className="flex w-full flex-col items-center justify-center gap-3 border-2 border-dashed border-[rgba(20,20,20,0.28)] bg-[rgba(20,20,20,0.03)] px-6 text-center opacity-70"
                    style={{ aspectRatio: '262 / 558', borderRadius: '14% / 6.6%' }}>
                    <span className="font-mono text-[12px] uppercase tracking-[0.2em]">no wireframe</span>
                    <span className="text-sm leading-relaxed opacity-80">this screen was added in the final design. switch to “final” to see it.</span>
                  </div>
                )}
              </div>
              <div className="mt-6">
                <p className="font-mono text-[12.5px]" style={{ color: 'var(--tint)' }}>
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


/** Every other screen in the user flow, grouped by where it sits in the journey. */
export function FlowScreens({ study }) {
  const m = study.moreScreens
  return (
    <div className="mt-14 space-y-16">
      {m.groups.map((g, gi) => (
        <div key={g.title}>
          <FadeUp>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-white/10 pt-6">
              <p className="flex items-center gap-3 font-display text-2xl">
                <span className="font-mono text-[12.5px]" style={{ color: 'var(--tint)' }}>
                  {String(gi + 1).padStart(2, '0')}
                </span>
                {g.title}
              </p>
              <p className="max-w-md text-sm text-white/55">{g.sub}</p>
            </div>
          </FadeUp>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {g.items.map((it, i) => (
              <li key={it.screen}>
                <FadeUp delay={(i % 4) * 0.06}>
                  <BpPhone screen={it.screen} label={`better place — ${it.title}`} className="mx-auto max-w-[220px]" />
                  <h3 className="mt-5 font-display text-lg">{it.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/65">{it.body}</p>
                  {it.from && (
                    <p className="mt-2 font-mono text-[11.5px]" style={{ color: 'var(--tint)' }}>
                      ↳ {it.from}
                    </p>
                  )}
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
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
        <span aria-hidden className="absolute left-0 top-1/4 hidden h-1/2 w-px md:block" style={{ background: `color-mix(in srgb, ${tint} 50%, transparent)` }} />
        <span aria-hidden className="absolute right-0 top-1/4 hidden h-1/2 w-px md:block" style={{ background: `color-mix(in srgb, ${tint} 50%, transparent)` }} />
        <span aria-hidden className="absolute inset-x-0 top-1/2 hidden h-px md:block" style={{ background: `color-mix(in srgb, ${tint} 50%, transparent)` }} />
        <span aria-hidden className="absolute left-0 top-1/4 hidden h-px w-3 md:block" style={{ background: `color-mix(in srgb, ${tint} 50%, transparent)` }} />
        <span aria-hidden className="absolute bottom-1/4 left-0 hidden h-px w-3 md:block" style={{ background: `color-mix(in srgb, ${tint} 50%, transparent)` }} />
        <span aria-hidden className="absolute right-0 top-1/4 hidden h-px w-3 md:block" style={{ background: `color-mix(in srgb, ${tint} 50%, transparent)` }} />
        <span aria-hidden className="absolute bottom-1/4 right-0 hidden h-px w-3 md:block" style={{ background: `color-mix(in srgb, ${tint} 50%, transparent)` }} />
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
    ['ngo research', <NgoMap key="m" map={b.ngoMap} tint="var(--tint)" />],
    ['the questions', <QuestionTree key="q" groups={b.questions} tint="var(--tint)" />],
    ['what we heard', <Stickies key="s" boards={b.stickies} />],
  ]
  return (
    <div className="mt-14 space-y-14">
      {blocks.map(([t, el], i) => (
        <FadeUp key={t} amount={0.1}>
          <p className="mb-5 flex items-center gap-3 font-mono text-[12.5px] text-white/55">
            <span style={{ color: 'var(--tint)' }}>{String(i + 1).padStart(2, '0')}</span>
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
                            ? { background: `${c.phase.color}33`, color: 'var(--color-white)' }
                            : k === 'thoughts'
                              ? { background: mood > 0 ? '#9be2a3' : '#f58ba0', color: '#1d1b33' }
                              : k === 'opps'
                                ? { background: 'transparent', color: tint, boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${tint} 40%, transparent)` }
                                : { background: 'color-mix(in srgb, var(--color-white) 6%, transparent)', color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }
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
              <span style={{ color: 'var(--tint)' }}>{String(i + 1).padStart(2, '0')}</span>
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
          <JourneyBoard board={b} tint="var(--tint)" />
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

