import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../../physics/Label.tsx'
import type { SceneProps } from '../../types.ts'

// A red steel cantilever bridge over a deep gorge, in the style of the Forth Bridge. Two piers stand in
// the river; from each, a stiff arm reaches out both ways, held by a top tube and a curved bottom tube.
// A short middle span sits between the tips of the two inner arms.
// `arm`: the arms grow out from each pier and glow; a little diver bounces on one tip, like a diving
// board. The middle span is not there yet.
// `center-span`: the middle span rises up between the two arm tips and glows; then a train crosses.
// `pier`: no props stand in the water below; the piers glow, and the arms on each pier tip gently like
// a seesaw and settle, balanced.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  arm: '手臂像跳水板伸出去 Arms reach out like diving boards',
  'center-span': '兩隻手臂抬著中間那段 Two arms hold up the middle',
  pier: '下面不用撐，兩邊互相平衡 No props: the arms balance',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const RED = '#B5452F'
const ROAD = 200
const PIERS = [200, 440]
const ARM = 80
const TOP = 110
const BASE = 250
const MID_A = PIERS[0] + ARM
const MID_B = PIERS[1] - ARM

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

/** One pier's pair of arms: a top tube, a curved bottom tube, bracing, and the road between them. */
function Cantilever({ p, glow }: { p: number; glow: boolean }) {
  const tipTop = ROAD - 4
  const tipBot = ROAD + 10
  const top = (s: number, f: number) => [p + s * ARM * f, TOP + (tipTop - TOP) * f] as const
  const bottom = (s: number, u: number) => {
    const x = (1 - u) * (1 - u) * p + 2 * u * (1 - u) * (p + (s * ARM) / 2) + u * u * (p + s * ARM)
    const y = (1 - u) * (1 - u) * BASE + 2 * u * (1 - u) * BASE + u * u * tipBot
    return [x, y] as const
  }
  const chord = glow ? HIGHLIGHT : RED
  return (
    <g>
      {[-1, 1].map((s) => {
        const zig = [top(s, 0), bottom(s, 0.35), top(s, 0.5), bottom(s, 0.72), top(s, 0.85), bottom(s, 0.95)]
        return (
          <g key={s}>
            <path d={`M${zig.map(([x, y]) => `${x} ${y}`).join('L')}`} fill="none" stroke={RED} strokeWidth="3" />
            <path d={`M${p} ${TOP}L${p + s * ARM} ${tipTop}`} stroke={chord} strokeWidth={glow ? 7 : 6} strokeLinecap="round" />
            <path d={`M${p} ${BASE}Q${p + (s * ARM) / 2} ${BASE} ${p + s * ARM} ${tipBot}`} fill="none" stroke={chord} strokeWidth={glow ? 8 : 7} strokeLinecap="round" />
          </g>
        )
      })}
      <path d={`M${p} ${TOP}V${BASE}`} stroke={RED} strokeWidth="7" />
      <rect x={p - ARM} y={ROAD} width={ARM * 2} height={8} fill="#9AA7B8" stroke="#6B7785" strokeWidth="1.5" />
    </g>
  )
}

function Train() {
  return (
    <g>
      {[0, 56].map((x) => (
        <g key={x}>
          <rect x={x} y={ROAD - 18} width={52} height={17} rx={4} fill="#F5F0E4" stroke={INK} strokeWidth="1.5" />
          <rect x={x} y={ROAD - 9} width={52} height={3} fill="#3C8DD8" />
          {[6, 20, 34].map((w) => <rect key={w} x={x + w} y={ROAD - 15} width={10} height={5} rx={1} fill="#3C5A78" />)}
        </g>
      ))}
    </g>
  )
}

