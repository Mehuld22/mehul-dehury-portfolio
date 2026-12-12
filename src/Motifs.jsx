import { motion } from 'framer-motion'

/* Graphic elements drawn from each project's own visual language:
   woodpicker's — the end grain of a log and the hexagon from its logo
   premium ullu — the hemp leaf from its packaging
   nyay setu    — the scales of justice and a ruled court ledger
   verdis       — the modular form fields and buttons of its design system
   binge        — a film reel with a play button, for a video distribution dashboard */

const r1 = (n) => Math.round(n * 10) / 10

// Wobbly concentric rings, like the cut end of a log.
const GRAIN = Array.from({ length: 11 }, (_, k) => {
  const ring = k + 1
  const pts = Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2
    const r = ring * 17 * (1 + 0.05 * Math.sin(3 * a + ring) + 0.035 * Math.sin(5 * a + ring * 2) + 0.02 * Math.sin(9 * a))
    return `${r1(200 + Math.cos(a) * r * 1.08)},${r1(200 + Math.sin(a) * r)}`
  })
  return `M${pts.join('L')}Z`
})

// A seven-leaflet hemp leaf with serrated edges.
const LEAFLETS = [
  [-78, 0.5],
  [-50, 0.74],
  [-24, 0.92],
  [0, 1],
  [24, 0.92],
  [50, 0.74],
  [78, 0.5],
].map(([deg, len]) => {
  const L = 170 * len
  const W = L * 0.17
  const steps = 22
  const side = (dir) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps
      const w = W * Math.pow(Math.sin(Math.PI * Math.min(t * 1.08, 1)), 0.9) * (i % 2 ? 0.82 : 1.08)
      return [w * dir, -t * L]
    })
  const pts = [...side(1), ...side(-1).reverse()]
  const a = (deg * Math.PI) / 180
  const rot = ([x, y]) => `${r1(200 + x * Math.cos(a) - y * Math.sin(a))},${r1(250 + x * Math.sin(a) + y * Math.cos(a))}`
  return { outline: `M${pts.map(rot).join('L')}Z`, rib: `M${rot([0, 0])}L${rot([0, -L * 0.96])}` }
})

const draw = (delay = 0, duration = 2.4) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true },
  transition: { pathLength: { duration, ease: [0.22, 1, 0.36, 1], delay }, opacity: { duration: 0.4, delay } },
})

function Wood({ color }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke={color} strokeWidth="1.2" className="size-full overflow-visible">
      {GRAIN.map((d, i) => (
        <motion.path key={i} d={d} vectorEffect="non-scaling-stroke" opacity={1 - i * 0.06} {...draw(i * 0.08)} />
      ))}
      <motion.path d="M200 200 L214 96 L206 40" strokeWidth="1.4" vectorEffect="non-scaling-stroke" {...draw(1.2, 1.4)} />
      <motion.path
        d="M200 128 L262 164 L262 236 L200 272 L138 236 L138 164 Z"
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
        {...draw(0.6, 2)}
      />
    </svg>
  )
}

function Leaf({ color }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke={color} strokeWidth="1.2" strokeLinejoin="round" className="size-full overflow-visible">
      {LEAFLETS.map((l, i) => (
        <g key={i}>
          <motion.path d={l.outline} vectorEffect="non-scaling-stroke" {...draw(Math.abs(i - 3) * 0.15, 2.6)} />
          <motion.path d={l.rib} vectorEffect="non-scaling-stroke" opacity={0.6} {...draw(0.4 + Math.abs(i - 3) * 0.15, 1.6)} />
        </g>
      ))}
      <motion.path d="M200 250 C198 300 204 340 196 392" strokeWidth="1.6" vectorEffect="non-scaling-stroke" {...draw(0, 1.4)} />
      <motion.rect x="24" y="24" width="352" height="352" rx="4" opacity={0.5} vectorEffect="non-scaling-stroke" {...draw(0.8, 3)} />
      <motion.rect x="34" y="34" width="332" height="332" rx="2" opacity={0.3} vectorEffect="non-scaling-stroke" {...draw(1, 3)} />
    </svg>
  )
}

const SWAY = { duration: 6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }

