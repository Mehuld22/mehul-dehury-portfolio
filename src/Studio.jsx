import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import clsx from 'clsx'
import * as C from './content.js'
import { caseStudies } from './caseStudies.js'
import { DeviceStage } from './App.jsx'
import { EASE_OUT, img } from './motion.jsx'

const pill = 'group inline-flex h-12 items-center gap-2 rounded-full px-6 text-[14.5px] font-medium transition-colors'
const pillLight = clsx(pill, 'bg-[#f4f2ee] text-[#141414] hover:bg-white')
const pillDark = clsx(pill, 'bg-[#141414] text-[#f4f2ee] hover:bg-black')

/* ============================== hero ============================== */

// the screens that run along the hero strip, all from the projects on this site
const STRIP = [
  'thumbs/ullu-home.jpg',
  'thumbs/wp-home.png',
  'ecourts-v2-home.jpg',
  'rw/verdis-dashboard.jpg',
  'thumbs/coke/kakkar-teaser.jpg',
  'thumbs/wp-product.png',
  'rw/binge-titles.jpg',
  'ecourts-v2-case.jpg',
  'ullu-shop.jpg',
  'thumbs/coke/manganiyar.jpg',
  'rw/verdis-demand-analysis.jpg',
  'thumbs/wp-welcome.png',
  'rw/binge-reporting.jpg',
  'ecourts-v2-today.jpg',
]

const STATS = [
  { v: '04', k: 'case studies' },
  { v: '02', k: 'client products' },
  { v: '162', k: 'campaign creatives' },
  { v: '06', k: 'teams since 2022' },
]

