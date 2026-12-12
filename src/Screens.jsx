import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import {
  AlertCircle,
  BarChart3,
  CalendarCheck,
  ChevronDown,
  CircleArrowUp,
  CircleHelp,
  Clapperboard,
  CloudDownload,
  CloudUpload,
  Compass,
  Database,
  Disc3,
  FileText,
  Film,
  GripVertical,
  HandCoins,
  House,
  LayoutGrid,
  Lightbulb,
  Monitor,
  RefreshCcw,
  Settings,
  Share2,
  Users,
} from 'lucide-react'

/* The Verdis and Binge Networks screens, redrawn in code from the original Figma files so they stay sharp at any size.
   Every label is the one in the original design; only the styling is new. */

const W = 1280
const H = 800
const UI_FONT = { fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif" }

/** Lays a 1280 × 800 screen out at full size, then scales it to fit its box. */
function Scaled({ children }) {
  const box = useRef(null)
  const [k, setK] = useState(0)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setK(el.clientWidth / W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className="relative aspect-[16/10] overflow-hidden">
      <div
        className="absolute left-0 top-0 origin-top-left normal-case antialiased"
        style={{ width: W, height: H, transform: `scale(${k})`, opacity: k ? 1 : 0, ...UI_FONT }}
      >
        {children}
      </div>
    </div>
  )
}

/** Black bezel and silver base, as in the original renders. */
export function CodeLaptop({ screen, label }) {
  const Screen = SCREENS[screen]
  return (
    <div className="w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]" role="img" aria-label={label}>
      <div className="mx-[8%] rounded-t-[2.4%] rounded-b-[1%] bg-[#0b0b0b] p-[1.3%] ring-1 ring-white/15">
        <div className="overflow-hidden rounded-[0.6%]">
          <Scaled>
            <Screen />
          </Scaled>
        </div>
      </div>
      <div className="relative h-[clamp(8px,1.6vw,16px)] rounded-b-[40%_100%] bg-gradient-to-b from-[#d9d9d9] via-[#bdbdbd] to-[#8c8c8c]">
        <span aria-hidden className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#9a9a9a]" />
      </div>
    </div>
  )
}

/* ------------------------------------------------ verdis ------------------------------------------------ */

const V_BLUE = '#1463ff'

function VSelect({ label, value, focus }) {
  return (
    <div>
      <p className="mb-2 text-[13px] font-medium text-[#334155]">{label}</p>
      <div
        className={clsx(
          'flex h-[42px] items-center justify-between rounded-[10px] border bg-white px-3.5 text-[13px] text-[#94a3b8]',
          focus ? 'border-[#1463ff] shadow-[0_0_0_4px_rgba(20,99,255,0.12)]' : 'border-[#e2e8f0]',
        )}
      >
        {value}
        <ChevronDown className="size-4 text-[#64748b]" strokeWidth={2} />
      </div>
    </div>
  )
}

function VFile({ label, text, icon: Icon }) {
  return (
    <div>
      <p className="mb-2 text-[13px] font-medium text-[#334155]">{label}</p>
      <div className="flex h-[42px] items-center justify-between rounded-[10px] border border-dashed border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-[13px] text-[#64748b]">
        {text}
        <Icon className="size-4" style={{ color: V_BLUE }} strokeWidth={2} />
      </div>
    </div>
  )
}

function VButtons() {
  return (
    <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
      <span className="grid h-[44px] place-items-center rounded-[10px] border border-[#cbd5e1] text-[14px] font-semibold text-[#1e293b]">Discard</span>
      <span className="grid h-[44px] place-items-center rounded-[10px] text-[14px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(20,99,255,0.6)]" style={{ background: V_BLUE }}>
        Raise Request
      </span>
    </div>
  )
}

function VerdisScreen() {
  const nav = [House, Compass, LayoutGrid, RefreshCcw, AlertCircle, Lightbulb, Disc3, Settings]
  const fields = [
    ['Wholesale Code', 'Select Code'],
    ['Model Sales Code', 'Select Code'],
    ['Billing Type', 'Select Billing Type'],
    ['Payment Term', 'Select Term'],
    ['Color', 'Select Color'],
    ['Model', 'Select Model'],
    ['Transmission', 'Select Transmission'],
    ['Variant', 'Select Variant'],
    ['AC Type', 'Select AC Type'],
    ['Quantity', 'Select Quantity'],
  ]
  return (
    <div className="flex size-full bg-[#f4f6fb] text-[#0f172a]">
      {/* icon rail */}
      <aside className="flex w-[76px] flex-col items-center gap-2 border-r border-[#e8ecf4] bg-white py-7">
        {nav.map((Icon, i) => (
          <span key={i} className={clsx('grid size-10 place-items-center rounded-[12px]', i === 0 ? 'bg-[#eaf1ff]' : '')}>
            <Icon className="size-[19px]" strokeWidth={1.8} style={{ color: i === 0 ? V_BLUE : '#64748b' }} />
          </span>
        ))}
        <span className="mt-auto grid size-9 place-items-center rounded-full bg-[#7c3aed] text-[12px] font-semibold text-white">MD</span>
      </aside>

      <main className="flex flex-1 flex-col px-9 pb-8 pt-7">
        <p className="flex items-center gap-2 text-[13px] text-[#94a3b8]">
          Home <span>/</span> Breadcrumb 1 <span>/</span> <span className="font-semibold text-[#0f172a]">Breadcrumb 2</span>
        </p>
        <h1 className="mt-2 text-[28px] font-bold tracking-[-0.02em]">Raise a Request</h1>

        <div className="mt-6 grid flex-1 grid-cols-[1.45fr_1fr] gap-6">
          {/* model request */}
          <section className="flex flex-col rounded-[18px] border border-[#e8ecf4] bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.08)]">
            <h2 className="flex items-center gap-2.5 text-[18px] font-bold">
              <span className="h-5 w-1 rounded-full" style={{ background: V_BLUE }} />
              Model Request
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
              {fields.map(([l, v]) => (
                <VSelect key={l} label={l} value={v} focus={l === 'Model'} />
              ))}
            </div>
            <VButtons />
          </section>

          {/* manual upload */}
          <section className="flex flex-col rounded-[18px] border border-[#e8ecf4] bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.08)]">
            <h2 className="flex items-center gap-2.5 text-[18px] font-bold">
              <span className="h-5 w-1 rounded-full" style={{ background: V_BLUE }} />
              Manual Upload
            </h2>
            {['User Special Request', 'Credit Billing'].map((t, i) => (
              <div key={t} className={clsx('mt-6', i > 0 && 'border-t border-[#eef2f7] pt-6')}>
                <p className="text-[14px] font-semibold">{t}</p>
                <div className="mt-3 space-y-4">
                  <VFile label={i === 0 ? 'Raise Request' : 'Credit Billing'} text="Upload File" icon={CloudUpload} />
                  <div className="grid grid-cols-2 gap-3">
                    <VFile label="Sample File" text="Download" icon={CloudDownload} />
                    <VFile label="Uploaded File" text="Download" icon={CloudDownload} />
                  </div>
                </div>
              </div>
            ))}
            <VButtons />
          </section>
        </div>
      </main>
    </div>
  )
}

/* ------------------------------------------------ binge networks ------------------------------------------------ */

const B_PINK = '#ec008c'

function BDrop({ className }) {
  return (
    <div
      className={clsx(
        'flex flex-col items-center justify-center gap-3 rounded-[14px] border border-dashed border-white/15 bg-[radial-gradient(ellipse_at_center,rgba(236,0,140,0.07),transparent_70%)] text-[13px] text-white/45',
        className,
      )}
    >
      <span className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
        <CloudUpload className="size-5 text-white/70" strokeWidth={1.6} />
      </span>
      Drag And Drop Files To Upload
    </div>
  )
}

function BLabel({ children }) {
  return (
    <p className="mb-2.5 text-[11px] font-semibold tracking-[0.08em] text-white/45">
      {children} <span style={{ color: B_PINK }}>*</span>
    </p>
  )
}

function BingeScreen() {
  const groups = [
    [
      ['My Titles', Clapperboard],
      ['Distribution Updates', Share2],
      ['Channels', Monitor],
    ],
    [
      ['Statements', FileText],
      ['Insights', BarChart3],
      ['Transfer', HandCoins],
      ['Schedule', CalendarCheck],
    ],
    [
      ['Upgrade', CircleArrowUp],
      ['Tax', Database],
      ['Referrals', Users],
      ['Help', CircleHelp],
    ],
  ]
  const filters = ['Video', 'Profile', 'Listings', 'Artwork', 'Avails', 'Documents']
  return (
    <div className="flex size-full bg-[#0c0c0e] text-white">
      {/* sidebar */}
      <aside className="flex w-[232px] flex-col border-r border-white/[0.06] bg-[#141416] px-4 py-7">
        <div className="flex items-center gap-3 px-2">
          <img src={`${import.meta.env.BASE_URL}img/logo-binge.png`} alt="" className="h-9 w-auto" />
          <span className="text-[15px] font-semibold tracking-[-0.01em]">Binge Networks</span>
        </div>
        <nav className="mt-8 flex flex-col gap-5">
          {groups.map((g, gi) => (
            <ul key={gi} className={clsx('space-y-1', gi > 0 && 'border-t border-white/[0.06] pt-5')}>
              {g.map(([label, Icon]) => {
                const on = label === 'My Titles'
                return (
                  <li
                    key={label}
                    className={clsx(
                      'relative flex h-9 items-center gap-3 rounded-[10px] px-3 text-[13px]',
                      on ? 'bg-white/[0.07] font-medium text-white' : 'text-white/60',
                    )}
                  >
                    {on && <span className="absolute -left-4 top-2 h-5 w-[3px] rounded-r-full" style={{ background: B_PINK }} />}
                    <Icon className="size-[17px]" strokeWidth={1.7} style={on ? { color: B_PINK } : undefined} />
                    {label}
                  </li>
                )
              })}
            </ul>
          ))}
        </nav>
      </aside>

      <main className="flex flex-1 gap-8 px-10 pb-8 pt-8">
        <div className="flex flex-1 flex-col">
          <div className="flex items-end justify-between border-b border-white/[0.08] pb-5">
            <h1 className="flex items-center gap-3 text-[28px] font-bold tracking-[-0.02em]">
              <Film className="size-6" style={{ color: B_PINK }} strokeWidth={1.8} />
              New Title
            </h1>
          </div>

          <section className="mt-6">
            <h2 className="text-[19px] font-semibold">Upload Video</h2>
            <p className="mt-1 text-[13px] text-white/55">This is the primary video asset for your title.</p>
            <div className="mt-4">
              <BLabel>MAIN VIDEO</BLabel>
              <BDrop className="h-[150px]" />
            </div>
          </section>

          <section className="mt-7 grid flex-1 grid-cols-2 gap-6">
            <div className="flex flex-col">
              <h2 className="text-[19px] font-semibold">Upload Captions</h2>
              <p className="mt-1 text-[13px] leading-snug text-white/55">Upload captions in as many languages as you’d like. We only require English captions.</p>
              <div className="mt-4 flex flex-1 flex-col">
                <BLabel>ENGLISH CAPTIONS</BLabel>
                <BDrop className="flex-1" />
              </div>
            </div>
            <div className="flex flex-col">
              <h2 className="text-[15px] font-semibold">Additional Languages</h2>
              <BDrop className="mt-3 h-[150px]" />
              <h2 className="mt-5 text-[15px] font-semibold">Chapters</h2>
              <div className="mt-3 grid grid-cols-[16px_1fr_1fr_1fr] items-center gap-2 text-[10px] font-semibold tracking-[0.08em] text-white/40">
                <span />
                <span>NAME</span>
                <span>TIME</span>
                <span>THUMBNAIL TIME</span>
                <GripVertical className="size-4 text-white/35" />
                {['Chapter 1', 'HH: MM : SS : ff', 'HH: MM : SS : ff'].map((t, i) => (
                  <span key={i} className="flex h-9 items-center rounded-[8px] border border-white/[0.08] bg-white/[0.04] px-3 text-[11px] font-normal tracking-normal text-white/75">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* filters */}
        <aside className="w-[150px] pt-[68px]">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-white/40">FILTERS</p>
          <ul className="mt-3 space-y-2">
            {filters.map((f, i) => (
              <li
                key={f}
                className={clsx(
                  'flex h-10 items-center justify-between rounded-[10px] px-3.5 text-[13px]',
                  i === 0 ? 'font-semibold text-white shadow-[0_8px_24px_-6px_rgba(236,0,140,0.6)]' : 'border border-white/10 text-white/70',
                )}
                style={i === 0 ? { background: B_PINK } : undefined}
              >
                {f}
                <span className={clsx('size-1.5 rounded-full', i === 0 ? 'bg-white' : 'bg-white/15')} />
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </div>
  )
}

const SCREENS = { verdis: VerdisScreen, binge: BingeScreen }
