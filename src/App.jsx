import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUp, ArrowUpRight, PenTool, Rocket, SearchCheck, Sparkles } from 'lucide-react'
import clsx from 'clsx'
import * as C from './content.js'
import {
  Cursor,
  EASE_IN_OUT,
  EASE_OUT,
  Eyebrow,
  FadeUp,
  FlipLetters,
  Magnetic,
  Preloader,
  ReadyContext,
  RevealWords,
  RollText,
  ScrollProgress,
  ScrollWords,
  SmoothScroll,
  TiltCard,
  VelocityMarquee,
  img,
  phoneClip,
  jumpTo,
  rand,
  scrollToTarget,
  useReady,
} from './motion.jsx'
import CaseStudy from './CaseStudy.jsx'
import { caseStudies } from './caseStudies.js'

/* ============================== header ============================== */

function Header({ onCase }) {
  const ready = useReady()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 240)
    setScrolled(v > 40)
  })

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-8 md:pt-5"
      initial={{ y: -120, opacity: 0 }}
      animate={ready ? { y: hidden ? -120 : 0, opacity: 1 } : { y: -120, opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: ready && !scrolled ? 0.9 : 0 }}
    >
      <div
        className={clsx(
          'mx-auto flex max-w-6xl items-center justify-between rounded-full border py-2 pl-5 pr-2 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled ? 'border-white/10 bg-black/55 backdrop-blur-xl' : 'border-transparent bg-transparent',
        )}
      >
        <a
          href="#top"
          aria-label="Mehul Dehury — back to top"
          className="font-logo text-2xl leading-none"
          onClick={(e) => {
            if (onCase) return
            e.preventDefault()
            scrollToTarget(0)
          }}
        >
          <motion.span className="inline-block" whileHover={{ rotate: -10, scale: 1.12 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }}>
            MD
          </motion.span>
        </a>
        <nav aria-label="Sections" className="hidden items-center md:flex" onPointerLeave={() => setHovered(null)}>
          {C.nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-white"
              onPointerEnter={() => setHovered(i)}
              onClick={(e) => {
                if (onCase) return
                e.preventDefault()
                scrollToTarget(item.href)
              }}
            >
              {hovered === i && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
              <RollText text={item.label} className="relative" />
            </a>
          ))}
        </nav>
        <Magnetic strength={0.25}>
          <a
            href={C.links.getInTouch}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-medium text-black"
          >
            <RollText text="Get In Touch" />
            <span className="grid size-7 place-items-center rounded-full bg-black text-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>
        </Magnetic>
      </div>
    </motion.header>
  )
}

/* ============================== hero ============================== */

// The glow, ember particles and pointer light are anchored on the sun in the new sky photo.
const SUN = { x: 36, y: 42 }