function Scales({ color }) {
  const pan = (x) => (
    <>
      <path d={`M${x} 118 L${x - 44} 214 M${x} 118 L${x + 44} 214`} />
      <path d={`M${x - 54} 214 Q${x} 262 ${x + 54} 214 Z`} />
    </>
  )
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" className="size-full overflow-visible">
      <motion.g {...draw(0, 2)}>
        <path d="M200 70 V350 M150 350 H250 M126 366 H274 M180 350 Q200 326 220 350" vectorEffect="non-scaling-stroke" />
        <circle cx="200" cy="58" r="10" vectorEffect="non-scaling-stroke" />
      </motion.g>
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: '200px 104px' }}
        animate={{ rotate: [-3, 3] }}
        transition={SWAY}
      >
        <path d="M76 110 Q200 92 324 110" vectorEffect="non-scaling-stroke" />
      </motion.g>
      <motion.g animate={{ y: [6.5, -6.5] }} transition={SWAY}>
        {pan(80)}
      </motion.g>
      <motion.g animate={{ y: [-6.5, 6.5] }} transition={SWAY}>
        {pan(320)}
      </motion.g>
    </svg>
  )
}


// A design-system sheet: a grid of form fields and buttons, the modules Verdis is assembled from.
const MODULES = [
  // [x, y, w, h, kind] on a 400 × 400 board
  [40, 60, 150, 34, 'select'],
  [210, 60, 150, 34, 'select'],
  [40, 114, 150, 34, 'select'],
  [210, 114, 150, 34, 'select'],
  [40, 168, 150, 34, 'select'],
  [210, 168, 150, 34, 'upload'],
  [40, 240, 150, 38, 'ghost'],
  [210, 240, 150, 38, 'solid'],
]

function Modules({ color }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" className="size-full overflow-visible">
      <motion.rect x="20" y="20" width="360" height="290" rx="10" opacity={0.5} vectorEffect="non-scaling-stroke" {...draw(0, 2.6)} />
      <motion.path d="M20 44 H380" opacity={0.35} vectorEffect="non-scaling-stroke" {...draw(0.3, 2)} />
      {MODULES.map(([x, y, w, h, kind], i) => (
        <motion.g key={i} {...draw(0.4 + i * 0.1, 1.6)}>
          <rect x={x} y={y} width={w} height={h} rx="6" vectorEffect="non-scaling-stroke" opacity={kind === 'solid' ? 1 : 0.8} />
          {kind === 'select' && <path d={`M${x + w - 24} ${y + h / 2 - 3} l5 5 l5 -5 M${x + 12} ${y + h / 2} h${w * 0.38}`} vectorEffect="non-scaling-stroke" opacity={0.7} />}
          {kind === 'upload' && <path d={`M${x + w - 20} ${y + h / 2 + 5} v-10 m-5 5 l5 -5 l5 5 M${x + 12} ${y + h / 2} h${w * 0.3}`} vectorEffect="non-scaling-stroke" opacity={0.7} />}
          {kind !== 'select' && kind !== 'upload' && <path d={`M${x + w / 2 - 22} ${y + h / 2} h44`} vectorEffect="non-scaling-stroke" opacity={0.7} />}
        </motion.g>
      ))}
      {/* spacing redlines between modules */}
      <motion.g opacity={0.45} {...draw(1.6, 1.4)}>
        <path d="M190 77 H210 M190 72 v10 M210 72 v10" vectorEffect="non-scaling-stroke" />
        <path d="M115 94 V114 M110 94 h10 M110 114 h10" vectorEffect="non-scaling-stroke" />
      </motion.g>
      <motion.path d="M40 340 h60 M40 360 h110 M220 340 h20 m10 0 h20 m10 0 h20" opacity={0.3} vectorEffect="non-scaling-stroke" {...draw(1.8, 1.6)} />
    </svg>
  )
}

// A film reel turning slowly, with a play button at its hub.
function Reel({ color }) {
  const holes = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2
    return [r1(200 + Math.cos(a) * 92), r1(200 + Math.sin(a) * 92)]
  })
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke={color} strokeWidth="1.2" className="size-full overflow-visible">
      <motion.circle cx="200" cy="200" r="168" opacity={0.35} vectorEffect="non-scaling-stroke" {...draw(0, 2.6)} />
      <motion.circle cx="200" cy="200" r="150" vectorEffect="non-scaling-stroke" {...draw(0.2, 2.4)} />
      <motion.g style={{ transformBox: 'view-box', transformOrigin: '200px 200px' }} animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
        {holes.map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="34" vectorEffect="non-scaling-stroke" opacity={0.85} {...draw(0.5 + i * 0.12, 1.6)} />
        ))}
        <motion.circle cx="200" cy="200" r="132" strokeDasharray="2 10" opacity={0.5} vectorEffect="non-scaling-stroke" {...draw(0.8, 2)} />
      </motion.g>
      <motion.circle cx="200" cy="200" r="30" vectorEffect="non-scaling-stroke" {...draw(1, 1.4)} />
      <motion.path d="M192 186 L214 200 L192 214 Z" strokeLinejoin="round" strokeWidth="1.6" vectorEffect="non-scaling-stroke" {...draw(1.3, 1.2)} />
      {/* film running off the reel */}
      <motion.path d="M200 350 C260 352 320 340 400 300 M200 368 C262 370 326 358 400 318" opacity={0.5} vectorEffect="non-scaling-stroke" {...draw(1.4, 2)} />
    </svg>
  )
}

