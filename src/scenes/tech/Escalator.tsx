import { useState } from 'react'
import { motion, useAnimationFrame, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// An escalator cut open from the side. The steps ride on a chain loop: up on top, back down
// underneath, round a gear at each end. A motor under the top floor turns the top gear. A handrail
// loop runs above the steps at the same speed. `loop` lights up the chain, the gears and the motor.
// `flat` lights up the flat steps at both ends and the steps going back underneath, with a close-up
// of the top, where flat steps slide under the comb plate. `handrail` lights up the handrail, a child
// rides up holding it, and a close-up shows feet inside the yellow box (from ESCALATOR_YELLOW_BOX).
// Every step moves by the same clock, so the child stays on one step. With reduced motion the clock
// stops and everything stays still.

const HIGHLIGHT = '#E8A33A'
const P = 30 // the width of one step
const SPEED = 30 // px a second, so one step a second
const LOW = { x: 140, y: 312 } // where the slope starts at the bottom
const HIGH = { x: 440, y: 312 - 300 * Math.tan(Math.PI / 6) } // where the slope ends at the top
const BOTTOM_GEAR = { x: 92, y: 337, r: 25 }
const TOP_GEAR = { x: 510, y: HIGH.y + 25, r: 25 }
const RETURN = 50 // the return run is this far under the top run
const RAIL = 72 // the handrail is this far above the chain

/** The height of the chain's top run at x. */
const chainY = (x: number) =>
  x <= LOW.x ? LOW.y : x >= HIGH.x ? HIGH.y : LOW.y - ((x - LOW.x) * (LOW.y - HIGH.y)) / (HIGH.x - LOW.x)

const CHAIN =
  `M${BOTTOM_GEAR.x} ${LOW.y} L${LOW.x} ${LOW.y} L${HIGH.x} ${HIGH.y} L${TOP_GEAR.x} ${HIGH.y}` +
  ` A25 25 0 0 1 ${TOP_GEAR.x} ${HIGH.y + RETURN}` +
  ` L${HIGH.x} ${HIGH.y + RETURN} L${LOW.x} ${LOW.y + RETURN} L${BOTTOM_GEAR.x} ${LOW.y + RETURN}` +
  ` A25 25 0 0 1 ${BOTTOM_GEAR.x} ${LOW.y}Z`
const RAIL_PATH =
  `M60 ${LOW.y - RAIL} L${LOW.x} ${LOW.y - RAIL} L${HIGH.x} ${HIGH.y - RAIL} L540 ${HIGH.y - RAIL}` +
  ` A9 9 0 0 1 540 ${HIGH.y - RAIL + 18} L${HIGH.x} ${HIGH.y - RAIL + 18} L${LOW.x} ${LOW.y - RAIL + 18}` +
  ` L60 ${LOW.y - RAIL + 18} A9 9 0 0 1 60 ${LOW.y - RAIL}Z`
// The open inside of the escalator, from just above the steps to just under the return run.
const BODY = [
  [66, LOW.y - 14], [LOW.x, LOW.y - 14], [HIGH.x, HIGH.y - 14], [560, HIGH.y - 14],
  [560, HIGH.y + RETURN + 34], [HIGH.x, HIGH.y + RETURN + 34], [LOW.x, LOW.y + RETURN + 12], [66, LOW.y + RETURN + 12],
].map((p) => p.join(' ')).join(' ')
const LABELS: Record<string, string> = {
  loop: '馬達轉動齒輪，鏈條一直轉 A motor turns the gears',
  flat: '到了上面，階梯變平 At the top, the steps go flat',
  handrail: '扶手和階梯一樣快 The handrail keeps pace',
}

/** One step on the top run, its left edge at x: a wedge on the slope, a flat slab at the ends. */
function stepPoints(x: number) {
  const top = Math.min(chainY(x), chainY(x + P)) - 8
  return `${x} ${top} ${x + P} ${top} ${x + P} ${chainY(x + P)} ${x} ${chainY(x)}`
}
/** One step on the return run, upside down: a thin plate hanging under the chain. */
function backPoints(x: number) {
  const a = chainY(x) + RETURN
  const b = chainY(x + P) + RETURN
  return `${x} ${a} ${x + P} ${b} ${x + P} ${b + 7} ${x} ${a + 7}`
}

export default function Escalator({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = focus === 'loop'
  const flat = focus === 'flat'
  const handrail = focus === 'handrail'
  const fade = { duration: still ? 0 : 0.5 }
  // One clock for every moving part. With reduced motion it stays at a time that puts the child
  // halfway up.
  const [time, setTime] = useState(6.3)
  useAnimationFrame((t) => {
    if (!still) setTime(t / 1000)
  })
  const shift = (time * SPEED) % P
  const tops = Array.from({ length: 16 }, (_, k) => 62 + shift + k * P)
  const backs = Array.from({ length: 16 }, (_, k) => 512 - shift - k * P)
  const isFlat = (x: number) => x + P <= LOW.x + 1 || x >= HIGH.x - 1
  // The child rides one step from the bottom to the top in 12 seconds, then starts again.
  const ride = (time * SPEED) % (12 * P)
  const childX = BOTTOM_GEAR.x + 6 + ride
  const childFoot = Math.min(chainY(childX), chainY(childX + P)) - 8
  const childShow = handrail && childX > 100 && childX < 470
  const dash = -(time * SPEED)

  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="手扶梯剖面：階梯裝在一圈鏈條上，上面往上走，下面繞回來，兩頭有齒輪，頂上有馬達，還有一起走的扶手和黃色框框 An escalator cut open: steps on a chain loop go up on top and come back underneath, round a gear at each end, with a motor at the top, a moving handrail and a yellow box on the step">
      <rect width="640" height="420" fill="#E0E7EF" />

      {/* The lower floor, the upper floor and the open inside of the escalator. */}
      <rect x={0} y={LOW.y} width={92} height={62} fill="#B8C2CE" />
      <rect x={0} y={LOW.y} width={92} height={6} fill="#8C99A8" />
      <rect x={500} y={HIGH.y} width={140} height={10} fill="#8C99A8" />
      <rect x={560} y={HIGH.y + 10} width={80} height={226} fill="#B8C2CE" />
      <polygon points={BODY} fill="#C9D3DE" stroke="#9AA7B8" strokeWidth="3" />
      <rect y={364} width="640" height="10" fill="#8CCB6A" />

      {/* The motor under the top floor and its belt to the top gear. */}
      <line x1={TOP_GEAR.x} y1={TOP_GEAR.y} x2={540} y2={HIGH.y + 82} stroke="#4A4A4A" strokeWidth="4" />
      <motion.rect x={515} y={HIGH.y + 66} width={42} height={30} rx={6} initial={false}
        animate={{ fill: loop ? HIGHLIGHT : '#7D8FA6' }} transition={fade} />
      <text x={595} y={HIGH.y + 64} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">馬達</text>
      <text x={595} y={HIGH.y + 80} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Motor</text>

      {/* The chain loop. Its dashes move, so the chain seems to run round. */}
      <motion.path d={CHAIN} fill="none" strokeWidth="5" strokeDasharray="8 5" strokeDashoffset={dash}
        initial={false} animate={{ stroke: loop ? HIGHLIGHT : '#5B6573' }} transition={fade} />

      {/* The steps on top, cut off where they slide under the comb plates. */}
      <clipPath id="escalator-top">
        <rect x={BOTTOM_GEAR.x} y={0} width={TOP_GEAR.x - BOTTOM_GEAR.x - 12} height={LOW.y + 4} />
      </clipPath>
      <g clipPath="url(#escalator-top)">
        {tops.map((x) => (
          <motion.polygon key={x - shift} points={stepPoints(x)} stroke="#4E5A68" strokeWidth="1.5" initial={false}
            animate={{ fill: flat && isFlat(x) ? HIGHLIGHT : '#D4DAE2' }} transition={{ duration: 0.3 }} />
        ))}
        {/* Yellow edges on each step's tread. */}
        {tops.map((x) => (
          <line key={`y${x - shift}`} x1={x + 2} x2={x + P - 2}
            y1={Math.min(chainY(x), chainY(x + P)) - 8} y2={Math.min(chainY(x), chainY(x + P)) - 8}
            stroke="#F2C230" strokeWidth="2" />
        ))}
      </g>
      {/* The steps going back underneath, upside down. */}
      <clipPath id="escalator-back">
        <rect x={BOTTOM_GEAR.x} y={0} width={TOP_GEAR.x - BOTTOM_GEAR.x} height={374} />
      </clipPath>
      <g clipPath="url(#escalator-back)">
        {backs.map((x) => (
          <motion.polygon key={x + shift} points={backPoints(x - P)} initial={false}
            animate={{ fill: flat ? HIGHLIGHT : '#AEB8C4' }} transition={fade} />
        ))}
      </g>

      {/* The gears at both ends. They turn with the chain. */}
      {[BOTTOM_GEAR, TOP_GEAR].map((g) => (
        <g key={g.x} transform={`rotate(${((time * SPEED) / g.r) * (180 / Math.PI)} ${g.x} ${g.y})`}>
          <motion.circle cx={g.x} cy={g.y} r={g.r - 4} fill="#F4F1EA" strokeWidth="6" initial={false}
            animate={{ stroke: loop ? HIGHLIGHT : '#6B7785' }} transition={fade} />
          <path d={`M${g.x - 15} ${g.y}h30M${g.x} ${g.y - 15}v30`} stroke="#6B7785" strokeWidth="4" />
        </g>
      ))}
      <text x={TOP_GEAR.x - 46} y={TOP_GEAR.y + 6} textAnchor="end" fontSize="13" fontWeight="800" fill="#33475B">齒輪 Gear</text>

      {/* The comb plates, where the steps slide under the floor. */}
      {[BOTTOM_GEAR.x - 12, TOP_GEAR.x - 14].map((x, i) => (
        <motion.rect key={x} x={x} y={(i ? HIGH.y : LOW.y) - 5} width={26} height={7} rx={2} initial={false}
          animate={{ fill: flat ? '#D2342B' : '#5B6573' }} transition={fade} />
      ))}

      {/* The glass side and the handrail loop on top of it. */}
      <path d={`M66 ${LOW.y - 14} L${LOW.x} ${LOW.y - 14} L${HIGH.x} ${HIGH.y - 14} L540 ${HIGH.y - 14} L540 ${HIGH.y - RAIL + 14} L${HIGH.x} ${HIGH.y - RAIL + 14} L${LOW.x} ${LOW.y - RAIL + 14} L66 ${LOW.y - RAIL + 14}Z`}
        fill="#BFE6FF" opacity={0.45} />
      <motion.path d={RAIL_PATH} strokeWidth="1" stroke="#222" initial={false}
        animate={{ fill: handrail ? HIGHLIGHT : '#3A3A3A' }} transition={fade} />
      <path d={RAIL_PATH} fill="none" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth="2"
        strokeDasharray="4 26" strokeDashoffset={dash} />

      {/* Handrail: a child rides one step and holds the handrail. */}
      <motion.g initial={false} animate={{ opacity: childShow ? 1 : 0 }} transition={{ duration: 0.3 }}>
        <g transform={`translate(${childX + P / 2} ${childFoot})`}>
          <rect x={-8} y={-4} width={7} height={4} rx={1} fill="#2E3A48" />
          <rect x={2} y={-4} width={7} height={4} rx={1} fill="#2E3A48" />
          <rect x={-6} y={-32} width={5} height={29} fill="#2F6FD6" />
          <rect x={2} y={-32} width={5} height={29} fill="#2F6FD6" />
          <rect x={-9} y={-60} width={18} height={30} rx={6} fill="#E0463A" />
          <line x1={5} y1={-56} x2={17} y2={-76} stroke="#F2C9A0" strokeWidth="5" strokeLinecap="round" />
          <circle cx={0} cy={-71} r={11} fill="#F2C9A0" />
        </g>
      </motion.g>

      {/* Close-up for `flat`: at the top, a flat step slides under the comb plate. */}
      <motion.g initial={false} animate={{ opacity: flat ? 1 : 0 }} transition={fade}>
        <rect x={24} y={20} width={232} height={130} rx={14} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
        <clipPath id="escalator-zoom">
          <rect x={28} y={24} width={224} height={122} rx={11} />
        </clipPath>
        <g clipPath="url(#escalator-zoom)">
          {[0, 1, 2, 3].map((k) => {
            const x = 28 - 70 + ((time * 20) % 70) + k * 70
            return (
              <g key={k}>
                <rect x={x} y={84} width={66} height={20} fill={HIGHLIGHT} stroke="#4E5A68" strokeWidth="1.5" />
                {[0, 1, 2, 3, 4, 5].map((j) => (
                  <line key={j} x1={x + 6 + j * 10} y1={84} x2={x + 6 + j * 10} y2={92} stroke="#4E5A68" strokeWidth="2" />
                ))}
              </g>
            )
          })}
          <rect x={186} y={64} width={70} height={20} fill="#8C99A8" />
          <path d="M150 84h40v-20" fill="#5B6573" />
          {[0, 1, 2, 3, 4].map((j) => (
            <rect key={j} x={156 + j * 7} y={78} width={4} height={10} fill="#D2342B" />
          ))}
          <rect x={150} y={70} width={40} height={12} rx={2} fill="#D2342B" />
          <path d="M44 120h70" stroke="#33475B" strokeWidth="3" markerEnd="url(#escalator-arrow)" />
        </g>
        <defs>
          <marker id="escalator-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0 0L8 4L0 8z" fill="#33475B" />
          </marker>
        </defs>
        <text x={140} y={44} textAnchor="middle" fontSize="14" fontWeight="800" fill="#33475B">平平的階梯 Flat steps</text>
        <text x={186} y={124} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">梳齒板 Comb</text>
      </motion.g>

      {/* Close-up for `handrail`: a step seen from above, with both feet inside the yellow box. */}
      <motion.g initial={false} animate={{ opacity: handrail ? 1 : 0 }} transition={fade}>
        <rect x={24} y={20} width={232} height={130} rx={14} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
        <rect x={60} y={52} width={160} height={70} rx={4} fill="#B8C2CE" />
        {Array.from({ length: 15 }, (_, j) => (
          <line key={j} x1={68 + j * 10} y1={56} x2={68 + j * 10} y2={118} stroke="#9AA7B8" strokeWidth="2" />
        ))}
        <rect x={64} y={56} width={152} height={62} rx={3} fill="none" stroke="#F2C230" strokeWidth="6" />
        <ellipse cx={124} cy={88} rx={10} ry={20} fill="#2E3A48" />
        <ellipse cx={156} cy={88} rx={10} ry={20} fill="#2E3A48" />
        <text x={140} y={42} textAnchor="middle" fontSize="14" fontWeight="800" fill="#33475B">站在黃框裡 Stand in the yellow box</text>
        <text x={140} y={140} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">從上面看 Seen from above</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