function Hero() {
  const ready = useReady()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -180])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const shade = useTransform(scrollYProgress, [0, 1], [0.45, 0.9])

  const lx = useMotionValue(SUN.x)
  const ly = useMotionValue(SUN.y)
  const light = useMotionTemplate`radial-gradient(560px circle at ${useSpring(lx, { stiffness: 50, damping: 18 })}% ${useSpring(ly, {
    stiffness: 50,
    damping: 18,
  })}%, rgba(246,165,58,0.18), transparent 62%)`

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative h-[100svh] min-h-[620px] overflow-hidden bg-ink"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        lx.set(((e.clientX - r.left) / r.width) * 100)
        ly.set(((e.clientY - r.top) / r.height) * 100)
      }}
      onPointerLeave={() => {
        lx.set(SUN.x)
        ly.set(SUN.y)
      }}
    >
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <motion.img
          src={img('hero-sky.jpg')}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover"
          style={{ objectPosition: `${SUN.x}% 11%` }}
          initial={{ scale: 1.35, opacity: 0, filter: 'blur(14px)' }}
          animate={ready ? { scale: 1, opacity: 1, filter: 'blur(0px)' } : undefined}
          transition={{ duration: 2.4, ease: EASE_OUT }}
        />
      </motion.div>
      <motion.div className="absolute inset-0 bg-black" style={{ opacity: shade }} />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: `${SUN.x}%`,
          top: `${SUN.y}%`,
          background: 'radial-gradient(circle, rgba(246,165,58,0.30) 0%, rgba(246,165,58,0.08) 22%, transparent 55%)',
        }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: [0.55, 1, 0.7, 0.95, 0.5, 1, 0.82, 0.9] } : { opacity: 0 }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
      />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: light }} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {Array.from({ length: 18 }).map((_, i) => {
          const left = SUN.x - 22 + rand(i, 1) * 40
          const top = SUN.y - 10 + rand(i, 2) * 50
          const size = 1.5 + rand(i, 3) * 3
          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-lamp"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, filter: 'blur(0.5px)' }}
              animate={{ y: [0, -60 - rand(i, 4) * 80], x: [0, (rand(i, 5) - 0.5) * 50], opacity: [0, 0.9, 0] }}
              transition={{ duration: 5 + rand(i, 6) * 6, repeat: Infinity, delay: rand(i, 7) * 5, ease: 'easeInOut' }}
            />
          )
        })}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-16 md:px-8 md:pb-20"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/75"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
        >
          <motion.span
            className="h-px w-12 origin-left bg-lamp"
            initial={{ scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : undefined}
            transition={{ duration: 1, ease: EASE_IN_OUT, delay: 0.3 }}
          />
          {C.hero.eyebrow}
        </motion.p>
        <RevealWords
          as="h1"
          text={C.hero.headline}
          play={ready}
          delay={0.35}
          stagger={0.05}
          highlight={C.hero.highlight}
          className="max-w-5xl font-display text-[clamp(2.4rem,6.4vw,5.9rem)] leading-[1.02] tracking-[-0.015em]"
        />
        <motion.div
          className="mt-12 flex items-end justify-between"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.3 }}
        >
          <div className="flex items-center gap-4 text-sm text-white/70">
            <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/30">
              <motion.span
                className="mt-2 size-1.5 rounded-full bg-white"
                animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            scroll to explore
          </div>
          <button
            type="button"
            aria-label="Scroll to introduction"
            onClick={() => scrollToTarget('#intro')}
            className="group relative grid size-28 place-items-center md:size-32"
          >
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 size-full text-white/75"
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            >
              <defs>
                <path id="circle-path" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fontSize="9.2" letterSpacing="3.6" fill="currentColor" className="uppercase">
                <textPath href="#circle-path">scroll • explore • design • scroll •</textPath>
              </text>
            </motion.svg>
            <span className="grid size-12 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:scale-110">
              <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ============================== approach ============================== */

