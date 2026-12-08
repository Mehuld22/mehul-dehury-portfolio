import { Fragment, useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import clsx from 'clsx'
import {
  EASE_IN_OUT,
  EASE_OUT,
  Eyebrow,
  FadeUp,
  FlipLetters,
  Magnetic,
  RevealWords,
  RollText,
  ScrollWords,
  TiltCard,
  img,
  phoneClip,
  useReady,
} from './motion.jsx'

/* ============================== shared bits ============================== */

function Section({ id, index, label, heading, sub, children, className }) {
  return (
    <section id={id} className={clsx('px-5 py-24 md:px-8 md:py-36', className)}>
      <div className="mx-auto max-w-6xl">
        {(label || heading) && (
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              {label && <Eyebrow index={index}>{label}</Eyebrow>}
              {heading && (
                <RevealWords text={heading} stagger={0.05} className="mt-6 font-display text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1]" />
              )}
            </div>
            {sub && (
              <FadeUp delay={0.2} className="max-w-sm">
                <p className="text-white/75 md:text-right">{sub}</p>
              </FadeUp>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

function CountUp({ value, decimals = 0, suffix = '', className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: EASE_OUT, onUpdate: setN })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref} className={clsx('tabular-nums', className)}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

/* ============================== hero ============================== */

const HERO_PHONES = [
  'left-0 top-[12%] w-[34%] -rotate-[10deg]',
  'left-1/2 top-0 z-10 w-[40%] -translate-x-1/2',
  'right-0 top-[12%] w-[34%] rotate-[10deg]',
]

function CaseHero({ study, index, total }) {
  const ready = useReady()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phonesY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fan = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const glow = useTransform(scrollYProgress, [0, 1], [1, 0.4])

  return (
    <section ref={ref} className="grain relative overflow-hidden px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[20%] top-[10%] h-[80vmax] w-[80vmax] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${study.tint}55, transparent 60%)`, opacity: glow }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 py-1.5 pl-2 pr-4 text-xs uppercase tracking-[0.25em] text-white/75 transition-colors hover:border-white hover:text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
          >
            <span className="grid size-6 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:-translate-x-0.5">
              <ArrowLeft className="size-3" />
            </span>
            all work
          </motion.a>
          <motion.p
            className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/70"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 0.35 }}
          >
            <span className="tabular-nums" style={{ color: study.tint }}>
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="h-px w-10 bg-white/40" />
            case study
          </motion.p>
          <RevealWords
            as="h1"
            text={study.title}
            play={ready}
            delay={0.4}
            className="mt-6 font-display text-[clamp(3.6rem,10vw,8.5rem)] leading-[0.92]"
          />
          <motion.p
            className="mt-3 font-display text-2xl italic md:text-3xl"
            style={{ color: study.tint }}
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.75 }}
          >
            {study.tagline}
          </motion.p>
          <motion.p
            className="mt-8 max-w-lg leading-relaxed text-white/80 md:text-lg"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.9 }}
          >
            {study.intro}
          </motion.p>
        </div>

        {study.cover ? (
          <motion.div className="relative mx-auto w-full max-w-[680px] md:-mr-10" style={{ y: phonesY }}>
            <motion.img
              src={img(study.cover)}
              alt={`${study.title} website screens`}
              className="w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]"
              initial={{ opacity: 0, y: 120, scale: 0.96 }}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.5 }}
            />
          </motion.div>
        ) : (
        <motion.div className="relative mx-auto aspect-[1/0.95] w-full max-w-[620px]" style={{ y: phonesY }}>
          {study.hero.map((src, i) => (
            <motion.img
              key={src}
              src={img(src)}
              alt={i === 1 ? `${study.title} app screens` : ''}
              className={clsx('absolute drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]', HERO_PHONES[i])}
              initial={{ opacity: 0, y: 120, rotate: 0 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.5 + Math.abs(i - 1) * 0.15 }}
              style={{ ...phoneClip(src), ...(i === 1 ? {} : { scale: fan }) }}
            />
          ))}
        </motion.div>
        )}
      </div>

      <motion.dl
        className="relative mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:mt-28 md:grid-cols-5"
        initial="hidden"
        animate={ready ? 'show' : 'hidden'}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 1.1 } } }}
      >
        {study.meta.map((m) => (
          <motion.div
            key={m.label}
            className="bg-ink p-5 last:col-span-2 md:p-6 md:last:col-span-1"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } } }}
          >
            <dt className="text-[11px] uppercase tracking-[0.25em] text-white/55">{m.label}</dt>
            <dd className="mt-2 text-sm text-white md:text-base">{m.value}</dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  )
}