const ART = { woodpickers: Wood, 'premium-ullu': Leaf, 'nyay-setu': Scales, verdis: Modules, 'binge-networks': Reel }

/** The large line drawing for a project. */
export function Motif({ slug, color, className }) {
  const Art = ART[slug]
  if (!Art) return null
  return (
    <div aria-hidden className={className}>
      <Art color={color} />
    </div>
  )
}

/** A small mark for labels: hexagon, leaf or scales. */
export function Mark({ slug, color, className = 'size-4' }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      {slug === 'woodpickers' && (
        <g {...p}>
          <path d="M12 2.5 20.5 7.3v9.4L12 21.5 3.5 16.7V7.3Z" />
          <circle cx="12" cy="12" r="3.2" />
          <circle cx="12" cy="12" r="6" opacity=".55" />
        </g>
      )}
      {slug === 'premium-ullu' && (
        <g {...p}>
          <path d="M12 16C11 11 11.4 6 12 2c.6 4 1 9 0 14Z" />
          <path d="M12 16C9 13 6.4 9.6 5 6.5c3 1.8 5.4 5.2 7 9.5Z" />
          <path d="M12 16c3-3 5.6-6.4 7-9.5-3 1.8-5.4 5.2-7 9.5Z" />
          <path d="M12 16c-2.6-1-5.2-1.4-8-1 2.4 1.4 5.2 1.6 8 1Zm0 0c2.6-1 5.2-1.4 8-1-2.4 1.4-5.2 1.6-8 1Zm0 0v6" />
        </g>
      )}
      {slug === 'verdis' && (
        <g {...p}>
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" opacity=".55" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" opacity=".55" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
        </g>
      )}
      {slug === 'binge-networks' && (
        <g {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M10 8.5 15.5 12 10 15.5Z" />
        </g>
      )}
      {slug === 'nyay-setu' && (
        <g {...p}>
          <path d="M12 3v18M8 21h8M4.5 7h15" />
          <path d="M6 7 3 13.5h6ZM18 7l-3 6.5h6Z" />
        </g>
      )}
    </svg>
  )
}

// Repeating textures for the alternate sections, as CSS background images.
const enc = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
export function patternFor(slug, color) {
  if (slug === 'woodpickers')
    return enc(
      `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='72' fill='none' stroke='${color}' stroke-opacity='.09'><path d='M0 14C60 6 110 24 170 16S270 8 320 14'/><path d='M0 38C50 30 120 48 180 38S280 30 320 38'/><path d='M0 60C70 54 130 66 200 58S290 56 320 60'/></svg>`,
    )
  if (slug === 'premium-ullu')
    return enc(
      `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' fill='none' stroke='${color}' stroke-opacity='.11' stroke-width='1'><g transform='translate(48 44) scale(1.1)'><path d='M12 16C11 11 11.4 6 12 2c.6 4 1 9 0 14Z'/><path d='M12 16C9 13 6.4 9.6 5 6.5c3 1.8 5.4 5.2 7 9.5Z'/><path d='M12 16c3-3 5.6-6.4 7-9.5-3 1.8-5.4 5.2-7 9.5Z'/><path d='M12 16v6'/></g></svg>`,
    )
  if (slug === 'nyay-setu')
    return enc(
      `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='32'><path d='M0 31.5H40' stroke='${color}' stroke-opacity='.1'/></svg>`,
    )
  if (slug === 'verdis')
    return enc(
      `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' fill='none' stroke='${color}'><path d='M32 .5H0M.5 0v32' stroke-opacity='.07'/><path d='M0 .5h3M.5 0v3' stroke-opacity='.25'/></svg>`,
    )
  if (slug === 'binge-networks')
    return enc(
      `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='120' fill='${color}'><rect x='9' y='6' width='10' height='7' rx='2' fill-opacity='.08'/><rect x='9' y='107' width='10' height='7' rx='2' fill-opacity='.08'/></svg>`,
    )
  return 'none'
}
