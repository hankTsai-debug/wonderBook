import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Two space telescopes. Hubble (left) goes round the Earth just above its air; Webb (right), drawn
// near it but really much farther away (a "Not to scale" tag says so), has a
// gold mirror of 18 hexagons on top of a big sunshield. `air` makes the air wobble and opens two
// magnifiers: a blurry, twinkling star seen from the ground, and the same star sharp from Hubble.
// `mirror` folds and unfolds Webb's two side wings, as it did in space. `shield` lights the shield's
// underside from the Sun (bottom right) and marks the hot and the cold side. The deeper fact (大 only)
// sends light from far, faint galaxies to Webb's mirror. Not to scale.

const SKY = [[30, 30], [140, 20], [250, 50], [420, 24], [610, 40], [600, 250], [20, 160], [380, 200], [300, 270], [560, 120]]
const HUBBLE = { x: 210, y: 200 }
const WEBB = { x: 490, y: 190 }
// Webb's mirror: flat-topped hexagons in axial coordinates, the 19 of a two-ring patch without the middle.
const HEX = 11
const CELLS = [-2, -1, 0, 1, 2].flatMap((q) => [-2, -1, 0, 1, 2].map((r) => [q, r] as const))
  .filter(([q, r]) => Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= 2 && (q || r))
const hex = (cx: number, cy: number, s: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3
    return `${(cx + Math.cos(a) * s).toFixed(1)},${(cy + Math.sin(a) * s).toFixed(1)}`
  }).join(' ')
const cell = (q: number, r: number) => [HEX * 1.5 * q, HEX * Math.sqrt(3) * (r + q / 2)] as const
const LABELS: Record<string, string> = {
  air: '空氣會晃動 The air wobbles',
  mirror: '18 塊金色鏡子 18 gold mirrors',
  shield: '遮陽罩：下熱上冷 Hot below, cold above',
}
const DEEPER_LABEL = '很久以前出發的光 Light that left long ago'
const GALAXIES = [[600, 30], [560, 70], [625, 95]]

function Star({ x, y, r, blur = false }: { x: number; y: number; r: number; blur?: boolean }) {
  return (
    <g filter={blur ? 'url(#scope-blur)' : undefined}>
      <circle cx={x} cy={y} r={r} fill="#FFF6C8" />
      {!blur && <path d={`M${x - r * 3} ${y}h${r * 6}M${x} ${y - r * 3}v${r * 6}`} stroke="#FFF6C8" strokeWidth={2} />}
    </g>
  )
}

function Hubble() {
  return (
    <g transform={`translate(${HUBBLE.x} ${HUBBLE.y}) rotate(-25)`}>
      {/* two blue solar panels, a silver tube, and its open lid */}
      <rect x={-18} y={-62} width={24} height={44} fill="#2457C5" stroke="#9DB7F0" strokeWidth={2} />
      <rect x={-18} y={18} width={24} height={44} fill="#2457C5" stroke="#9DB7F0" strokeWidth={2} />
      <rect x={-7} y={-20} width={2} height={40} fill="#C9CED6" />
      <rect x={-46} y={-18} width={84} height={36} rx={6} fill="#D7DCE3" />
      <rect x={-46} y={-18} width={30} height={36} rx={6} fill="#B6BCC6" />
      <path d="M38 -18l18 -10" stroke="#D7DCE3" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={38} cy={0} rx={4} ry={17} fill="#3B4450" />
    </g>
  )
}