/* ============================== overview & problem ============================== */

function Overview({ study, n }) {
  const o = study.overview
  return (
    <Section index={n} label="overview">
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
        <ScrollWords
          text={o.heading}
          highlight={o.highlight ?? ['middleman']}
          className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05]"
        />
        <div className="space-y-6 md:pt-3">
          {o.body.map((p, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <p className="leading-relaxed text-white/80 md:text-lg">{p}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Problem({ study, n }) {
  const p = study.problem
  return (
    <Section index={n} label="the problem" heading={p.heading} sub={p.sub} className="bg-ink-2">
      <motion.ol
        className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
      >
        {p.journey.map((j, i) => (
          <motion.li
            key={j.step}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-8"
            variants={{ hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } } }}
          >
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              style={{ background: study.tint }}
            />
            <div className="flex items-baseline justify-between">
              <span className="font-display text-4xl tabular-nums text-white/25 transition-colors duration-500 group-hover:text-white/60">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-white/45">pain point</span>
            </div>
            <h3 className="mt-8 font-display text-2xl md:text-3xl">{j.step}</h3>
            <p className="mt-3 leading-relaxed text-white/70">{j.pain}</p>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  )
}

function Goals({ study, n }) {
  const g = study.goals
  return (
    <Section index={n} label="goals" heading={g.heading}>
      <ul className="mt-14 grid gap-4 md:grid-cols-6">
        {g.items.map((item, i) => (
          <li key={item.title} className={clsx(i < 2 ? 'md:col-span-3' : 'md:col-span-2')}>
            <FadeUp delay={(i % 3) * 0.1} className="h-full">
              <TiltCard className="h-full rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-8">
                <span className="text-xs uppercase tracking-[0.3em]" style={{ color: study.tint }}>
                  goal {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 font-display text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{item.body}</p>
              </TiltCard>
            </FadeUp>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* ============================== research ============================== */

function Method({ study, n }) {
  const m = study.method
  return (
    <Section index={n} label="research" heading={m.heading} className="bg-ink-2">
      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <div>
          <FadeUp>
            <p className="leading-relaxed text-white/80 md:text-lg">{m.body}</p>
          </FadeUp>
          <ol className="mt-8 space-y-4">
            {m.questions.map((q, i) => (
              <FadeUp key={q} delay={i * 0.08}>
                <li className="flex gap-4 border-t border-white/10 pt-4">
                  <span className="font-display text-lg tabular-nums" style={{ color: study.tint }}>
                    q{i + 1}
                  </span>
                  <span className="text-white/85">{q}</span>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-3 gap-3 self-start md:gap-4">
          {m.stats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.12}>
              <div className="flex aspect-[3/4] flex-col justify-between rounded-3xl border border-white/10 bg-ink-3 p-4 md:p-6">
                <CountUp value={s.value} className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-none" />
                <span className="text-xs uppercase tracking-[0.2em] text-white/60 md:text-sm md:normal-case md:tracking-normal">{s.label}</span>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Stakeholders({ study, n }) {
  const s = study.stakeholders
  return (
    <Section index={n} label="stakeholders" heading={s.heading} sub={s.sub}>
      <ul className="mt-14 border-b border-white/10">
        {s.groups.map((g, i) => (
          <motion.li
            key={g.name}
            className="group relative grid gap-3 overflow-hidden border-t border-white/10 py-6 md:grid-cols-[80px_1fr_1.2fr] md:items-center md:gap-8 md:py-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.04 }}
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
              style={{ background: `${study.tint}1f` }}
            />
            <span className="font-display text-lg tabular-nums text-white/40">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-display text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{g.name}</h3>
            <p className="text-white/70">{g.need}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

const DONUT_TONES = ['#c0793a', '#e9b77c', '#7d4a2a', '#4a2c1c']
const tonesOf = (study) => study.tones ?? DONUT_TONES

function Donut({ chart, delay, tones = DONUT_TONES }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const lead = chart.data[0]
  let offset = 0
  return (
    <div ref={ref} className="flex h-full flex-col rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-7">
      <h3 className="min-h-[3rem] font-display text-xl leading-tight md:text-2xl">{chart.title}</h3>
      <div className="relative mx-auto my-6 w-[70%] max-w-[200px]">
        <svg viewBox="0 0 120 120" className="-rotate-90">
          <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
          {chart.data.map((d, i) => {
            const start = offset
            offset += d.value
            return (
              <motion.circle
                key={d.label}
                cx="60"
                cy="60"
                r="46"
                fill="none"
                pathLength="100"
                stroke={tones[i]}
                strokeWidth="16"
                strokeDashoffset={-start}
                initial={{ strokeDasharray: '0 100' }}
                animate={inView ? { strokeDasharray: `${Math.max(d.value - 0.6, 0.4)} ${100 - d.value + 0.6}` } : {}}
                transition={{ duration: 1.2, ease: EASE_IN_OUT, delay: delay + 0.2 + i * 0.15 }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <CountUp value={lead.value} decimals={lead.value % 1 ? 1 : 0} suffix="%" className="font-display text-3xl md:text-4xl" />
            <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/55">{lead.label}</div>
          </div>
        </div>
      </div>
      <ul className="mt-auto space-y-2 text-sm">
        {chart.data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-3">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: tones[i] }} />
            <span className="flex-1 text-white/75">{d.label}</span>
            <span className="tabular-nums text-white">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Survey({ study, n }) {
  const s = study.survey
  return (
    <Section index={n} label="survey results" heading={s.heading} sub={s.sub} className="bg-ink-2">
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.charts.map((c, i) => (
          <FadeUp key={c.title} delay={(i % 3) * 0.1} amount={0.2} className="h-full">
            <Donut chart={c} delay={(i % 3) * 0.1} tones={tonesOf(study)} />
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

function Insights({ study, n }) {
  const s = study.insights
  return (
    <Section index={n} label="insights" heading={s.heading} sub={s.sub}>
      <div className="mt-14 hidden grid-cols-[150px_1fr_1fr_1fr] gap-8 border-b border-white/10 pb-4 text-[11px] uppercase tracking-[0.25em] text-white/50 md:grid">
        <span>signal</span>
        <span>finding</span>
        <span>what it means</span>
        <span>design decision</span>
      </div>
      <ul className="mt-6 md:mt-0">
        {s.rows.map((r, i) => (
          <motion.li
            key={r.finding}
            className="group grid gap-3 border-b border-white/10 py-8 md:grid-cols-[150px_1fr_1fr_1fr] md:gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: (i % 2) * 0.05 }}
          >
            <span className="font-display text-5xl leading-none transition-transform duration-500 group-hover:-translate-y-1" style={{ color: study.tint }}>
              {r.stat}
            </span>
            <p className="font-display text-xl leading-snug md:text-2xl">{r.finding}</p>
            <p className="leading-relaxed text-white/70">
              <span className="mr-2 text-[11px] uppercase tracking-[0.2em] text-white/45 md:hidden">means</span>
              {r.meaning}
            </p>
            <p className="leading-relaxed text-white">
              <span className="mr-2 text-[11px] uppercase tracking-[0.2em] text-white/45 md:hidden">so</span>
              {r.decision}
            </p>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

function Archetypes({ study, n }) {
  const a = study.archetypes
  return (
    <Section index={n} label="archetypes" heading={a.heading} sub={a.sub} className="bg-ink-2">
      <div className={clsx('mt-14 grid gap-4', a.items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
        {a.items.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.12} className="h-full">
            <TiltCard className="flex h-full flex-col rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-8">
              <span className="font-display text-6xl leading-none tabular-nums" style={{ color: tonesOf(study)[i] }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 font-display text-3xl">{p.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">{p.from}</p>
              <dl className="mt-8 space-y-5 text-sm leading-relaxed">
                {[
                  ['goal', p.goal],
                  ['friction', p.friction],
                  [a.answerLabel ?? 'how the app answers', p.answer],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[11px] uppercase tracking-[0.25em]" style={{ color: study.tint }}>
                      {k}
                    </dt>
                    <dd className="mt-1 text-white/80">{v}</dd>
                  </div>
                ))}
              </dl>
            </TiltCard>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

function WhyApp({ study, n }) {
  const w = study.whyApp
  return (
    <section className="overflow-hidden py-24 md:py-36">
      <div className="px-5 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Eyebrow index={n}>{w.label ?? 'the platform'}</Eyebrow>
        </div>
      </div>
      <div className="px-5 md:px-8">
        <div className="mx-auto mt-12 max-w-6xl">
          <ScrollWords
            text={w.body}
            highlight={w.highlight ?? ['mobile', 'app']}
            className="max-w-4xl font-display text-[clamp(1.6rem,3.2vw,2.8rem)] leading-[1.2]"
          />
        </div>
      </div>
    </section>
  )
}

/* ============================== design ============================== */

function Flow({ study, n }) {
  const f = study.flow
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <section className="bg-ink-2 px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <Eyebrow index={n}>the flow</Eyebrow>
          <RevealWords text={f.heading} className="mt-6 font-display text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1]" />
          <FadeUp delay={0.2}>
            <p className="mt-6 max-w-sm text-white/75">{f.sub}</p>
          </FadeUp>
        </div>
        <ol ref={ref} className="relative pl-10 md:pl-14">
          <span aria-hidden className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10 md:left-[15px]" />
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top md:left-[15px]"
            style={{ scaleY: line, background: study.tint }}
          />
          {f.steps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative pb-16 last:pb-0"
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease: EASE_OUT }}
            >
                <span
                  className="absolute -left-10 top-1 grid size-6 place-items-center rounded-full border text-[10px] tabular-nums md:-left-14 md:size-8 md:text-xs"
                  style={{ borderColor: study.tint, background: '#121212', color: study.tint }}
                >
                  {i + 1}
                </span>
                <h3 className="font-display text-3xl md:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/70">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function System({ study, n }) {
  const s = study.system
  return (
    <Section index={n} label="design system" heading={s.heading} sub={s.sub}>
      <div className="mt-14 grid gap-4 lg:grid-cols-2">
        <FadeUp className="h-full">
          <div className="h-full rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-white/50">typeface</p>
                <p className="mt-2 text-5xl font-semibold tracking-tight" style={{ fontFamily: s.font.family }}>
                  {s.font.name}
                </p>
              </div>
              <span className="text-7xl font-bold leading-none" style={{ fontFamily: s.font.family, color: study.tint }}>
                Aa
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">{s.font.note}</p>
            <div className="mt-10 flex items-end justify-between gap-2 border-t border-white/10 pt-6" style={{ fontFamily: s.font.family }}>
              {s.scale.map((px, i) => (
                <motion.span
                  key={px}
                  className="font-medium"
                  style={{ fontSize: px * 1.6 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
                >
                  {px}px
                </motion.span>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2" style={{ fontFamily: s.font.bodyFamily ?? s.font.family }}>
              {s.weights.map((w, i) => (
                <span key={w.label} className="rounded-xl px-3 py-3 text-center text-sm text-white" style={{ background: study.brand, fontWeight: w.weight }}>
                  {w.label}
                </span>
              ))}
            </div>
          </div>
        </FadeUp>
        <FadeUp delay={0.1} className="h-full">
          <div className="h-full rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-10">
            <p className="text-[11px] uppercase tracking-[0.25em] text-white/50">colour</p>
            <motion.ul
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            >
              {s.colors.map((c) => (
                <motion.li
                  key={c.hex + c.name}
                  className="group"
                  variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE_OUT } } }}
                >
                  <span
                    className="block aspect-square rounded-2xl border border-white/10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-3deg]"
                    style={{ background: c.hex }}
                  />
                  <span className="mt-2 block text-sm text-white">{c.name}</span>
                  <span className="block text-[11px] uppercase tracking-[0.15em] text-white/50">
                    {c.group} · {c.hex}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {s.principles.map((p) => (
                <span key={p} className="rounded-full border border-white/15 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </Section>
  )
}

function Screens({ study, n }) {
  const s = study.screens
  if (study.device === 'desktop') return <DesktopScreens study={study} n={n} />
  return (
    <Section index={n} label="final designs" heading={s.heading} sub={s.sub} className="bg-ink-2">
      <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-6">
        {s.items.map((item, i) => (
          <FadeUp key={item.image} delay={i * 0.12} amount={0.2}>
            <figure className="group">
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-ink-3 px-10 pt-10">
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-2/3 opacity-50 blur-2xl transition-opacity duration-700 group-hover:opacity-90"
                  style={{ background: `radial-gradient(ellipse at bottom, ${study.tint}88, transparent 70%)` }}
                />
                <img
                  src={img(item.image)}
                  alt={`${study.title} — ${item.title} screen`}
                  style={phoneClip(item.image)}
                  loading="lazy"
                  className="relative mx-auto w-full max-w-[260px] translate-y-6 drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                />
              </div>
              <figcaption className="mt-6">
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{item.body}</p>
              </figcaption>
            </figure>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

/** Desktop screens: a browser window per page; the full-length page scrolls inside it on hover. */
function BrowserShot({ study, item, tall }) {
  return (
    <figure className="group">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
        <div className="flex h-9 items-center gap-1.5 border-b border-white/10 px-4">
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-4 h-5 flex-1 rounded-md bg-white/5 px-3 text-[11px] leading-5 text-white/40">{study.domain}{item.path ?? ''}</span>
        </div>
        <div className={clsx('relative overflow-hidden', tall ? 'aspect-[16/10]' : 'aspect-[16/11]')}>
          <img
            src={img(item.image)}
            alt={`${study.title} — ${item.title} page`}
            loading="lazy"
            className="scroll-shot absolute inset-x-0 top-0 w-full"
            style={{ transitionDuration: item.scroll ? `${item.scroll}s` : '4s' }}
            onLoad={(e) => {
              const el = e.currentTarget
              el.parentElement.style.setProperty('--frame', `${el.parentElement.clientHeight}px`)
            }}
          />
        </div>
      </div>
      <figcaption className="mt-5 flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
        <h3 className="shrink-0 font-display text-2xl">{item.title}</h3>
        <p className="leading-relaxed text-white/65">{item.body}</p>
      </figcaption>
    </figure>
  )
}

function DesktopScreens({ study, n }) {
  const s = study.screens
  const [lead, ...rest] = s.items
  return (
    <Section index={n} label="final designs" heading={s.heading} sub={s.sub} className="bg-ink-2">
      <FadeUp className="mt-16" amount={0.15}>
        <BrowserShot study={study} item={lead} tall />
      </FadeUp>
      <p className="mt-10 text-xs uppercase tracking-[0.3em] text-white/45">hover a page to scroll it</p>
      <div className="mt-6 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {rest.map((item, i) => (
          <FadeUp key={item.image} delay={(i % 2) * 0.1} amount={0.15}>
            <BrowserShot study={study} item={item} />
          </FadeUp>
        ))}
      </div>
      {s.supporting && (
        <>
          <h3 className="mt-24 font-display text-3xl md:text-4xl">{s.supporting.heading}</h3>
          <p className="mt-3 max-w-xl text-white/65">{s.supporting.sub}</p>
          <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
            {s.supporting.items.map((item, i) => (
              <FadeUp key={item.image} delay={(i % 2) * 0.1} amount={0.15}>
                <BrowserShot study={study} item={item} />
              </FadeUp>
            ))}
          </div>
        </>
      )}
    </Section>
  )
}

/** Secondary research laid out as a timeline (e.g. the legal landscape). */
function Landscape({ study, n }) {
  const l = study.landscape
  return (
    <Section index={n} label={l.label} heading={l.heading} sub={l.sub} className="bg-ink-2">
      <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-white/15 md:block" />
        {l.items.map((it, i) => (
          <motion.li
            key={it.year}
            className="relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: i * 0.1 }}
          >
            <span className="relative grid size-11 place-items-center rounded-full border text-xs tabular-nums" style={{ borderColor: study.tint, color: study.tint, background: '#121212' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="mt-6 font-display text-5xl leading-none" style={{ color: study.tint }}>
              {it.year}
            </p>
            <h3 className="mt-4 font-display text-2xl">{it.title}</h3>
            <p className="mt-2 leading-relaxed text-white/70">{it.body}</p>
          </motion.li>
        ))}
      </ol>
      {l.note && <p className="mt-14 max-w-3xl border-t border-white/10 pt-6 text-sm text-white/50">{l.note}</p>}
    </Section>
  )
}

/** Business model canvas in its classic nine-block arrangement. */
function Canvas({ study, n }) {
  const c = study.canvas
  const block = (key, cls) => {
    const b = c.blocks[key]
    return (
      <div className={clsx('rounded-3xl border border-white/10 bg-ink-3 p-5 md:p-6', cls)}>
        <p className="text-[11px] uppercase tracking-[0.25em]" style={{ color: study.tint }}>
          {b.title}
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/75">
          {b.items.map((t) => (
            <li key={t} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-white/40" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return (
    <Section index={n} label="business model" heading={c.heading} sub={c.sub}>
      <FadeUp amount={0.1} className="mt-14 grid gap-3 md:grid-cols-10">
        {block('partners', 'md:col-span-2 md:row-span-2')}
        {block('activities', 'md:col-span-2')}
        {block('value', 'md:col-span-2 md:row-span-2')}
        {block('relations', 'md:col-span-2')}
        {block('segments', 'md:col-span-2 md:row-span-2')}
        {block('resources', 'md:col-span-2')}
        {block('channels', 'md:col-span-2')}
        {block('costs', 'md:col-span-5')}
        {block('revenue', 'md:col-span-5')}
      </FadeUp>
    </Section>
  )
}

/* ============================== heuristic audit ============================== */

const HEURISTICS = [
  'visibility of system status',
  'match with the real world',
  'user control and freedom',
  'consistency and standards',
  'error prevention',
  'recognition over recall',
  'flexibility and efficiency',
  'minimalist design',
  'recovering from errors',
  'help and documentation',
]

function Audit({ study, n }) {
  const a = study.audit
  return (
    <Section index={n} label="heuristic review" heading={a.heading} sub={a.sub} className="bg-ink-2">
      <ul className="mt-14 border-b border-white/10">
        {a.items.map((it, i) => (
          <motion.li
            key={it.title}
            className="grid gap-4 border-t border-white/10 py-7 md:grid-cols-[120px_1.1fr_1fr_220px] md:items-start md:gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: (i % 3) * 0.05 }}
          >
            <div>
              <div className="flex gap-1" aria-label={`severity ${it.severity} of 4`}>
                {[1, 2, 3, 4].map((k) => (
                  <motion.span
                    key={k}
                    className="h-2 w-6 origin-left rounded-full"
                    style={{ background: k <= it.severity ? study.tint : 'rgba(255,255,255,0.12)' }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.2 + k * 0.08 }}
                  />
                ))}
              </div>
              <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/50">severity {it.severity}/4</p>
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl">{it.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{it.body}</p>
            </div>
            <p className="leading-relaxed text-white">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.25em] text-white/45">design change</span>
              {it.change}
            </p>
            <div className="flex flex-wrap gap-1.5 md:justify-end">
              {it.heuristics.map((h) => (
                <span
                  key={h}
                  title={HEURISTICS[h - 1]}
                  className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] tabular-nums text-white/75"
                >
                  h{h} · {HEURISTICS[h - 1]}
                </span>
              ))}
            </div>
          </motion.li>
        ))}
      </ul>
      {a.note && <p className="mt-10 max-w-3xl text-sm text-white/50">{a.note}</p>}
    </Section>
  )
}

/* ============================== before & after ============================== */

const shotStyle = { borderRadius: '9% / 4.2%' }

function Shot({ src, label, alt, dim }) {
  return (
    <figure className="shrink-0">
      <p className={clsx('mb-3 text-[11px] uppercase tracking-[0.25em]', dim ? 'text-white/45' : 'text-white/80')}>{label}</p>
      <img
        src={img(src)}
        alt={alt}
        loading="lazy"
        style={shotStyle}
        className={clsx('h-[340px] w-auto border border-white/10 shadow-[0_30px_40px_-20px_rgba(0,0,0,0.7)] md:h-[440px]', dim && 'opacity-80 grayscale-[35%]')}
      />
    </figure>
  )
}

function Compare({ study, n }) {
  const c = study.compare
  return (
    <Section index={n} label="before & after" heading={c.heading} sub={c.sub}>
      <div className="mt-16 space-y-24 md:space-y-32">
        {c.items.map((it, i) => (
          <FadeUp key={it.title} amount={0.15}>
            <article className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
              <div className="-mx-5 flex items-end gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
                <Shot src={it.before} label="before · v4.1.2" alt={`${it.title} — original app`} dim />
                <span aria-hidden className="mb-[170px] hidden shrink-0 text-2xl text-white/40 md:mb-[210px] md:block">→</span>
                {it.after.map((src, k) => (
                  <Shot key={src} src={src} label={k === 0 ? 'after · redesign' : ' '} alt={`${it.title} — redesign`} />
                ))}
              </div>
              <div className="self-center">
                <span className="font-display text-5xl tabular-nums text-white/25">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{it.title}</h3>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {[
                    ['before', it.was, '#e0766b'],
                    ['after', it.now, study.tint],
                  ].map(([k, list, color]) => (
                    <div key={k}>
                      <p className="text-[11px] uppercase tracking-[0.25em] text-white/50">{k}</p>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/80">
                        {list.map((t) => (
                          <li key={t} className="flex gap-3">
                            <span className="mt-[7px] size-1.5 shrink-0 rounded-full" style={{ background: color }} />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

/* ============================== cognitive walkthrough ============================== */

const MARK = {
  pass: { sym: '✓', label: 'yes', bg: 'rgba(143,214,160,0.16)', fg: '#9fdcb0' },
  risk: { sym: '?', label: 'at risk', bg: 'rgba(244,210,122,0.16)', fg: '#f4d27a' },
  fail: { sym: '✕', label: 'no', bg: 'rgba(224,118,107,0.18)', fg: '#ef8a7f' },
}

function Marks({ marks, questions }) {
  return (
    <div className="flex gap-1.5">
      {marks.map((m, i) => (
        <span
          key={i}
          title={`${questions[i].short}: ${MARK[m].label}`}
          aria-label={`${questions[i].short}: ${MARK[m].label}`}
          className="grid size-7 place-items-center rounded-full text-xs font-bold"
          style={{ background: MARK[m].bg, color: MARK[m].fg }}
        >
          {MARK[m].sym}
        </span>
      ))}
    </div>
  )
}

const countPass = (steps, side) => steps.reduce((t, s) => t + s[side].marks.filter((m) => m === 'pass').length, 0)

function Walkthrough({ study, n }) {
  const w = study.walkthrough
  const [active, setActive] = useState(0)
  const task = w.tasks[active]
  const all = w.tasks.flatMap((t) => t.steps)
  const checks = all.length * w.questions.length
  const totals = [
    ['original app', countPass(all, 'old')],
    ['redesign', countPass(all, 'new')],
  ]

  return (
    <Section index={n} label="cognitive walkthrough" heading={w.heading} sub={w.sub} className="bg-ink-2">
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <FadeUp className="h-full">
          <div className="h-full rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.25em]" style={{ color: study.tint }}>
              the user
            </p>
            <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">{w.persona}</p>
          </div>
        </FadeUp>
        <FadeUp delay={0.1} className="h-full">
          <ol className="grid h-full gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {w.questions.map((q, i) => (
              <li key={q.short} className="bg-ink-3 p-5 md:p-6">
                <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                  q{i + 1} · {q.short}
                </span>
                <p className="mt-2 leading-snug text-white">{q.text}</p>
              </li>
            ))}
          </ol>
        </FadeUp>
      </div>

      <FadeUp className="mt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {totals.map(([label, v], i) => (
            <div key={label} className="flex items-end justify-between gap-6 rounded-3xl border border-white/10 bg-ink-3 p-6 md:p-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-white/50">{label}</p>
                <p className="mt-2 text-sm text-white/70">checks answered “yes” across all {all.length} steps</p>
              </div>
              <p className="font-display text-5xl leading-none md:text-6xl" style={{ color: i ? study.tint : '#ef8a7f' }}>
                <CountUp value={v} />
                <span className="text-2xl text-white/40">/{checks}</span>
              </p>
            </div>
          ))}
        </div>
      </FadeUp>

      <div className="mt-16 flex flex-wrap gap-2" role="tablist" aria-label="walkthrough tasks">
        {w.tasks.map((t, i) => (
          <button
            key={t.title}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={clsx(
              'rounded-full border px-5 py-2.5 text-sm transition-colors duration-300',
              i === active ? 'border-white bg-white text-black' : 'border-white/15 text-white/75 hover:border-white/50 hover:text-white',
            )}
          >
            <span className="mr-2 tabular-nums opacity-60">task {i + 1}</span>
            {t.title}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        className="mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <div className="flex items-start gap-4 lg:sticky lg:top-28 lg:self-start">
          {[
            ['before', task.before],
            ['after', task.after],
          ].map(([k, src]) => (
            <figure key={k}>
              <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-white/50">{k}</p>
              <img
                src={img(src)}
                alt={`${task.title} — ${k}`}
                style={shotStyle}
                className={clsx('h-[300px] w-auto border border-white/10 md:h-[400px]', k === 'before' && 'opacity-80 grayscale-[35%]')}
              />
            </figure>
          ))}
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.25em]" style={{ color: study.tint }}>
            task {active + 1} · goal
          </p>
          <p className="mt-2 font-display text-2xl leading-snug md:text-3xl">{task.goal}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/60">
            {Object.entries(MARK).map(([k, m]) => (
              <span key={k} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full text-[10px] font-bold" style={{ background: m.bg, color: m.fg }}>
                  {m.sym}
                </span>
                {m.label}
              </span>
            ))}
            <span className="text-white/40">marks in order: {w.questions.map((q) => q.short).join(' · ')}</span>
          </div>
          <ol className="mt-8 border-b border-white/10">
            {task.steps.map((s, i) => (
              <li key={s.action} className="border-t border-white/10 py-6">
                <h4 className="flex items-baseline gap-3 font-display text-xl md:text-2xl">
                  <span className="text-sm tabular-nums text-white/40">{String(i + 1).padStart(2, '0')}</span>
                  {s.action}
                </h4>
                <div className="mt-4 space-y-4">
                  {[
                    ['before', s.old],
                    ['after', s.new],
                  ].map(([k, side]) => (
                    <div key={k} className="grid gap-2 sm:grid-cols-[64px_auto_1fr] sm:items-center sm:gap-4">
                      <span className="text-[11px] uppercase tracking-[0.25em] text-white/45">{k}</span>
                      <Marks marks={side.marks} questions={w.questions} />
                      <p className="text-sm leading-relaxed text-white/75">{side.note}</p>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-white/60">
            this task: <span className="text-white">{countPass(task.steps, 'old')}</span> → <span style={{ color: study.tint }}>{countPass(task.steps, 'new')}</span> of {task.steps.length * w.questions.length} checks answered “yes”.
          </p>
        </div>
      </motion.div>

      {w.note && <p className="mt-16 max-w-3xl border-t border-white/10 pt-6 text-sm text-white/50">{w.note}</p>}
    </Section>
  )
}

function Reflection({ study, n }) {
  const r = study.reflection
  return (
    <Section index={n} label="reflection" heading={r.heading}>
      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
        <ScrollWords
          text={r.learned}
          highlight={r.highlight ?? ['research', 'consistency']}
          className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.25]"
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {r.next.map((n, i) => (
            <FadeUp key={n.title} delay={(i % 2) * 0.1} className="h-full">
              <li className="h-full rounded-3xl border border-white/10 bg-ink-3 p-6">
                <span className="text-xs uppercase tracking-[0.3em]" style={{ color: study.tint }}>
                  next {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-xl">{n.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{n.body}</p>
              </li>
            </FadeUp>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Outro({ study }) {
  return (
    <section className="grain relative overflow-hidden px-5 py-32 text-center md:px-8 md:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: `radial-gradient(circle, ${study.tint}33, transparent 55%)` }}
      />
      <div className="relative mx-auto max-w-4xl">
        <FlipLetters text={study.links.behance || study.links.figma ? 'see it in full' : 'thanks for reading'} className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.98]" />
        <FadeUp delay={0.3} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {[
            ['behance', study.links.behance],
            ['figma file', study.links.figma],
          ]
            .filter(([, href]) => href)
            .map(([label, href], i) => (
            <Magnetic key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={clsx(
                  'group relative inline-flex items-center gap-3 overflow-hidden rounded-full py-3 pl-7 pr-3 font-medium',
                  i === 0 ? 'bg-white text-black' : 'border border-white/20 text-white',
                )}
              >
                <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
                <RollText text={label} className="relative transition-colors duration-500 group-hover:text-white" />
                <span className="relative grid size-9 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            </Magnetic>
          ))}
        </FadeUp>
        <FadeUp delay={0.5} className="mt-16">
          <a href="#work" className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-white">
            <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" />
            <RollText text="back to all work" />
          </a>
        </FadeUp>
      </div>
    </section>
  )
}

/* ============================== page ============================== */

// Each section renders only when the study has data for it; numbering follows what is shown.
const SECTIONS = [
  ['overview', Overview],
  ['problem', Problem],
  ['goals', Goals],
  ['method', Method],
  ['stakeholders', Stakeholders],
  ['landscape', Landscape],
  ['survey', Survey],
  ['insights', Insights],
  ['archetypes', Archetypes],
  ['canvas', Canvas],
  ['audit', Audit],
  ['whyApp', WhyApp],
  ['flow', Flow],
  ['system', System],
  ['screens', Screens],
  ['compare', Compare],
  ['walkthrough', Walkthrough],
  ['reflection', Reflection],
]

export default function CaseStudy({ study, index, total }) {
  useEffect(() => {
    const prev = document.title
    document.title = `${study.title.replace('’', "'")} — case study · Mehul Dehury`
    return () => {
      document.title = prev
    }
  }, [study])

  return (
    <Fragment>
      <CaseHero study={study} index={index} total={total} />
      {SECTIONS.filter(([key]) => study[key]).map(([key, Comp], i) => (
        <Comp key={key} study={study} n={String(i + 1).padStart(2, '0')} />
      ))}
      <Outro study={study} />
    </Fragment>
  )
}