function Approach() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.45'] })
  const leftX = useTransform(scrollYProgress, [0, 1], ['-95%', '-30%'])
  const rightX = useTransform(scrollYProgress, [0, 1], ['95%', '30%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [-25, 0])
  const coreOpacity = useTransform(scrollYProgress, [0.7, 1], [0, 1])
  const coreScale = useTransform(scrollYProgress, [0.7, 1], [0.4, 1])
  const labelOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1])

  return (
    <section id="intro" className="relative overflow-hidden px-5 pb-28 pt-28 md:px-8 md:pb-40 md:pt-40">
      <div className="mx-auto max-w-5xl text-center">
        <Eyebrow className="justify-center" index="01">
          the approach
        </Eyebrow>
        <ScrollWords
          text={C.approach.text}
          highlight={['intersection']}
          className="mt-10 font-display text-[clamp(2.2rem,5.6vw,4.8rem)] leading-[1.08]"
        />
      </div>
      <div ref={ref} className="relative mx-auto mt-20 h-[clamp(220px,34vw,400px)] max-w-5xl md:mt-28">
        {[
          { x: leftX, label: C.approach.left, side: 'left' },
          { x: rightX, label: C.approach.right, side: 'right' },
        ].map((c) => (
          <motion.div
            key={c.side}
            className="absolute left-1/2 top-0 aspect-square h-full -translate-x-1/2 rounded-full border border-white/20 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.07),rgba(255,255,255,0.015)_70%)] mix-blend-screen"
            style={{ x: c.x, rotate }}
          >
            <motion.span
              className={clsx(
                'absolute top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.3em] text-white/75 md:text-xs',
                c.side === 'left' ? 'left-[12%]' : 'right-[12%] text-right',
              )}
              style={{ opacity: labelOpacity }}
            >
              {c.label.split(' ').map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </motion.span>
          </motion.div>
        ))}
        <motion.div
          aria-hidden
          className="absolute left-1/2 top-1/2 grid aspect-square h-[46%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
          style={{ opacity: coreOpacity, scale: coreScale }}
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(246,165,58,0.55),rgba(224,48,36,0.25)_45%,transparent_70%)] blur-xl" />
          <motion.span
            className="relative size-3 rounded-full bg-lamp shadow-[0_0_30px_8px_rgba(246,165,58,0.6)]"
            animate={{ scale: [1, 1.6, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <motion.span
          className="absolute left-1/2 top-[calc(50%+2.25rem)] -translate-x-1/2 font-display text-lg italic text-lamp md:text-2xl"
          style={{ opacity: coreOpacity }}
        >
          design
        </motion.span>
      </div>
    </section>
  )
}

/* ============================== clients ============================== */

function LogoTile({ logo }) {
  return (
    <div className="group mx-2 grid h-[110px] w-[160px] shrink-0 place-items-center rounded-2xl border border-white/5 bg-ink-3 transition-[border-color,background-color] duration-500 hover:border-white/20 hover:bg-[#1d1d1d] md:mx-3 md:h-[128px] md:w-[190px]">
      {logo.image ? (
        <img
          src={img(logo.image)}
          alt={logo.name}
          loading="lazy"
          style={{ width: logo.width }}
          className="opacity-55 grayscale transition duration-500 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
        />
      ) : (
        <div role="img" aria-label={logo.name} className="text-center opacity-55 transition duration-500 group-hover:scale-110 group-hover:opacity-100">
          <div className="text-2xl font-black tracking-[0.18em]">{logo.wordmark}</div>
          <div className="mt-1 text-[9px] uppercase tracking-[0.3em] text-white/75">{logo.sub}</div>
        </div>
      )}
    </div>
  )
}

function Clients() {
  const logos = [...C.clients.logos, ...C.clients.logos, ...C.clients.logos]
  return (
    <section aria-label="Clients" className="relative overflow-hidden pb-28 md:pb-36">
      <RevealWords
        text={C.clients.heading}
        stagger={0.04}
        highlight={['thousands']}
        className="mx-auto max-w-3xl px-5 text-center font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.12]"
      />
      <div className="relative mt-14 md:mt-20">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent md:w-48" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent md:w-48" />
        <VelocityMarquee baseVelocity={-2.2} className="py-2">
          {logos.map((logo, i) => (
            <LogoTile key={`${logo.name}-${i}`} logo={logo} />
          ))}
        </VelocityMarquee>
        <VelocityMarquee baseVelocity={1.6} className="mt-10 md:mt-14">
          {[0, 1, 2].map((n) => (
            <div key={n} className="flex items-center" aria-hidden={n > 0}>
              {C.services.items.map((s) => (
                <span key={s.title} className="flex items-center whitespace-nowrap py-[0.1em] font-display text-[clamp(3rem,8vw,7rem)] leading-[1.15]">
                  <span className="outline-text px-6 transition-colors duration-500 hover:text-white md:px-10">{s.title}</span>
                  <span className="text-[0.4em] text-ember">✺</span>
                </span>
              ))}
            </div>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  )
}

/* ============================== experience ============================== */

function Experience() {
  return (
    <section aria-label="Recent experience" className="px-5 pb-28 md:px-8 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center gap-6 text-center md:mb-16">
          <Eyebrow index="02">experience</Eyebrow>
          <RevealWords text={C.experience.heading} className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-none" />
        </div>
        <FadeUp>
          <a
            href={C.experience.href}
            target="_blank"
            rel="noreferrer"
            data-cursor="view"
            data-cursor-label="open"
            className="spin-border group relative grid gap-10 overflow-hidden rounded-[32px] p-7 md:grid-cols-[1.4fr_1fr] md:items-center md:p-12"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-ember/20 blur-3xl transition-transform duration-1000 group-hover:scale-150" />
            <div className="relative">
              <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.25em] text-white/70">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ember opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-ember" />
                </span>
                now playing · 2026
              </span>
              <p className="text-white/70">{C.experience.lead}</p>
              <h3 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.05] transition-colors duration-500 group-hover:text-lamp">
                {C.experience.role}
              </h3>
              <p className="mt-5 max-w-xl leading-relaxed text-white/75">{C.experience.body}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
                view the work
                <span className="grid size-8 place-items-center rounded-full border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="size-4" />
                </span>
              </span>
            </div>
            {/* Updated per Figma: larger Gameplan lockup, waveform bars removed. */}
            <div className="relative flex flex-col items-start gap-4 md:items-end">
              <img
                src={img('coca-cola-gameplan.svg')}
                alt="Coca-Cola India & Southwest Asia — Gameplan: ignite, adapt, celebrate"
                width={412}
                height={219}
                loading="lazy"
                className="mb-6 h-auto w-full max-w-[300px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] md:max-w-[412px]"
              />
              <div className="flex w-full items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/65 md:justify-end">
                <span>udaipur</span>
                <span className="h-px flex-1 bg-white/15 md:w-16 md:flex-none" />
                <span>coca-cola</span>
              </div>
            </div>
          </a>
        </FadeUp>
      </div>
    </section>
  )
}

/* ============================== work (stacked sticky cards) ============================== */

function Work({ group, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const total = group.projects.length
  return (
    <section id={group.id} className="relative px-3 md:px-8">
      <div className="mx-auto max-w-6xl pt-8 md:pt-12">
        <div className="flex flex-col gap-8 px-2 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow index={index}>{group.label}</Eyebrow>
            <div className="mt-6 flex items-start gap-3">
              <RevealWords text={group.heading} className="font-display text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95]" />
              <motion.sup
                className="mt-2 font-satoshi text-base text-lamp md:text-xl"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                ({String(total).padStart(2, '0')})
              </motion.sup>
            </div>
          </div>
          <FadeUp delay={0.2} className="max-w-sm">
            <p className="text-white/75 md:text-right">{group.sub}</p>
          </FadeUp>
        </div>
      </div>
      <div ref={ref} className="mx-auto max-w-6xl">
        {group.projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} total={total} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, index, total, progress }) {
  const ref = useRef(null)
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const remaining = total - 1 - index
  const start = index / total
  const scale = useTransform(progress, [start, 1], [1, 1 - remaining * 0.05])
  const dim = useTransform(progress, [start, 1], [0, remaining * 0.14])
  const mediaY = useTransform(enter, [0, 1], [140, 0])
  const mediaTilt = useTransform(enter, [0, 1], [18, 0])
  const glowScale = useTransform(enter, [0, 1], [0.6, 1])
  const hasCase = Boolean(caseStudies[project.slug])
  const linkProps = hasCase ? { href: `#/work/${project.slug}` } : { href: project.href, target: '_blank', rel: 'noreferrer' }

  return (
    <div ref={ref} className="sticky top-0 flex h-[100svh] items-center justify-center py-6 md:py-10">
      <motion.a
        {...linkProps}
        data-cursor="view"
        data-cursor-label="view"
        aria-label={`${project.title} — ${hasCase ? 'read case study' : 'view project'}`}
        className="group relative flex h-[min(84svh,700px)] w-full origin-top flex-col overflow-hidden rounded-[28px] border border-white/10 bg-ink-3 md:flex-row md:rounded-[36px]"
        style={{ scale, top: index * 14 }}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -bottom-1/3 right-[-10%] h-[90%] w-[80%] rounded-full opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle, ${project.tint}66, transparent 65%)`, scale: glowScale }}
        />
        <div className="relative z-10 flex flex-col justify-between gap-5 p-6 md:w-[44%] md:p-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 font-display text-lg tabular-nums" style={{ color: project.tint }}>
              {String(index + 1).padStart(2, '0')}
              <span className="text-white/55"> / {String(total).padStart(2, '0')}</span>
            </span>
            {project.tags.map((t) => (
              <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/75">
                {t}
              </span>
            ))}
          </div>
          <div>
            <h3 className="font-display text-[clamp(2.3rem,5vw,4.6rem)] leading-[0.95] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
              {project.title}
            </h3>
            <p className="mt-4 line-clamp-3 max-w-md text-sm leading-relaxed text-white/75 md:line-clamp-none md:text-base">{project.description}</p>
          </div>
          <span className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 py-2 pl-5 pr-2 text-sm font-medium transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <RollText text={hasCase ? 'read case study' : 'view project'} />
            <span className="grid size-8 place-items-center rounded-full bg-white text-black transition-all duration-500 group-hover:rotate-45 group-hover:bg-black group-hover:text-white">
              <ArrowUpRight className="size-4" />
            </span>
          </span>
        </div>
        <motion.div className="relative min-h-0 flex-1" style={{ y: mediaY, rotateX: mediaTilt, transformPerspective: 1400 }}>
          {project.kind === 'phones' ? <Phones images={project.images} title={project.title} /> : <Laptop image={project.images[0]} title={project.title} />}
        </motion.div>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-30 bg-black" style={{ opacity: dim }} />
      </motion.a>
    </div>
  )
}

const PHONE_POSITIONS = [
  'left-[4%] top-[18%] -rotate-[9deg] group-hover:-translate-x-[10%] group-hover:-rotate-[14deg]',
  'left-1/2 top-[6%] z-10 -translate-x-1/2 group-hover:-translate-y-[4%] group-hover:scale-[1.04]',
  'right-[4%] top-[18%] rotate-[9deg] group-hover:translate-x-[10%] group-hover:rotate-[14deg]',
]

function Phones({ images, title }) {
  return (
    <div className="absolute inset-0">
      {images.map((src, i) => (
        <img
          key={src}
          src={img(src)}
          alt={i === 1 ? `${title} screens` : ''}
          loading="lazy"
          className={`absolute w-[34%] max-w-[230px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[32%] ${PHONE_POSITIONS[i]}`}
          style={{ transitionDelay: `${i * 40}ms`, ...phoneClip(src) }}
        />
      ))}
    </div>
  )
}

function Laptop({ image, title }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8">
      <img
        src={img(image)}
        alt={`${title} dashboard`}
        loading="lazy"
        className="w-full max-w-[640px] drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]"
      />
    </div>
  )
}

/* ============================== services ============================== */

const SERVICE_ICONS = { strategy: Rocket, interface: PenTool, branding: Sparkles, research: SearchCheck }

function Services() {
  return (
    <section id="services" className="px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow index="05">services</Eyebrow>
            <RevealWords text={C.services.heading} stagger={0.06} className="mt-6 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1]" />
          </div>
          <FadeUp delay={0.2} className="max-w-xs">
            <p className="text-white/75 md:text-right">{C.services.sub}</p>
          </FadeUp>
        </div>
        <motion.ul
          className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {C.services.items.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon]
            return (
              <motion.li
                key={s.title}
                variants={{
                  hidden: { opacity: 0, y: 80, rotate: i % 2 ? 4 : -4 },
                  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 1, ease: EASE_OUT } },
                }}
              >
                <TiltCard className="group h-full rounded-3xl">
                  <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-ink-3 p-7">
                    <span
                      aria-hidden
                      className="absolute inset-0 origin-bottom scale-y-0 rounded-[inherit] bg-white transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
                    />
                    <div className="relative flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-2xl bg-white/5 transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-[360deg] group-hover:bg-ember group-hover:text-white">
                        <Icon className="size-6" />
                      </span>
                      <span className="font-display text-lg tabular-nums text-white/55 transition-colors duration-500 group-hover:text-black/40">0{i + 1}</span>
                    </div>
                    <div className="relative">
                      <h3 className="font-display text-3xl leading-tight transition-colors duration-500 group-hover:text-black">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/70 transition-colors duration-500 group-hover:text-black/60">{s.line}</p>
                    </div>
                  </div>
                </TiltCard>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

/* ============================== education ============================== */

function Education() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })
  return (
    <section id="education" className="px-5 pb-28 md:px-8 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <Eyebrow index="06">education</Eyebrow>
        <RevealWords text={C.educationHeading} className="mt-6 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-none" />
        <div ref={ref} className="relative mt-14 md:mt-20">
          <div className="absolute left-0 right-0 top-0 hidden h-px bg-white/10 md:block">
            <motion.div className="h-px origin-left bg-gradient-to-r from-lamp to-ember" style={{ scaleX: scrollYProgress }} />
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:gap-8 md:pt-12">
            {C.education.map((item, i) => (
              <EducationCard key={item.degree + item.years} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function EducationCard({ item, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  return (
    <motion.article ref={ref} className="group relative" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <motion.span
        aria-hidden
        className="absolute -top-12 left-0 hidden size-3 -translate-y-1/2 rounded-full border-2 border-lamp bg-ink md:block"
        variants={{ hidden: { scale: 0 }, show: { scale: 1 } }}
        transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.4 + index * 0.3 }}
      />
      <motion.div
        className="relative aspect-[4/3] overflow-hidden rounded-[28px]"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, show: { clipPath: 'inset(0% 0% 0% 0% round 28px)' } }}
        transition={{ duration: 1.3, ease: EASE_IN_OUT, delay: index * 0.15 }}
      >
        <motion.img
          src={img(item.image)}
          alt={item.school}
          loading="lazy"
          className="absolute inset-0 h-[124%] w-full -translate-y-[10%] object-cover transition-[filter,scale] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] [filter:grayscale(0.6)_brightness(0.7)] group-hover:scale-105 group-hover:[filter:grayscale(0)_brightness(0.9)]"
          style={{ y }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <motion.span
          className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs tabular-nums tracking-[0.2em] text-white/90 backdrop-blur-md"
          variants={{ hidden: { opacity: 0, y: -10 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.9 + index * 0.15 }}
        >
          {item.years}
        </motion.span>
      </motion.div>
      <motion.div
        className="mt-6"
        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.5 + index * 0.15 }}
      >
        <p className="text-white/70">{item.degree}</p>
        <h3 className="mt-1 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight transition-colors duration-500 group-hover:text-lamp">{item.field}</h3>
        <p className="mt-2 text-sm text-white/75">{item.school}</p>
      </motion.div>
    </motion.article>
  )
}

/* ============================== contact ============================== */

const LAMP = { x: 62, y: 42 }

// Brand marks for the contact buttons, drawn as CSS masks so their colour can change on hover.
function MaskIcon({ src, className }) {
  return (
    <span
      aria-hidden
      className={clsx('block shrink-0', className)}
      style={{
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  )
}

// Behance blue on the white button, white once the red hover fill sweeps in.
function BehanceIcon() {
  return <MaskIcon src={img('icon-behance.png')} className="size-6 bg-[#1769ff] transition-colors duration-500 group-hover:bg-white" />
}

// Follows the button's text colour: white, then black on the white hover fill.
function LinkedInIcon() {
  return <MaskIcon src={img('icon-linkedin.png')} className="size-5 bg-current" />
}

function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '10%'])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.25, 1.05])
  return (
    <section id="contact" ref={ref} className="grain relative flex min-h-[100svh] items-center overflow-hidden px-5 py-32 md:px-8">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img src={img('cta-lamp.jpg')} alt="" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: `${LAMP.x}% ${LAMP.y}%` }} />
      </motion.div>
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute size-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: `${LAMP.x}%`,
          top: `${LAMP.y}%`,
          background: 'radial-gradient(circle, rgba(246,165,58,0.32) 0%, rgba(246,165,58,0.08) 25%, transparent 55%)',
        }}
        animate={{ opacity: [0.6, 1, 0.45, 0.9, 1, 0.55, 0.85] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.35em] text-white/75">
            <span className="text-lamp">06</span> · contact
          </p>
        </FadeUp>
        <FlipLetters text={C.contact.heading} highlight={['together']} className="mt-8 font-display text-[clamp(2.8rem,8vw,7.4rem)] leading-[0.98]" />
        <FadeUp delay={0.4} className="mx-auto mt-8 max-w-2xl">
          <p className="leading-relaxed text-white/80 md:text-lg">{C.contact.body}</p>
        </FadeUp>
        <FadeUp delay={0.6} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href={C.links.behance}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-7 py-4 font-medium text-black"
            >
              <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
              <span className="relative transition-colors duration-500 group-hover:text-white">
                <BehanceIcon />
              </span>
              <RollText text="Behance" className="relative transition-colors duration-500 group-hover:text-white" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={C.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/30 px-7 py-4 font-medium backdrop-blur-sm"
            >
              <span className="absolute inset-0 origin-right scale-x-0 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
              <span className="relative transition-colors duration-500 group-hover:text-black">
                <LinkedInIcon />
              </span>
              <RollText text="LinkedIn" className="relative transition-colors duration-500 group-hover:text-black" />
            </a>
          </Magnetic>
        </FadeUp>
      </div>
    </section>
  )
}

/* ============================== footer ============================== */

function IstClock() {
  const [time, setTime] = useState(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time ?? '—'} IST</span>
}

// Updated per Figma: the oversized "MD" wordmark below the footer row is gone.
function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink px-5 pb-10 pt-16 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 border-t border-white/10 pt-10 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} mehul dehury</span>
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-lamp opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-lamp" />
          </span>
          india · <IstClock />
        </span>
        <div className="flex items-center gap-6">
          <a href={C.links.behance} target="_blank" rel="noreferrer" className="group hover:text-white">
            <RollText text="behance" />
          </a>
          <a href={C.links.linkedin} target="_blank" rel="noreferrer" className="group hover:text-white">
            <RollText text="linkedin" />
          </a>
          <Magnetic strength={0.4}>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              aria-label="Back to top"
              className="group grid size-12 place-items-center rounded-full border border-white/20 text-white transition-colors duration-500 hover:bg-white hover:text-black"
            >
              <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-1" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}

/* ============================== page ============================== */

/* ============================== routing ============================== */

const caseSlugFromHash = () => {
  const m = window.location.hash.match(/^#\/work\/([\w-]+)/)
  return m && caseStudies[m[1]] ? m[1] : null
}

/** Tiny hash router: `#/work/<slug>` shows a case study, any other hash is the home page (and scrolls to that section). */
function useCaseRoute() {
  const [slug, setSlug] = useState(caseSlugFromHash)
  const pendingAnchor = useRef(null)
  useEffect(() => {
    const onHash = () => {
      const next = caseSlugFromHash()
      const hash = window.location.hash
      pendingAnchor.current = next ? 'top' : hash && hash !== '#top' ? hash : 'top'
      setSlug(next)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    const target = pendingAnchor.current
    if (!target) return
    pendingAnchor.current = null
    // wait a frame so the new page is laid out before jumping
    requestAnimationFrame(() => jumpTo(target === 'top' ? 0 : target))
  }, [slug])
  return slug
}

export default function App() {
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])
  const caseSlug = useCaseRoute()
  const caseIndex = caseSlug ? C.work.caseStudies.projects.findIndex((p) => p.slug === caseSlug) : -1
  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <SmoothScroll />
        <Preloader onDone={onDone} />
        <Cursor />
        <ScrollProgress />
        <Header onCase={Boolean(caseSlug)} />
        <main key={caseSlug ?? 'home'} className="bg-ink text-white">
          {caseSlug ? (
            <CaseStudy study={caseStudies[caseSlug]} index={caseIndex} total={C.work.caseStudies.projects.length} />
          ) : (
            <>
              <Hero />
              <Approach />
              <Clients />
              <Experience />
              <Work group={C.work.caseStudies} index="03" />
              <Work group={C.work.realWork} index="04" />
              <Services />
              <Education />
              <Contact />
            </>
          )}
        </main>
        <Footer />
      </ReadyContext.Provider>
    </MotionConfig>
  )
}