function Mirror({ fold, still }: { fold: boolean; still: boolean }) {
  // The wings are the two outside columns of three hexagons each.
  const wing = (side: number) => CELLS.filter(([q]) => q === side * 2)
  const middle = CELLS.filter(([q]) => Math.abs(q) < 2)
  const draw = (cs: (readonly [number, number])[]) => cs.map(([q, r]) => {
    const [x, y] = cell(q, r)
    return <polygon key={`${q}${r}`} points={hex(x, y, HEX - 1)} fill="#F2C14E" stroke="#B8860B" strokeWidth={1.5} />
  })
  return (
    <g>
      {draw(middle)}
      {[-1, 1].map((side) => (
        <motion.g key={side} style={{ originX: `${side * HEX * 2.25}px`, originY: '0px' }}
          animate={fold && !still ? { scaleX: [1, 0.15, 0.15, 1, 1] } : { scaleX: 1 }}
          transition={fold && !still ? { duration: 4, times: [0, 0.2, 0.45, 0.65, 1], repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}>
          {draw(wing(side))}
        </motion.g>
      ))}
      {/* the small mirror on three legs in front of the big one */}
      <path d="M-30 -8L0 -44M30 -8L0 -44M0 22L0 -44" stroke="#8A8F99" strokeWidth={2} />
      <circle cx={0} cy={-44} r={5} fill="#F2C14E" />
    </g>
  )
}

function Webb({ fold, still, hot }: { fold: boolean; still: boolean; hot: boolean }) {
  return (
    <g transform={`translate(${WEBB.x} ${WEBB.y})`}>
      {/* the sunshield: five thin silver-purple layers, seen from the side, under the mirror */}
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon key={i} points={`-110,${40 + i * 5} 0,${18 + i * 5} 110,${40 + i * 5} 0,${62 + i * 5}`}
          fill={i === 4 && hot ? '#FFB36B' : '#C7B8E8'} stroke="#8E7CC3" strokeWidth={1.2} opacity={0.92} />
      ))}
      <rect x={-8} y={30} width={16} height={22} fill="#5A5F6B" />
      <g transform="translate(0 -6) scale(1 0.8)"><Mirror fold={fold} still={still} /></g>
    </g>
  )
}

