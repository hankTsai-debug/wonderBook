import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Three bridges, one at a time, over the same river. A little truck drives across the one shown.
// `beam`: a flat beam on two piers. The truck's weight bends it a little; arrows squeeze the top
// ("擠 squeeze") and stretch the bottom ("拉 stretch").
// `arch`: a stone arch. Arrows carry the weight along the curve to the two ends, and the stones glow.
// `cables`: a suspension bridge. Big cables run over two towers and are tied down at both ends; the road
// hangs on thin cables. Pulses run up the hangers to show the pull.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  beam: '樑橋上擠下拉 Beam: top squeezed, bottom stretched',
  arch: '拱把重量推到兩頭 The arch pushes weight to its ends',
  cables: '路面吊在鋼索上 The road hangs from the cables',
}
const HIGHLIGHT = '#E8A33A'
const PUSH = '#D2694F'
const PULL = '#3C8DD8'
const INK = '#33475B'
const ROAD = 220
const BANK_L = 120
const BANK_R = 520
const WATER = 300

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

// A short arrow head at (x, y), pointing at angle a in degrees.
function Head({ x, y, a, color }: { x: number; y: number; a: number; color: string }) {
  return <path d="M-8 -6L0 0L-8 6" transform={`translate(${x} ${y}) rotate(${a})`} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
}