export function StudioHero() {
  const reduce = useReducedMotion()
  return (
    <section id="top" aria-label="Intro" className="relative overflow-hidden bg-sand pb-14 pt-32 md:pb-20 md:pt-40">
      <motion.h1
        className="mx-auto px-5 text-center font-satoshi text-[clamp(2.2rem,6.2vw,6rem)] font-light leading-[0.95] tracking-[0.01em] text-char md:px-10"
        style={{ textTransform: 'uppercase' }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.2 }}
      >
        Start with people. Design what works.
      </motion.h1>

      {/* a strip of screens from the work, drifting past */}
      <div className="relative mt-14 md:mt-20">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-sand to-transparent md:w-40" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-sand to-transparent md:w-40" />
        <div className="flex w-max gap-3 md:gap-4" style={{ animation: reduce ? 'none' : 'strip 60s linear infinite' }}>
          {[...STRIP, ...STRIP].map((src, i) => (
            <figure key={i} className="h-[clamp(96px,13vw,170px)] w-[clamp(140px,18vw,240px)] shrink-0 overflow-hidden rounded-md bg-[#f4f2ee] ring-1 ring-white/10">
              <img src={img(src)} alt="" loading={i < 8 ? 'eager' : 'lazy'} decoding="async" className="size-full object-cover object-top" />
            </figure>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1400px] gap-12 px-5 md:mt-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:px-10">
        <div>
          <p className="max-w-[44ch] text-[17px] leading-[1.6] text-char/85 md:text-[18px]">
            a product and communication designer in new delhi. research, interface and brand in one practice, from the first interview to the
            last screen.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={C.links.getInTouch} target="_blank" rel="noreferrer" className={pillLight}>
              <span className="size-2.5 rounded-full bg-[#5b8cff] shadow-[0_0_10px_2px_rgba(91,140,255,0.6)]" />
              get in touch
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#work" className={clsx(pill, 'bg-white/10 text-char hover:bg-white/15')}>
              see the work
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-end gap-8">
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.k}>
                <dt className="sr-only">{s.k}</dt>
                <dd>
                  <span className="block font-satoshi text-[clamp(2rem,3.2vw,2.8rem)] font-light leading-none text-char">{s.v}</span>
                  <span className="mt-2 block text-[14px] text-char/60">{s.k}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <span className="text-[13px] text-char/50">designed with</span>
            {C.clients.logos.map((l) => (
              <img
                key={l.name}
                src={img(l.image)}
                alt={l.name}
                loading="lazy"
                className="h-5 w-auto object-contain opacity-70 [filter:brightness(0)_invert(1)]"
                style={{ maxWidth: 90 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================== process log ============================== */

// a log of the work, typed out line by line; every figure comes from a case study on this site
const LOG = [
  ['cmd', 'mehul open --project nyay-setu'],
  ['ok', '5 families and 3 legal aid lawyers interviewed'],
  ['ok', 'courts and a prison visited · cognitive walkthrough run'],
  ['', ''],
  ['cmd', 'mehul open --project woodpickers'],
  ['ok', '30 stakeholders surveyed across 6 groups'],
  ['ok', 'a six-step purchase flow · 22 screens'],
  ['', ''],
  ['cmd', 'mehul open --project better-place'],
  ['ok', '11 people surveyed · 2 journey maps'],
  ['ok', '20 final screens, one flow end to end'],
  ['', ''],
  ['cmd', 'mehul ship --campaign coca-cola-ahm-26'],
  ['run', 'build-up ........... 5 pieces'],
  ['run', 'line-up reveals .... 4 pieces'],
  ['run', 'wrap-up ............ 2 pieces'],
  ['ok', '162 creatives made · 2 days in udaipur'],
  ['', ''],
  ['cmd', 'mehul status'],
  ['kv', 'based in   → new delhi'],
  ['kv', 'studying   → master of design, dtu'],
  ['kv', 'status     → available for work'],
]

function LogLine({ kind, text }) {
  if (kind === 'cmd')
    return (
      <>
        <span className="text-[#8fb0ff]">❯</span> <span className="text-[#f4f2ee]">{text}</span>
      </>
    )
  if (kind === 'ok')
    return (
      <>
        {'  '}
        <span className="text-[#7fd1a0]">✓</span> <span className="text-white/70">{text}</span>
      </>
    )
  if (kind === 'run')
    return (
      <>
        {'  '}
        <span className="text-[#f6a53a]">▸</span> <span className="text-white/60">{text}</span>
      </>
    )
  if (kind === 'kv') return <span className="text-white/60">{'  ' + text}</span>
  return ' '
}

export function ProcessLog() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? LOG.length : 0)
  useEffect(() => {
    if (!inView || shown >= LOG.length) return
    const t = setTimeout(() => setShown((n) => n + 1), LOG[shown][0] === 'cmd' ? 520 : 170)
    return () => clearTimeout(t)
  }, [inView, shown])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rot = useTransform(scrollYProgress, [0, 1], [10, -4])
  const y = useTransform(scrollYProgress, [0, 1], ['12%', '-10%'])

  return (
    <section ref={ref} aria-label="How i work" className="relative bg-sand px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <pre className="min-h-[34rem] overflow-hidden whitespace-pre-wrap font-mono text-[12.5px] leading-[1.75] md:text-[13.5px]">
          {LOG.slice(0, shown).map(([k, t], i) => (
            <div key={i}>
              <LogLine kind={k} text={t} />
            </div>
          ))}
          <span className="inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] animate-pulse bg-[#f4f2ee]" />
        </pre>
        <motion.article
          className="relative mx-auto w-full max-w-[420px] bg-[#f4f2ee] p-8 text-[#141414] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] md:p-10"
          style={{ rotate: rot, y }}
        >
          <h2 className="font-serif text-[clamp(2.4rem,4vw,3.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#141414]">
            People first, pixels after.
          </h2>
          <p className="mt-6 text-[16.5px] leading-[1.55] text-[#141414]/85">
            Every project here starts with the people who use it: interviews, surveys, visits. The screens come after, and every one of
            them can be traced back to something somebody said.
          </p>
          <p className="mt-8 font-mono text-[12px] text-[#141414]/60">— mehul dehury</p>
        </motion.article>
      </div>
    </section>
  )
}

/* ============================== the line ============================== */

export function Tagline() {
  const words = ['Research it.', 'Shape it.', 'Design it.', 'Ship it.']
  return (
    <section aria-label="What i do" className="bg-sand px-5 py-20 text-center md:px-10 md:py-28">
      <p className="font-mono text-[12px] text-char/60">[ what i can do for you ]</p>
      <motion.p
        className="mx-auto mt-10 flex max-w-[1400px] flex-wrap items-baseline justify-center gap-x-5 gap-y-2 font-serif text-[clamp(2.4rem,5.4vw,5.2rem)] font-normal leading-[1.05] tracking-[-0.02em] text-char"
        initial="hide"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.18 }}
      >
        {words.map((w, i) => (
          <motion.span key={w} className="inline-flex items-baseline gap-5" variants={{ hide: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: EASE_OUT }}>
            {w}
            {i < words.length - 1 && <span className="text-char/50">→</span>}
          </motion.span>
        ))}
      </motion.p>
    </section>
  )
}

/* ============================== services as tabs ============================== */

// each service, with the projects on this site that show it
const SERVICES = [
  { title: 'Product research', line: 'Understanding behaviour before pushing a single pixel.', shot: 'ecourts-v2-home.jpg', work: ['nyay-setu', 'woodpickers', 'better-place'] },
  { title: 'Interface design', line: 'Clear, considered screens that feel effortless to use.', shot: 'rw/verdis-dashboard.jpg', work: ['woodpickers', 'verdis', 'binge-networks', 'better-place'] },
  { title: 'Product strategy', line: 'Aligning what users need with where the business is headed.', shot: 'ullu-home.jpg', work: ['premium-ullu', 'better-place'] },
  { title: 'Branding & campaigns', line: 'Identities that stay consistent across every touchpoint.', shot: 'coke/kakkar-teaser.jpg', work: ['premium-ullu', 'coca-cola'] },
]

function titleOf(slug) {
  if (slug === 'coca-cola') return { title: 'Coca-Cola AHM ’26', href: '#experience' }
  const p = [...C.work.caseStudies.projects, ...C.work.realWork.projects].find((q) => q.slug === slug)
  return { title: p.title.replace(/^./, (c) => c.toUpperCase()), href: `#/work/${slug}` }
}

export function ServiceTabs() {
  const [open, setOpen] = useState(0)
  const num = (i) => `${String(i + 1).padStart(2, '0')}/${String(SERVICES.length).padStart(2, '0')}`
  return (
    <section id="services" aria-label="Services" className="bg-sand py-10 md:py-16">
      {/* desktop: closed services stand as vertical tabs either side of the open one */}
      <div className="hidden h-[560px] md:flex">
        {SERVICES.map((s, i) => {
          const on = i === open
          return (
            <motion.div
              key={s.title}
              layout
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className={clsx('relative flex h-full border-r border-white/10', on ? 'flex-1' : 'w-[4.5rem] shrink-0 cursor-pointer')}
              onClick={() => setOpen(i)}
            >
              {!on ? (
                <button type="button" className="flex h-full w-full flex-col items-center justify-between py-12 text-char" aria-label={`open ${s.title}`}>
                  <span className="flex flex-col items-center gap-4 [writing-mode:vertical-rl]">
                    <span className="font-mono text-[12px] text-char/60">{num(i)}</span>
                    <span className="font-serif text-[2rem] leading-none">{s.title}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-char/60" />
                </button>
              ) : (
                <div className="flex h-full w-full">
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="px-10 pb-10 pt-12">
                      <p className="flex items-baseline gap-4">
                        <span className="font-serif text-[1.3rem] text-char/70">{num(i)}</span>
                        <span className="font-serif text-[clamp(2.2rem,3vw,3rem)] leading-none text-char">{s.title}</span>
                      </p>
                      <p className="mt-4 text-[15.5px] text-char/70">{s.line}</p>
                    </div>
                    <ul className="keep-ink flex-1 bg-[#f4f2ee]">
                      {s.work.map((w) => {
                        const t = titleOf(w)
                        return (
                          <li key={w} className="border-b border-black/10">
                            <a href={t.href} className="group flex items-center justify-between px-10 py-7 text-[16px] text-[#141414] transition-colors hover:bg-white">
                              {t.title}
                              <ArrowRight className="size-4 text-[#141414]/50 transition-transform group-hover:translate-x-1 group-hover:text-[#141414]" />
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                  {/* the service's own screen, stretched into streaks */}
                  <div
                    aria-hidden
                    className="w-[8.5rem] shrink-0"
                    style={{ backgroundImage: `url(${img(s.shot)})`, backgroundSize: '9000% 100%', backgroundPosition: '38% 0', filter: 'saturate(1.2)' }}
                  />
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* phones: a plain accordion */}
      <ul className="border-t border-white/10 md:hidden">
        {SERVICES.map((s, i) => {
          const on = i === open
          return (
            <li key={s.title} className="border-b border-white/10">
              <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-baseline gap-3 px-5 py-6 text-left">
                <span className="font-mono text-[12px] text-char/60">{num(i)}</span>
                <span className="flex-1 font-serif text-[1.9rem] leading-none text-char">{s.title}</span>
                <span className={clsx('text-char/60 transition-transform', on && 'rotate-45')}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.45, ease: EASE_OUT }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-[15px] text-char/70">{s.line}</p>
                    <ul className="keep-ink bg-[#f4f2ee]">
                      {s.work.map((w) => {
                        const t = titleOf(w)
                        return (
                          <li key={w} className="border-b border-black/10">
                            <a href={t.href} className="flex items-center justify-between px-5 py-5 text-[15.5px] text-[#141414]">
                              {t.title}
                              <ArrowRight className="size-4 text-[#141414]/50" />
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ============================== work as cards ============================== */

export function WorkCards() {
  const projects = C.work.caseStudies.projects
  return (
    <section id="work" aria-label="Selected work" className="bg-sand px-5 py-20 md:px-10 md:py-32">
      <h2 className="text-center font-serif text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-none tracking-[-0.02em] text-char">Selected case studies.</h2>
      <div aria-hidden className="mx-auto mt-8 size-2.5 rounded-full bg-[#5b8cff] shadow-[0_0_12px_3px_rgba(91,140,255,0.6)]" />
      <div className="mx-auto mt-12 grid max-w-[1400px] gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => {
          const st = caseStudies[p.slug]
          const year = st?.meta.find((m) => m.label === 'year')?.value.split(' ')[0]
          return (
            <motion.a
              key={p.slug}
              href={`#/work/${p.slug}`}
              className="keep-ink group flex flex-col overflow-hidden bg-[#f4f2ee] text-[#141414]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: (i % 2) * 0.1 }}
            >
              <div className="relative overflow-hidden" style={{ background: st?.theme?.ink ?? '#121212' }}>
                <DeviceStage project={p} theme={st?.theme} className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col items-center px-8 pb-9 pt-8 text-center">
                <p className="font-mono text-[11.5px] text-[#141414]/55">
                  {String(i + 1).padStart(2, '0')} · {p.tags.join(' · ')} · {year}
                </p>
                <h3 className="mt-3 font-serif text-[clamp(2rem,3vw,2.8rem)] font-normal leading-none tracking-[-0.02em] text-[#141414]">
                  {p.title.replace(/^./, (c) => c.toUpperCase())}
                </h3>
                <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.55] text-[#141414]/75">{p.description}</p>
                <span className={clsx(pillDark, 'mt-7 h-10 px-5 text-[13.5px]')}>
                  read the case study <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}