export default function SpaceTelescopes({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const air = focus === 'air' && !deeper
  const shield = focus === 'shield' && !deeper
  const wobble = air && !still
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="哈伯在地球上空，韋伯在更遠的太空 Hubble above Earth, Webb much farther away">
      <defs>
        <filter id="scope-blur" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4" /></filter>
        <radialGradient id="scope-sun">
          <stop offset="0.35" stopColor="#FFD54A" />
          <stop offset="1" stopColor="#FFB020" stopOpacity="0" />
        </radialGradient>
        <clipPath id="scope-lens-a"><circle cx="90" cy="215" r="44" /></clipPath>
        <clipPath id="scope-lens-b"><circle cx="330" cy="80" r="44" /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#0E1638" />
      {SKY.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.8} fill="#FFFFFF" opacity={0.7} />)}
      <text x="12" y="22" fill="#FFFFFF" opacity={0.7} fontSize="13" fontWeight="700">不照比例 Not to scale</text>

      {/* the Earth's air: a glowing band over the ground, with wavy lines that drift when it wobbles */}
      <circle cx="320" cy="1050" r="742" fill="#6FB7FF" opacity={air ? 0.38 : 0.22} />
      {[318, 330].map((y, i) => (
        <motion.path key={y} d={`M-40 ${y}q40 -8 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0`} fill="none" stroke="#BFE2FF"
          strokeWidth={2} opacity={air ? 0.8 : 0.3}
          animate={wobble ? { x: [0, 40, 0] } : { x: 0 }}
          transition={wobble ? { duration: 2.2 + i, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }} />
      ))}
      <circle cx="320" cy="1050" r="705" fill="#3F8EDB" />
      <circle cx="320" cy="1050" r="705" fill="none" stroke="#5DA855" strokeWidth="14" opacity={0.7} />

      {/* a telescope dome on the ground */}
      <path d="M70 352a20 20 0 0 1 40 0z" fill="#E9EDF3" />
      <path d="M90 334l14 -16" stroke="#8A8F99" strokeWidth={5} />

      {shield && <circle cx="640" cy="400" r="90" fill="url(#scope-sun)" />}
      {shield && [0, 1, 2].map((i) => (
        <motion.path key={i} d={`M${600 - i * 30} ${360 - i * 6}L${WEBB.x + 40 - i * 50} ${WEBB.y + 66}`} stroke="#FFD54A" strokeWidth={3}
          strokeDasharray="8 8" initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: still ? 0 : 0.8, delay: still ? 0 : i * 0.2 }} />
      ))}

      <Hubble />
      <Webb fold={focus === 'mirror' && !deeper} still={still} hot={shield} />

      {shield && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: still ? 0 : 0.8, duration: 0.5 }}>
          <text x={WEBB.x - 30} y={WEBB.y + 110} textAnchor="middle" fill="#FFB36B" fontSize="18" fontWeight="800">熱 Hot</text>
          <text x={WEBB.x + 70} y={WEBB.y - 40} textAnchor="middle" fill="#9FD6FF" fontSize="18" fontWeight="800">冷 Cold</text>
        </motion.g>
      )}

      {focus === 'mirror' && !deeper && (
        <circle cx={WEBB.x} cy={WEBB.y - 6} r={66} fill="none" stroke="#FFE08A" strokeWidth={3} strokeDasharray="8 8" />
      )}

      {/* `air`: what the ground telescope sees, and what Hubble sees */}
      {air && (
        <motion.g initial={{ opacity: 0, scale: still ? 1 : 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <path d="M96 318L92 262" stroke="#FFFFFF" strokeWidth={2} strokeDasharray="5 5" />
          <circle cx="90" cy="215" r="46" fill="#1B2550" stroke="#FFFFFF" strokeWidth={4} />
          <g clipPath="url(#scope-lens-a)">
            <motion.g animate={still ? { x: 0, opacity: 1 } : { x: [0, 5, -4, 0], opacity: [1, 0.55, 1, 0.7, 1] }}
              transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity }}>
              <Star x={90} y={215} r={9} blur />
            </motion.g>
          </g>
          <text x="90" y="281" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">地上看 From the ground</text>

          <path d={`M${HUBBLE.x + 40} ${HUBBLE.y - 26}L300 118`} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="5 5" />
          <circle cx="330" cy="80" r="46" fill="#1B2550" stroke="#FFFFFF" strokeWidth={4} />
          <g clipPath="url(#scope-lens-b)"><Star x={330} y={80} r={5} /></g>
          <text x="330" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">哈伯看 From Hubble</text>
        </motion.g>
      )}

      {/* the deeper fact: faint far galaxies, and their light travelling to Webb's mirror */}
      {deeper && (<>
        {GALAXIES.map(([x, y], i) => (
          <ellipse key={x} cx={x} cy={y} rx={12} ry={5} fill="#E7C6FF" opacity={0.75} transform={`rotate(${-20 + i * 25} ${x} ${y})`} />
        ))}
        {/* faint paths from each galaxy to the mirror, so a still picture shows where the light comes from */}
        {GALAXIES.map(([x, y]) => (
          <path key={`p${x}`} d={`M${x} ${y}L${WEBB.x + 10} ${WEBB.y - 20}`} stroke="#FFF6C8" strokeWidth={1.5} strokeDasharray="4 6" opacity={0.6} />
        ))}
        {GALAXIES.map(([x, y], i) => (
          <motion.circle key={`l${x}`} r={3} fill="#FFF6C8"
            initial={{ cx: x, cy: y }}
            animate={still ? { cx: WEBB.x + 10, cy: WEBB.y - 20 } : { cx: [x, WEBB.x + 10], cy: [y, WEBB.y - 20] }}
            transition={still ? { duration: 0 } : { duration: 2.6, delay: i * 0.8, repeat: Infinity, ease: 'linear' }} />
        ))}
      </>)}

      {label && <Label text={label} />}
    </svg>
  )
}