export default function Bridge({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const beam = focus === 'beam'
  const arch = focus === 'arch'
  const cables = focus === 'cables' || (!beam && !arch)
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // The truck crosses from left to right and back to the start.
  const truck = still ? { x: 0 } : { x: [-150, 150] }
  const truckT: Transition = still ? fade : { duration: 5, repeat: Infinity, ease: 'linear' }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一條河上的三種橋：樑橋的樑架在兩個橋墩上，上面被擠、下面被拉；拱橋把重量沿著拱推到兩頭；吊橋的鋼索跨過兩座高塔，路面吊在下面 Three bridges over one river: a beam bridge on two piers, squeezed on top and stretched below; an arch bridge that carries the weight along its curve to the ends; a suspension bridge with cables over two towers and the road hanging below">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={584} cy={50} r={22} fill="#F6D06B" />

      {/* The river and its two banks. */}
      <rect y={WATER} width="640" height={374 - WATER} fill="#6FB6E6" />
      <motion.path d={`M0 ${WATER + 18}q40 -6 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0`} fill="none" stroke="#BFE6FF" strokeWidth="3"
        initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -80] }} transition={still ? fade : { duration: 4, repeat: Infinity, ease: 'linear' }} />
      <path d={`M0 ${ROAD}H${BANK_L}L${BANK_L + 40} 374H0Z`} fill="#8CCB6A" />
      <path d={`M640 ${ROAD}H${BANK_R}L${BANK_R - 40} 374H640Z`} fill="#8CCB6A" />
      <path d={`M0 ${ROAD + 6}H${BANK_L}L${BANK_L + 40} 374H0Z`} fill="#B08A64" opacity="0.5" />
      <path d={`M640 ${ROAD + 6}H${BANK_R}L${BANK_R - 40} 374H640Z`} fill="#B08A64" opacity="0.5" />
      <Name x={580} y={WATER + 46} zh="河" en="River" fill="#FFFFFF" />

      {/* The beam bridge. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: beam ? 1 : 0 }} transition={fade}>
        <rect x={238} y={ROAD + 14} width={22} height={WATER - ROAD + 10} fill="#B9B3A8" />
        <rect x={380} y={ROAD + 14} width={22} height={WATER - ROAD + 10} fill="#B9B3A8" />
        <Name x={249} y={WATER + 46} zh="橋墩" en="Pier" fill="#FFFFFF" />
        {/* The beam sags a little while the truck is on it. */}
        <motion.path fill="#9AA7B8" stroke="#6B7785" strokeWidth="2"
          initial={{ d: `M${BANK_L} ${ROAD}Q320 ${ROAD} ${BANK_R} ${ROAD}V${ROAD + 16}Q320 ${ROAD + 16} ${BANK_L} ${ROAD + 16}Z` }}
          animate={beam && !still
            ? { d: [`M${BANK_L} ${ROAD}Q320 ${ROAD} ${BANK_R} ${ROAD}V${ROAD + 16}Q320 ${ROAD + 16} ${BANK_L} ${ROAD + 16}Z`, `M${BANK_L} ${ROAD}Q320 ${ROAD + 10} ${BANK_R} ${ROAD}V${ROAD + 16}Q320 ${ROAD + 26} ${BANK_L} ${ROAD + 16}Z`] }
            : { d: `M${BANK_L} ${ROAD}Q320 ${ROAD + 6} ${BANK_R} ${ROAD}V${ROAD + 16}Q320 ${ROAD + 22} ${BANK_L} ${ROAD + 16}Z` }}
          transition={beam && !still ? { duration: 2.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' } : fade} />
        {/* Squeeze arrows on top point in; stretch arrows below point out. */}
        <motion.g initial={{ opacity: 0.4 }} animate={beam && !still ? { opacity: [0.4, 1, 0.4] } : { opacity: 1 }}
          transition={beam && !still ? loop(1.6) : fade}>
          <path d={`M272 ${ROAD - 40}H312M368 ${ROAD - 40}H328`} stroke={PUSH} strokeWidth="3.5" strokeLinecap="round" />
          <Head x={312} y={ROAD - 40} a={0} color={PUSH} />
          <Head x={328} y={ROAD - 40} a={180} color={PUSH} />
          <path d={`M300 ${ROAD + 40}H264M340 ${ROAD + 40}H376`} stroke={PULL} strokeWidth="3.5" strokeLinecap="round" />
          <Head x={264} y={ROAD + 40} a={180} color={PULL} />
          <Head x={376} y={ROAD + 40} a={0} color={PULL} />
        </motion.g>
        <Name x={320} y={ROAD - 82} zh="上面：擠" en="Top: squeeze" fill={PUSH} />
        <Name x={320} y={ROAD + 62} zh="下面：拉" en="Bottom: stretch" fill={PULL} />
      </motion.g>

      {/* The arch bridge. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: arch ? 1 : 0 }} transition={fade}>
        <path d={`M${BANK_L + 30} 330Q320 110 ${BANK_R - 30} 330L${BANK_R - 62} 330Q320 150 ${BANK_L + 62} 330Z`} fill="#C9B79C" stroke="#8E7B62" strokeWidth="2" />
        {/* The stones of the arch. */}
        {Array.from({ length: 11 }, (_, i) => {
          const t = (i + 1) / 12
          const x = (1 - t) * (1 - t) * (BANK_L + 46) + 2 * (1 - t) * t * 320 + t * t * (BANK_R - 46)
          const y = (1 - t) * (1 - t) * 330 + 2 * (1 - t) * t * 130 + t * t * 330
          return (
            <motion.circle key={i} cx={x} cy={y} r={4} initial={false}
              animate={{ fill: arch ? HIGHLIGHT : '#8E7B62' }} transition={fade} />
          )
        })}
        {/* Posts from the arch up to the road. */}
        {[200, 250, 390, 440].map((x) => {
          const t = (x - (BANK_L + 46)) / (BANK_R - BANK_L - 92)
          const y = (1 - t) * (1 - t) * 330 + 2 * (1 - t) * t * 130 + t * t * 330
          return <rect key={x} x={x - 4} y={ROAD + 12} width={8} height={Math.max(0, y - ROAD - 16)} fill="#B9A98F" />
        })}
        <rect x={BANK_L} y={ROAD} width={BANK_R - BANK_L} height={14} fill="#9AA7B8" stroke="#6B7785" strokeWidth="2" />
        {/* Arrows that run down each side of the arch to its ends. */}
        {[0, 1].map((side) => (
          <motion.g key={side} initial={{ opacity: still ? 1 : 0 }}
            animate={arch && !still ? { opacity: [0, 1, 0] } : { opacity: arch ? 1 : 0 }}
            transition={arch && !still ? loop(1.8, side * 0.2) : fade}>
            <path d={side ? `M340 250Q420 266 470 316` : `M300 250Q220 266 170 316`} fill="none" stroke={PUSH} strokeWidth="4" strokeLinecap="round" strokeDasharray="10 8" />
            <Head x={side ? 470 : 170} y={316} a={side ? 45 : 135} color={PUSH} />
          </motion.g>
        ))}
        <Name x={320} y={268} zh="拱" en="Arch" />
        <Name x={96} y={262} zh="推到兩頭" en="Push to the ends" fill={PUSH} />
      </motion.g>

      {/* The suspension bridge. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: cables ? 1 : 0 }} transition={fade}>
        {/* The towers. */}
        {[220, 420].map((x) => (
          <g key={x}>
            <rect x={x - 8} y={86} width={16} height={WATER - 86 + 10} fill="#D2694F" />
            <rect x={x - 12} y={86} width={24} height={8} fill="#A9503B" />
          </g>
        ))}
        <Name x={420} y={56} zh="高塔" en="Tower" />
        {/* The main cable: tied down on each bank, over the towers, sagging between. */}
        <motion.path d={`M60 ${ROAD}L220 90Q320 196 420 90L580 ${ROAD}`} fill="none" strokeWidth="5" initial={false}
          animate={{ stroke: cables ? HIGHLIGHT : '#6B7785' }} transition={fade} />
        <rect x={50} y={ROAD - 6} width={22} height={14} fill="#6B7785" />
        <rect x={568} y={ROAD - 6} width={22} height={14} fill="#6B7785" />
        <Name x={60} y={ROAD - 30} zh="固定" en="Tied down" />
        {/* The hangers from the cable down to the road. */}
        {[250, 280, 310, 340, 370, 400].map((x, i) => {
          const t = (x - 220) / 200
          const y = (1 - t) * (1 - t) * 90 + 2 * (1 - t) * t * 196 + t * t * 90
          return (
            <g key={x}>
              <path d={`M${x} ${y}V${ROAD}`} stroke="#6B7785" strokeWidth="2" />
              <motion.circle cx={x} r={3.5} fill={PULL}
                initial={{ cy: ROAD, opacity: still ? 1 : 0 }}
                animate={cables && !still ? { cy: [ROAD, y], opacity: [0, 1, 0] } : { cy: (ROAD + y) / 2, opacity: cables ? 1 : 0 }}
                transition={cables && !still ? loop(1.4, i * 0.12) : fade} />
            </g>
          )
        })}
        <rect x={BANK_L} y={ROAD} width={BANK_R - BANK_L} height={12} fill="#9AA7B8" stroke="#6B7785" strokeWidth="2" />
        <Name x={320} y={ROAD + 40} zh="路面吊著" en="The road hangs" />
        <Name x={530} y={120} zh="鋼索" en="Cable" />
      </motion.g>

      {/* The truck that drives across. */}
      <motion.g initial={{ x: still ? 0 : -150 }} animate={truck} transition={truckT}>
        <g transform={`translate(320 ${ROAD - 2})`}>
          <rect x={-22} y={-24} width={30} height={20} rx={3} fill="#3C8DD8" />
          <rect x={8} y={-18} width={16} height={14} rx={3} fill="#2A6FB0" />
          <rect x={12} y={-15} width={8} height={6} fill="#BFE6FF" />
          <circle cx={-12} cy={-3} r={5} fill={INK} />
          <circle cx={14} cy={-3} r={5} fill={INK} />
        </g>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
