import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowDown, ArrowRight, CircleCheck, CircleDashed, TriangleAlert } from 'lucide-react'
import clsx from 'clsx'
import { EASE_OUT, FadeUp, img, phoneClip } from './motion.jsx'

/* The research thread: content lives in research.js, section chrome comes from CaseStudy.jsx. */

const two = (i) => String(i + 1).padStart(2, '0')
const Mono = ({ children, className, style }) => (
  <span className={clsx('font-mono text-[12.5px]', className)} style={style}>
    {children}
  </span>
)
const Status = ({ open, tint }) =>
  open ? (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] text-white/60">
      <CircleDashed aria-hidden className="size-3.5" strokeWidth={1.75} /> still open
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px]" style={{ color: tint }}>
      <CircleCheck aria-hidden className="size-3.5" strokeWidth={1.75} /> answered
    </span>
  )

export function Answers({ study }) {
  const a = study.answers
  return (
    <>
      <ol className="mt-14 border-b border-white/10">
        {a.items.map((it, i) => (
          <li key={it.q} className="border-t border-white/10 py-7 md:py-9">
            <FadeUp>
              <div className="grid gap-3 md:grid-cols-[3rem_1fr_1.4fr] md:gap-8">
                <span className="font-display text-lg" style={{ color: 'var(--tint)' }}>
                  q{i + 1}
                </span>
                <p className="leading-relaxed text-white/65">{it.q}</p>
                <div>
                  <p className="font-display text-xl leading-snug md:text-2xl">{it.a}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <Mono className="text-white/50">from: {it.source}</Mono>
                    {it.open && <Status open />}
                  </p>
                </div>
              </div>
            </FadeUp>
          </li>
        ))}
      </ol>
      <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <FadeUp>
          <h3 className="font-display text-xl">where the answers come from</h3>
          <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {a.sources.map((s) => (
              <div key={s.title}>
                <dt style={{ color: 'var(--tint)' }}>{s.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-white/70">{s.body}</dd>
              </div>
            ))}
          </dl>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h3 className="font-display text-xl">what it can’t tell us</h3>
          <p className="mt-5 text-sm leading-relaxed text-white/70">{a.limits}</p>
        </FadeUp>
      </div>
    </>
  )
}

const MOODS = ['', 'stuck', 'unsure', 'hopeful']

export function JourneyMap({ study }) {
  const j = study.journeyMap
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const phases = j.phases.map((p, i) => ({ ...p, step: study.problem.journey[i].step, pain: study.problem.journey[i].pain }))
  const n = phases.length
  const X = (i) => ((i + 0.5) / n) * 100
  const Y = (m) => 86 - ((m - 1) / 2) * 72
  const line = phases.map((p, i) => (i ? `C ${X(i - 0.5)} ${Y(phases[i - 1].mood)} ${X(i - 0.5)} ${Y(p.mood)} ${X(i)} ${Y(p.mood)}` : `M ${X(0)} ${Y(p.mood)}`)).join(' ')
  const cols = { gridTemplateColumns: `5.5rem repeat(${n}, minmax(0, 1fr))` }
  const Row = ({ label, pick, className }) => (
    <div role="row" className="grid border-t border-white/10" style={cols}>
      <Mono className="py-5 text-white/50">
        <span role="rowheader">{label}</span>
      </Mono>
      {phases.map((p) => (
        <p role="cell" key={p.step} className={clsx('px-3 py-5 text-sm leading-relaxed', className)}>
          {pick(p)}
        </p>
      ))}
    </div>
  )
  return (
    <>
      <FadeUp>
        <p className="mt-12 max-w-3xl leading-relaxed text-white/75 md:text-lg">
          <span className="text-white">{j.persona}</span> {j.scenario}
        </p>
      </FadeUp>

      {/* wide screens: one table with the mood line running through it */}
      <div ref={ref} role="table" aria-label={`journey map: ${j.persona}`} className="mt-10 hidden rounded-2xl border border-white/10 bg-ink-3 px-6 pb-2 lg:block">
        <div role="row" className="grid" style={cols}>
          <span role="columnheader" className="sr-only">row</span>
          <span aria-hidden />
          {phases.map((p, i) => (
            <p role="columnheader" key={p.step} className="px-3 py-6 font-display text-lg leading-tight">
              <Mono className="mb-1 block" style={{ color: 'var(--tint)' }}>
                {two(i)}
              </Mono>
              {p.step}
            </p>
          ))}
        </div>
        <div role="row" className="grid border-t border-white/10" style={cols}>
          <div className="flex h-44 flex-col justify-between py-4">
            <Mono className="text-white/50">hopeful</Mono>
            <Mono className="text-white/50">stuck</Mono>
          </div>
          <div className="relative h-44" style={{ gridColumn: `2 / span ${n}` }}>
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
              <motion.path
                d={line}
                fill="none"
                stroke="var(--tint)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1, ease: EASE_OUT }}
              />
            </svg>
            {phases.map((p, i) => (
              <span
                role="cell"
                key={p.step}
                className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-ink-3"
                style={{ left: `${X(i)}%`, top: `${Y(p.mood)}%`, background: study.tint }}
              >
                <span className="sr-only">{MOODS[p.mood]}</span>
              </span>
            ))}
          </div>
        </div>
        <Row label="doing" pick={(p) => p.doing} className="text-white/85" />
        <Row label="in the way" pick={(p) => p.pain} className="text-white/65" />
        <Row label="opening" pick={(p) => p.opening} className="text-white" />
      </div>

      {/* phones and tablets: the same journey, read downwards */}
      <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:hidden">
        {phases.map((p, i) => (
          <li key={p.step} className="rounded-xl border border-white/10 bg-ink-3 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-xl">
                <Mono className="mr-2" style={{ color: 'var(--tint)' }}>
                  {two(i)}
                </Mono>
                {p.step}
              </h3>
              <span className="flex shrink-0 items-center gap-2 text-[13px] text-white/60">
                <span aria-hidden className="flex gap-1">
                  {[1, 2, 3].map((d) => (
                    <span key={d} className="size-1.5 rounded-full" style={{ background: d <= p.mood ? study.tint : 'rgba(255,255,255,0.18)' }} />
                  ))}
                </span>
                {MOODS[p.mood]}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/85">{p.doing}</p>
            <p className="mt-1 text-sm leading-relaxed text-white/60">{p.pain}</p>
            <p className="mt-3 flex gap-2 text-sm leading-relaxed text-white">
              <ArrowRight aria-hidden className="mt-1 size-3.5 shrink-0" style={{ color: 'var(--tint)' }} />
              {p.opening}
            </p>
          </li>
        ))}
      </ol>
      <FadeUp>
        <p className="mt-10 max-w-3xl font-display text-xl leading-snug md:text-2xl">{j.takeaway}</p>
        <p className="mt-4 text-sm text-white/50">the mood line is my reading of the research, not a measured score.</p>
      </FadeUp>
    </>
  )
}

export function Tension({ study }) {
  const t = study.tension
  const End = ({ side, right }) => (
    <div className={clsx(right && 'text-right')}>
      <h3 className="font-display text-xl md:text-3xl">{side.title}</h3>
      <p className={clsx('mt-2 max-w-[17rem] text-sm leading-relaxed text-white/70 md:text-base', right && 'ml-auto')}>{side.body}</p>
      <Mono className="mt-3 block" style={{ color: 'var(--tint)' }}>
        {side.who}
      </Mono>
    </div>
  )
  return (
    <>
      <FadeUp>
        <p className="mt-10 max-w-3xl leading-relaxed text-white/80 md:text-lg">{t.body}</p>
      </FadeUp>
      <FadeUp>
        <div className="mt-12 rounded-2xl border border-white/10 bg-ink-3 p-5 md:p-12">
          <p className="mx-auto w-fit rounded-xl px-5 py-3 text-center font-display text-lg text-black md:text-2xl" style={{ background: 'var(--tint)' }}>
            {t.answer}
          </p>
          <span aria-hidden className="mx-auto block h-10 w-px" style={{ background: study.tint }} />
          <div aria-hidden className="relative h-px bg-white/35">
            <span className="absolute -left-px -top-1 size-2 rounded-full bg-white" />
            <span className="absolute -right-px -top-1 size-2 rounded-full bg-white" />
            <span className="absolute left-1/2 top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: study.tint }} />
          </div>
          <div className="mt-7 grid grid-cols-2 gap-5">
            <End side={t.left} />
            <End side={t.right} right />
          </div>
        </div>
      </FadeUp>
      <FadeUp>
        <p className="mt-8 max-w-3xl leading-relaxed text-white md:text-lg">{t.resolve}</p>
      </FadeUp>
    </>
  )
}

export function Pains({ study }) {
  return (
    <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
      {study.pains.items.map((p, i) => (
        <li key={p.title}>
          <FadeUp delay={i * 0.1}>
            <div className="border-t-2 pt-6" style={{ borderColor: study.tint }}>
              <span className="flex items-center gap-2" style={{ color: 'var(--tint)' }}>
                <TriangleAlert aria-hidden className="size-4" strokeWidth={1.75} />
                <Mono>p{i + 1}</Mono>
              </span>
              <h3 className="mt-4 font-display text-2xl leading-tight md:text-3xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{p.body}</p>
            </div>
          </FadeUp>
        </li>
      ))}
    </ol>
  )
}

export function Principles({ study }) {
  const p = study.principles
  const causes = [
    ...study.pains.items.map((x, i) => ({ id: `p${i + 1}`, kind: 'pain point', title: x.title })),
    ...p.insights.map((x, i) => ({ id: `i${i + 1}`, kind: 'finding', title: x.title })),
  ]
  const ly = (id) => ((causes.findIndex((c) => c.id === id) + 0.5) / causes.length) * 100
  const ry = (i) => ((i + 0.5) / p.items.length) * 100
  const titleOf = (id) => causes.find((c) => c.id === id).title
  return (
    <div className="mt-14 lg:grid lg:h-[40rem] lg:grid-cols-[1fr_7rem_1.35fr]">
      <ul className="hidden grid-rows-5 lg:grid">
        {causes.map((c) => (
          <li key={c.id} className="flex py-2">
            <div className={clsx('flex w-full flex-col justify-center rounded-xl border px-5', c.id[0] === 'p' ? 'border-white/10 bg-ink-3' : 'border-dashed border-white/25 bg-ink-2')}>
              <Mono className="text-white/50">
                {c.id} · {c.kind}
              </Mono>
              <p className="mt-1 leading-snug">{c.title}</p>
            </div>
          </li>
        ))}
      </ul>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden size-full lg:block">
        {p.items.flatMap((it, i) =>
          it.from.map((id) => (
            <path key={id + i} d={`M 0 ${ly(id)} C 50 ${ly(id)} 50 ${ry(i)} 100 ${ry(i)}`} fill="none" stroke="var(--tint)" strokeOpacity="0.75" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          )),
        )}
      </svg>
      <ol className="grid gap-3 lg:grid-rows-4 lg:gap-0">
        {p.items.map((it, i) => (
          <li key={it.title} className="flex lg:py-2">
            <div className="flex w-full flex-col justify-center rounded-xl p-5 lg:px-7" style={{ background: `color-mix(in srgb, ${study.tint} 13%, var(--color-ink-3))` }}>
              <h3 className="font-display text-2xl">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80 md:text-base">{it.body}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-white/60 lg:sr-only">answers: {it.from.map(titleOf).join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Coverage({ study, onJump, labelOf }) {
  const c = study.coverage
  return (
    <ul className="mt-14 border-b border-white/10">
      {c.items.map((it) => (
        <li key={it.ask} className="grid gap-3 border-t border-white/10 py-6 md:grid-cols-[1fr_1.6fr_10rem] md:gap-8 md:py-7">
          <h3 className="font-display text-xl leading-snug md:text-2xl">
            <span className="sr-only">{c.ask}: </span>
            {it.ask}
          </h3>
          <p className="leading-relaxed text-white/75">{it.answer}</p>
          <div className="flex items-start justify-between gap-3 md:flex-col md:items-end">
            <Status open={it.open} tint="var(--tint)" />
            {study[it.key] && (
              <button
                type="button"
                onClick={() => onJump(it.key)}
                className="inline-flex items-center gap-1 text-right text-[13px] text-white/60 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
              >
                {labelOf(it.key)}
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Impact({ study }) {
  return (
    <ul className="mt-14 grid gap-4 md:grid-cols-3">
      {study.impact.items.map((it, i) => (
        <li key={it.who}>
          <FadeUp delay={i * 0.1} className="h-full">
            <div className="flex h-full flex-col rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8">
              <h3 className="text-sm" style={{ color: 'var(--tint)' }}>
                {it.who}
              </h3>
              <p className="mt-5 leading-relaxed text-white/60">
                <span className="sr-only">today: </span>
                {it.from}
              </p>
              <ArrowDown aria-hidden className="my-4 size-5" style={{ color: 'var(--tint)' }} strokeWidth={1.75} />
              <p className="font-display text-xl leading-snug md:text-2xl">
                <span className="sr-only">with the design: </span>
                {it.to}
              </p>
            </div>
          </FadeUp>
        </li>
      ))}
    </ul>
  )
}

/** Working boards and sketches from the project, each opening full size in a new tab. */
export function Boards({ study, boardKey }) {
  const b = study[boardKey]
  const cols = { 1: '', 2: 'md:grid-cols-2', 4: 'grid-cols-2 md:grid-cols-4' }[b.cols ?? 2]
  return (
    <ul className={clsx('mt-14 grid gap-4 md:gap-5', cols)}>
      {b.items.map((it, i) => (
        <li key={it.image} className={clsx(it.wide && 'md:col-span-2')}>
          <FadeUp delay={(i % 4) * 0.06} className="h-full">
            <figure className="flex h-full flex-col">
              <a
                href={img(it.image)}
                target="_blank"
                rel="noreferrer"
                data-cursor="view"
                data-cursor-label="open"
                className={clsx(
                  'group block overflow-hidden rounded-xl border border-white/10',
                  b.phone ? 'bg-ink-3 px-4 py-6 md:px-6 md:py-8' : 'bg-white',
                )}
              >
                <img
                  src={img(it.image)}
                  alt={it.caption}
                  loading="lazy"
                  decoding="async"
                  style={b.phone ? phoneClip(it.image) : undefined}
                  className={clsx(
                    'w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]',
                    b.phone && 'mx-auto max-w-[220px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]',
                  )}
                />
              </a>
              <figcaption className="mt-4 flex gap-3 text-sm leading-relaxed text-white/70">
                <Mono className="pt-0.5" style={{ color: 'var(--tint)' }}>
                  {two(i)}
                </Mono>
                <span>{it.caption}</span>
              </figcaption>
            </figure>
          </FadeUp>
        </li>
      ))}
    </ul>
  )
}

/** Existing products reviewed: what each does well and what gets in the way. */
export function Existing({ study }) {
  return (
    <ol className="mt-14 space-y-16 md:space-y-20">
      {study.existing.items.map((it, i) => (
        <li key={it.name} className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[1fr_1.5fr] md:gap-12">
          <FadeUp>
            <Mono style={{ color: 'var(--tint)' }}>
              {two(i)} · {it.kind}
            </Mono>
            <h3 className="mt-3 font-display text-3xl md:text-4xl">{it.name}</h3>
            <dl className="mt-6 space-y-5 text-sm leading-relaxed">
              {[
                ['works', it.good, CircleCheck],
                ['gets in the way', it.bad, TriangleAlert],
              ].map(
                ([k, list, I]) =>
                  list.length > 0 && (
                    <div key={k}>
                      <dt className="flex items-center gap-1.5 text-white/55">
                        <I aria-hidden className="size-3.5" strokeWidth={1.75} style={{ color: 'var(--tint)' }} />
                        {k}
                      </dt>
                      {list.map((x) => (
                        <dd key={x} className="mt-1.5 text-white/80">
                          {x}
                        </dd>
                      ))}
                    </div>
                  ),
              )}
            </dl>
          </FadeUp>
          {it.images.length > 0 ? (
            <div className={clsx('grid gap-3', it.images.length > 1 && 'sm:grid-cols-2')}>
              {it.images.map((src) => (
                <FadeUp key={src} delay={0.1}>
                  <a href={img(src)} target="_blank" rel="noreferrer" data-cursor="view" data-cursor-label="open" className="block overflow-hidden rounded-xl border border-white/10 bg-white">
                    <img src={img(src)} alt={`${it.name} — screenshot`} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-top" />
                  </a>
                </FadeUp>
              ))}
            </div>
          ) : (
            <FadeUp delay={0.1}>
              <p className="grid min-h-[8rem] place-items-center rounded-xl border border-dashed border-white/20 p-6 text-center text-sm text-white/55">{it.empty}</p>
            </FadeUp>
          )}
        </li>
      ))}
    </ol>
  )
}

/** A short numbered list of considerations. */
export function Notes({ study, noteKey }) {
  return (
    <ol className="mt-14 grid gap-4 md:grid-cols-3">
      {study[noteKey].items.map((it, i) => (
        <li key={it.title}>
          <FadeUp delay={i * 0.1} className="h-full">
            <div className="h-full rounded-xl border border-white/10 bg-ink-3 p-6 md:p-8">
              <span className="font-display text-5xl leading-none" style={{ color: 'var(--tint)' }}>
                {two(i)}
              </span>
              <h3 className="mt-8 font-display text-2xl">{it.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{it.body}</p>
            </div>
          </FadeUp>
        </li>
      ))}
    </ol>
  )
}
