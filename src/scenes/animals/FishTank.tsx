import { motion, useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { SceneProps } from '../types.ts'

// A home fish tank seen from the side, on a wooden stand, with a lamp on top and a filter in the
// back corner. `bubbler` lights the air stone: bubbles rise, blue arrows carry water up to the top,
// and oxygen dots come in from the air there. `plant` turns the lamp on, and tiny bubbles stream up
// from the water plant's leaves; then the lamp goes off for the night and the bubbles stop.
// `rocks` lights the gravel: glowing dots (the helpful bacteria) sit on the stones, and a speck of
// poo turns from brown to red (ammonia) to pale green (nitrate) as it passes them. The deeper fact
// (大 only, also `rocks`) pours a little fresh water in from a jug.

const TANK = { x: 60, y: 72, w: 520, h: 284 }
const WATER_TOP = 104
const FLOOR = 326
// The gravel: small round stones along the bottom, the same on every visit.
const GRAVEL = Array.from({ length: 64 }, (_, i) => ({
  x: TANK.x + 10 + ((i * 37) % 500),
  y: FLOOR + 6 + ((i * 13) % 20),
  r: 6 + ((i * 7) % 5),
  c: ['#C9B79C', '#A8957A', '#DCCBB0', '#B9A88C'][i % 4],
}))
// The helpful bacteria: dots on the top of the gravel and on the two big rocks.
const BACTERIA = [
  [100, 330], [150, 334], [196, 300], [214, 312], [262, 332], [318, 330], [360, 336], [410, 328],
  [372, 304], [396, 312], [500, 334], [548, 330], [170, 310], [430, 318],
]
const PLANT_LEAVES = [
  [118, 300, -30], [140, 270, 30], [112, 240, -35], [138, 210, 28], [116, 180, -30], [136, 152, 25],
  [176, 300, 30], [160, 262, -28], [184, 230, 32], [162, 196, -30],
]
const AIR_X = 470

function Fish({ body, fin, flip = false }: { body: string; fin: string; flip?: boolean }) {
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      <path d="M-26 0l-18-14v28z" fill={fin} />
      <ellipse cx="0" cy="0" rx="28" ry="15" fill={body} />
      <path d="M-6 -14q10-12 20 0z" fill={fin} />
      <circle cx="16" cy="-4" r="4.5" fill="#FFFFFF" />
      <circle cx="17.5" cy="-4" r="2.5" fill="#1B1B1B" />
    </g>
  )
}