export default function CantileverBridge({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const span = focus === 'center-span'
  const pier = focus === 'pier'
  const arm = !span && !pier
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // arm: the arms grow out over 8 seconds, stay, and fold back at the end.
  const growing = arm && !still
  // center-span: the middle span rises in, then the train crosses; 9 seconds.
  const lifting = span && !still
  // pier: the arms rock like a seesaw and settle, every 6 seconds.
  const rocking = pier && !still
  const armMove = (i: number) => {
    if (growing) return { animate: { scaleX: [0, 0, 1, 1, 0], rotate: 0 }, transition: { duration: 8, repeat: Infinity, times: [0, 0.05, 0.35, 0.92, 1], ease: 'easeOut' } as Transition }
    if (rocking) return { animate: { scaleX: 1, rotate: [0, 3, -2.4, 1.6, -0.8, 0, 0] }, transition: { duration: 6, repeat: Infinity, delay: i * 0.4, times: [0, 0.12, 0.28, 0.42, 0.54, 0.66, 1], ease: 'easeInOut' } as Transition }
    return { animate: { scaleX: 1, rotate: 0 }, transition: fade }
  }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="懸臂橋：很深的峽谷上一座紅色鋼橋，像福斯橋；兩座橋墩各往兩邊伸出硬硬的手臂，像跳水板；兩隻手臂一起抬著中間短短的一段橋，火車開過；水裡不用搭支架，兩邊的手臂像蹺蹺板一樣平衡 A cantilever bridge: a red steel bridge over a deep gorge, like the Forth Bridge; stiff arms reach out both ways from each of two piers, like diving boards; two arms hold up a short middle span, and a train crosses; no props stand in the water, and the arms on each side balance like a seesaw">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={584} cy={50} r={22} fill="#F6D06B" />

      {/* The piers stand in the river at the bottom of the gorge. */}
      {PIERS.map((p) => (
        <rect key={p} x={p - 15} y={BASE} width={30} height={374 - BASE} fill="#B9B3A8"
          stroke={pier ? HIGHLIGHT : '#8E887E'} strokeWidth={pier ? 5 : 2} />
      ))}
      <rect x={110} y={340} width={420} height={34} fill="#6FB6E6" opacity="0.9" />
      <motion.path d="M100 356q30 -5 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#BFE6FF" strokeWidth="3"
        initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -60] }} transition={still ? fade : { duration: 4, repeat: Infinity, ease: 'linear' }} />
      {/* The two sides of the gorge. */}
      <path d={`M0 ${ROAD + 8}H100L134 374H0Z`} fill="#8CCB6A" />
      <path d={`M640 ${ROAD + 8}H540L506 374H640Z`} fill="#8CCB6A" />
      <path d={`M0 ${ROAD + 16}H96L128 374H0Z`} fill="#9C7B5A" opacity="0.6" />
      <path d={`M640 ${ROAD + 16}H544L512 374H640Z`} fill="#9C7B5A" opacity="0.6" />
      {/* The short approach spans from the cliffs to the outer arm tips. */}
      <rect x={0} y={ROAD} width={PIERS[0] - ARM} height={8} fill="#9AA7B8" stroke="#6B7785" strokeWidth="1.5" />
      <rect x={PIERS[1] + ARM} y={ROAD} width={640 - PIERS[1] - ARM} height={8} fill="#9AA7B8" stroke="#6B7785" strokeWidth="1.5" />

      {/* The two cantilevers. */}
      {PIERS.map((p, i) => (
        <motion.g key={p} initial={{ scaleX: 1, rotate: 0 }} {...armMove(i)}>
          <Cantilever p={p} glow={arm} />
        </motion.g>
      ))}

      {/* The middle span: hidden while the arms grow and rock, rising in for `center-span`. */}
      <motion.g initial={{ y: 0, opacity: 1 }}
        animate={lifting ? { y: [130, 130, 0, 0, 0], opacity: [0, 1, 1, 1, 0] } : { y: 0, opacity: span ? 1 : 0 }}
        transition={lifting ? { duration: 9, repeat: Infinity, times: [0, 0.05, 0.3, 0.92, 1], ease: 'easeOut' } : fade}>
        <path d={`M${MID_A} ${ROAD + 8}L${MID_A + 20} ${ROAD - 10}L${MID_A + 40} ${ROAD + 8}L${MID_A + 60} ${ROAD - 10}L${MID_B} ${ROAD + 8}M${MID_A + 20} ${ROAD - 10}H${MID_A + 60}`}
          fill="none" stroke={span ? HIGHLIGHT : RED} strokeWidth="4" strokeLinejoin="round" />
        <rect x={MID_A} y={ROAD} width={MID_B - MID_A} height={8} fill="#9AA7B8" stroke={span ? HIGHLIGHT : '#6B7785'} strokeWidth={span ? 3 : 1.5} />
      </motion.g>

      {/* arm: a little diver bounces on the tip, like on a diving board. */}
      <motion.g initial={{ opacity: 0 }} animate={growing ? { opacity: [0, 0, 1, 1, 0] } : { opacity: arm ? 1 : 0 }}
        transition={growing ? { duration: 8, repeat: Infinity, times: [0, 0.36, 0.4, 0.88, 0.92] } : fade}>
        <motion.g initial={{ y: 0 }} animate={growing ? { y: [0, -14, 0] } : { y: 0 }} transition={growing ? loop(0.9) : fade}>
          <g transform={`translate(${MID_A - 8} ${ROAD})`}>
            <circle cx={0} cy={-20} r={4} fill="#F2C9A0" stroke={INK} strokeWidth="1.5" />
            <path d="M0 -16V-7M0 -7L-3 0M0 -7L3 0M0 -14L-5 -22M0 -14L5 -22" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </motion.g>
        <Name x={70} y={146} zh="懸臂" en="Arm" />
        <Name x={320} y={140} zh="像跳水板" en="Like a diving board" />
      </motion.g>

      {/* center-span: the name, and a train that crosses after the span is in. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: span ? 1 : 0 }} transition={fade}>
        <Name x={320} y={140} zh="中間那段" en="Centre span" />
        <motion.g initial={{ x: still ? 4 : -130 }} animate={lifting ? { x: [-130, -130, 660, 660] } : { x: 4 }}
          transition={lifting ? { duration: 9, repeat: Infinity, times: [0, 0.34, 0.9, 1], ease: 'linear' } : fade}>
          <Train />
        </motion.g>
      </motion.g>

      {/* pier: nothing holds the arms up from below. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: pier ? 1 : 0 }} transition={fade}>
        <Name x={320} y={290} zh="下面不用支架" en="No props below" />
        <Name x={PIERS[0] - 24} y={300} zh="橋墩" en="Pier" anchor="end" />
        <Name x={PIERS[1] + 24} y={300} zh="橋墩" en="Pier" anchor="start" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