/** A soft yellow glow behind the part a fact is about. */
function Glow({ cx, cy, rx, ry, on, still }: { cx: number; cy: number; rx: number; ry: number; on: boolean; still: boolean }) {
  return (
    <motion.ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFE066" initial={false}
      animate={{ opacity: on ? 0.4 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
  )
}

/**
 * The label at the top, on a pale backing as wide as its words: at night (the plant fact) the wall
 * behind it turns navy, and dark text on navy could not be read.
 */
function Label({ text }: { text: string }) {
  const ref = useRef<SVGTextElement>(null)
  const [w, setW] = useState(0)
  useLayoutEffect(() => {
    // jsdom has no layout, so getBBox may be missing there.
    setW(ref.current?.getBBox?.().width ?? 0)
  }, [text])
  return (
    <g>
      {w > 0 && <rect x={320 - w / 2 - 12} y={16} width={w + 24} height={30} rx={15} fill="#FFF8EC" />}
      <text ref={ref} x="320" y="38" textAnchor="middle" className="label dark">{text}</text>
    </g>
  )
}

export default function FishTank({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const air = focus === 'bubbler'
  const plant = focus === 'plant'
  const rocks = focus === 'rocks'
  const fresh = rocks && deeper
  // Day and night for the plant: the lamp and the plant's bubbles go off together, then on again.
  const day = { times: [0, 0.55, 0.62, 0.9, 1], opacity: [1, 1, 0, 0, 1] }
  const night = { times: day.times, opacity: [0, 0, 0.85, 0.85, 0] }
  const cycle = (values: number[]) => (still || !plant ? {} : { opacity: values })
  const cycleT = still || !plant ? { duration: still ? 0 : 0.5 } : { duration: 9, times: day.times, repeat: Infinity }
  const label = air ? '冒泡器把水推到水面 The bubbler pushes water up' : plant ? '水草在光下做出氧氣 Plants make oxygen in light'
    : fresh ? '每星期換一點水 Change some water each week' : rocks ? '石頭上的好細菌 Helpful bacteria on the rocks' : null
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="家裡的魚缸：冒泡器、水草、石頭和過濾器 A home fish tank with a bubbler, a water plant, rocks and a filter">
      {/* the room: a wall, and at night (plant fact) the room goes dark */}
      <rect width="640" height="420" fill="#F6EBDD" />
      <motion.rect width="640" height="420" fill="#1E2A4A" initial={false} animate={plant && !still ? { opacity: night.opacity } : { opacity: 0 }}
        transition={plant && !still ? { duration: 9, times: night.times, repeat: Infinity } : { duration: 0.4 }} />
      <rect x="20" y="360" width="600" height="60" rx="6" fill="#A0703F" />
      <rect x="20" y="360" width="600" height="10" fill="#B9854E" />

      {/* the water and the glass */}
      <rect x={TANK.x} y={WATER_TOP} width={TANK.w} height={TANK.y + TANK.h - WATER_TOP} fill="#7FCBEA" />
      <rect x={TANK.x} y={WATER_TOP} width={TANK.w} height="8" fill="#A9DDF3" />
      {/* the lamp's light, on while the plant fact shows daytime */}
      <motion.path d={`M124 72L64 ${FLOOR}H576L548 72z`} fill="#FFF3B0" initial={false}
        animate={plant ? (still ? { opacity: 0.45 } : { opacity: day.opacity.map((o) => o * 0.45) }) : { opacity: 0 }}
        transition={plant && !still ? { duration: 9, times: day.times, repeat: Infinity } : { duration: 0.4 }} />

      {/* the gravel, two big rocks and their glow */}
      <Glow cx={320} cy={FLOOR + 6} rx={255} ry={26} on={rocks && !fresh} still={still} />
      {GRAVEL.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.c} />)}
      <path d="M170 330q6-40 40-40q32 4 36 40z" fill="#8E8A80" />
      <path d="M350 332q4-34 30-36q30 2 36 36z" fill="#9C978C" />

      {/* the water plant, rooted in the gravel */}
      <Glow cx={150} cy={226} rx={70} ry={110} on={plant} still={still} />
      <path d="M128 330C120 260 132 200 126 140M170 330C176 270 164 230 172 180" stroke="#3E8A3E" strokeWidth="6" fill="none" strokeLinecap="round" />
      {PLANT_LEAVES.map(([x, y, a], i) => (
        <ellipse key={i} cx={x} cy={y} rx="20" ry="7" fill={i % 2 ? '#5DBB4A' : '#4FA34A'} transform={`rotate(${a} ${x} ${y})`}
          stroke={plant ? '#FFE066' : 'none'} strokeWidth="3" />
      ))}
      {/* tiny oxygen bubbles from the leaves, only in the light */}
      <motion.g initial={false} animate={plant ? cycle(day.opacity) : { opacity: 0 }} transition={cycleT}>
        {plant && PLANT_LEAVES.slice(0, 8).map(([x, y], i) => (
          <motion.circle key={i} cx={x + 8} r="3.5" fill="#FFFFFF" stroke="#BFE8F7" strokeWidth="1"
            initial={{ cy: y }} animate={still ? { cy: y - 14 } : { cy: [y, WATER_TOP + 8], opacity: [1, 0.2] }}
            transition={still ? { duration: 0 } : { duration: 2.4 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.3, ease: 'easeIn' }} />
        ))}
      </motion.g>

      {/* the bubbler: a tube from the air pump outside, down to an air stone on the gravel */}
      <Glow cx={AIR_X} cy={318} rx={40} ry={26} on={air} still={still} />
      <path d={`M600 380V60H${AIR_X + 30}V300q0 14-14 14H${AIR_X + 10}`} stroke="#7AA0B5" strokeWidth="5" fill="none" />
      <rect x="590" y="364" width="34" height="22" rx="6" fill="#5E7F92" />
      <rect x={AIR_X - 16} y={308} width="32" height="16" rx="6" fill={air ? '#FFE066' : '#8C96A0'} />
      {Array.from({ length: 9 }, (_, i) => (
        <motion.circle key={i} cx={AIR_X + (i % 2 ? 5 : -5)} r={5 + (i % 3)} fill="#FFFFFF" fillOpacity="0.75" stroke={air ? '#FFE066' : '#D6F0FA'} strokeWidth={air ? 3 : 1.5}
          initial={{ cy: 300 - i * 22 }} animate={still ? { cy: 300 - i * 22 } : { cy: [300, WATER_TOP + 6] }}
          transition={still ? { duration: 0 } : { duration: 2.6, repeat: Infinity, delay: i * 0.29, ease: 'linear' }} />
      ))}
      {/* the bubbler fact: water goes up with the bubbles, round to the top, and oxygen comes in from the air */}
      <motion.g initial={false} animate={{ opacity: air ? 1 : 0 }} transition={{ duration: still ? 0 : 0.5 }}>
        <defs><marker id="ft-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1F5FA8" /></marker></defs>
        <path d={`M${AIR_X - 30} 290V150q0-26-26-26H300`} stroke="#1F5FA8" strokeWidth="6" fill="none" markerEnd="url(#ft-arrow)" strokeDasharray="14 10" />
        <path d="M280 150q-30 60 0 120" stroke="#1F5FA8" strokeWidth="6" fill="none" markerEnd="url(#ft-arrow)" strokeDasharray="14 10" />
        {[200, 260, 330, 390].map((x, i) => (
          <motion.g key={x} initial={{ y: -20, opacity: 0 }} animate={still ? { y: 10, opacity: 1 } : { y: [-20, 40], opacity: [0, 1, 0] }}
            transition={still ? { duration: 0 } : { duration: 2.6, repeat: Infinity, delay: i * 0.6 }}>
            <text x={x} y={WATER_TOP + 4} textAnchor="middle" fontSize="18" fontWeight="900" fill="#C0392B">O₂</text>
          </motion.g>
        ))}
      </motion.g>

      {/* the filter in the back corner: water goes in at the bottom and comes out clean at the top */}
      <rect x="512" y="112" width="40" height="120" rx="8" fill="#4F6B7A" />
      <rect x="518" y="122" width="28" height="70" rx="4" fill="#6E8C9B" />
      {[132, 146, 160, 174].map((y) => <rect key={y} x="522" y={y} width="20" height="5" rx="2" fill="#3E5663" />)}

      {/* the fish */}
      <motion.g initial={{ x: 300, y: 200 }} animate={still ? { x: 300, y: 200 } : { x: [260, 380, 260], y: [196, 206, 196] }}
        transition={still ? { duration: 0 } : { duration: 9, repeat: Infinity, ease: 'easeInOut' }}>
        <Fish body="#FF8A1F" fin="#FFB347" />
      </motion.g>
      <motion.g initial={{ x: 380, y: 262 }} animate={still ? { x: 380, y: 262 } : { x: [420, 300, 420], y: [262, 254, 262] }}
        transition={still ? { duration: 0 } : { duration: 11, repeat: Infinity, ease: 'easeInOut' }}>
        <g transform="scale(0.7)"><Fish body="#C9D3DA" fin="#FF4FA0" flip /></g>
      </motion.g>

      {/* the bacteria fact: glowing dots on the stones, and a speck that turns less harmful */}
      <motion.g initial={false} animate={{ opacity: rocks && !fresh ? 1 : 0 }} transition={{ duration: still ? 0 : 0.5 }}>
        {BACTERIA.map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="5" fill="#B6FF6B" stroke="#FFFFFF" strokeWidth="1.5"
            animate={still || !rocks ? { scale: 1 } : { scale: [1, 1.5, 1] }}
            transition={still || !rocks ? { duration: 0 } : { duration: 1.6, repeat: Infinity, delay: (i % 5) * 0.3 }} />
        ))}
        <motion.circle r="9" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 240, cy: 300, fill: '#7A4A22' }}
          animate={still || !rocks ? { cx: 360, cy: 310, fill: '#C8F0B0' } : { cx: [240, 300, 360, 420], cy: [300, 312, 310, 300], fill: ['#7A4A22', '#E2402F', '#F29A2E', '#C8F0B0'] }}
          transition={still || !rocks ? { duration: 0 } : { duration: 6, repeat: Infinity, repeatDelay: 1 }} />
      </motion.g>

      {/* the deeper fact: a jug pours a little fresh water in */}
      <motion.g initial={false} animate={{ opacity: fresh ? 1 : 0, y: fresh ? 0 : -20 }} transition={{ duration: still ? 0 : 0.6 }}>
        <Glow cx={86} cy={80} rx={50} ry={44} on={fresh} still={still} />
        <g transform="translate(54 34) rotate(40)">
          <path d="M0 10q-22 4-18 26q4 12 20 10" stroke="#5A8FB0" strokeWidth="5" fill="none" />
          <path d="M0 0h50l-5 54h-40z" fill="#DFF3FF" stroke="#5A8FB0" strokeWidth="4" />
          <path d="M3 8h44l-4 42h-36z" fill="#7FCBEA" />
        </g>
        <motion.path d="M92 68q4 20 2 36" stroke="#BDEBFF" strokeWidth="9" strokeLinecap="round" fill="none"
          animate={still || !fresh ? {} : { opacity: [0.6, 1, 0.6] }} transition={still || !fresh ? { duration: 0 } : { duration: 1, repeat: Infinity }} />
        <path d="M66 106h12M66 130h12M72 106v24" stroke="#1F5FA8" strokeWidth="4" />
        <text x="86" y="126" fontSize="17" fontWeight="900" fill="#1F5FA8">10–25%</text>
      </motion.g>

      {/* the lamp, the glass and the rim on top */}
      <rect x="112" y="56" width="448" height="16" rx="6" fill="#3B4252" />
      <motion.rect x="124" y="70" width="424" height="5" rx="2" fill="#FFE066" initial={false}
        animate={plant ? (still ? { opacity: 1 } : { opacity: day.opacity }) : { opacity: 0.25 }}
        transition={plant && !still ? { duration: 9, times: day.times, repeat: Infinity } : { duration: 0.4 }} />
      <rect x={TANK.x} y={TANK.y} width={TANK.w} height={TANK.h} fill="none" stroke="#5A7A8A" strokeWidth="6" rx="4" />
      <path d={`M${TANK.x + 14} ${TANK.y + 14}v60`} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      {label && <Label text={label} />}
    </svg>
  )
}
