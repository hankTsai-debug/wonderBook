import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A building cut open. On top, a machine room holds the motor and the big wheel (sheave). Ropes run
// over the wheel: the car hangs on the left, the counterweight on the right. `motor` turns the wheel
// and the car rises. `counterweight` moves the car up while the counterweight goes down, next to a
// small seesaw. The looping parts start from a set `initial` value: with `initial={false}` Motion
// jumps to the last keyframe on first load and the loop never starts. `safety` clamps the safety brake on the rails, then shows a fast elevator in 台北101
// and a stairs sign. With reduced motion everything stays still at its end position.

// The sheave turns about (210, 65). Its edges are at x = 184 (the car rope) and x = 236.
const SHEAVE = { x: 210, y: 65, r: 26 }
// The car is drawn at its lowest place; it moves up by RISE. The counterweight does the opposite.
const RISE = 160
const LABELS: Record<string, string> = {
  motor: '馬達轉動輪子 A motor turns the wheel',
  counterweight: '配重往下，車廂往上 Weight down, car up',
  safety: '安全煞車夾住軌道 The brake grips the rails',
}
const FLOORS = [165, 230, 295]
const HIGHLIGHT = '#E8A33A'

export default function Elevator({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const motor = focus === 'motor'
  const counterweight = focus === 'counterweight'
  const safety = focus === 'safety'
  const moving = (motor || counterweight) && !still
  const fade = { duration: still ? 0 : 0.5 }
  // How far the car is up: a loop while it moves, the top with reduced motion, halfway for safety.
  const up = moving ? [0, 1, 1, 0, 0] : safety ? 0.5 : motor || counterweight ? 1 : 0
  const loop: Transition = { duration: 7, times: [0, 0.4, 0.55, 0.9, 1], repeat: Infinity, ease: 'easeInOut' }
  const ride = (sign: number) =>
    Array.isArray(up) ? { y: up.map((u) => sign * u * RISE) } : { y: sign * up * RISE }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="大樓剖面：機房裡的馬達和輪子、電梯車廂、配重、軌道和安全煞車，旁邊是台北101和樓梯標誌 A building cut open: a motor and wheel in the machine room, the elevator car, the counterweight, rails and a safety brake, with Taipei 101 and a stairs sign beside it">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={364} width="640" height="10" fill="#8CCB6A" />

      {/* The building, cut open. Floors on both sides of the shaft. */}
      <rect x={40} y={100} width={300} height={264} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="3" />
      {FLOORS.map((y) => (
        <g key={y}>
          <rect x={40} y={y} width={100} height={6} fill="#B8C2CE" />
          <rect x={260} y={y} width={80} height={6} fill="#B8C2CE" />
          <rect x={62} y={y - 46} width={48} height={30} rx={4} fill="#BFE6FF" />
          <rect x={280} y={y - 46} width={40} height={30} rx={4} fill="#BFE6FF" />
        </g>
      ))}
      <rect x={62} y={318} width={48} height={30} rx={4} fill="#BFE6FF" />
      <rect x={280} y={318} width={40} height={30} rx={4} fill="#BFE6FF" />
      {/* The shaft. */}
      <rect x={140} y={100} width={120} height={264} fill="#C9D3DE" />

      {/* Guide rails for the car. */}
      {[145, 223].map((x) => (
        <motion.rect key={x} x={x - 2} y={100} width={4} height={264} initial={false}
          animate={{ fill: safety ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      ))}

      {/* The machine room on top. */}
      <rect x={76} y={28} width={264} height={72} rx={6} fill="#DCE2EA" stroke="#9AA7B8" strokeWidth="3" />
      <line x1={SHEAVE.x} y1={SHEAVE.y} x2={268} y2={SHEAVE.y} stroke="#6B7785" strokeWidth="6" />
      <motion.rect x={262} y={46} width={54} height={36} rx={6} initial={false}
        animate={{ fill: motor ? HIGHLIGHT : '#7D8FA6' }} transition={fade} />
      <text x={289} y={95} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">馬達 Motor</text>
      <text x={130} y={70} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">輪子 Wheel</text>

      {/* The ropes and what hangs on them. The clip hides each rope above the wheel. */}
      <clipPath id="elevator-ropes">
        <rect x={140} y={SHEAVE.y} width={120} height={300} />
      </clipPath>
      <g clipPath="url(#elevator-ropes)">
        {/* The car, drawn at the bottom of the shaft. */}
        <motion.g initial={{ y: 0 }} animate={ride(-1)} transition={moving ? loop : fade}>
          <line x1={184} y1={0} x2={184} y2={280} stroke="#4A4A4A" strokeWidth="3" />
          <rect x={150} y={280} width={68} height={80} rx={6} fill="#2F6FD6" />
          <rect x={158} y={290} width={52} height={48} rx={4} fill="#DDF1FF" />
          <circle cx={184} cy={304} r={7} fill="#F2C9A0" />
          <rect x={177} y={311} width={14} height={20} rx={5} fill="#E0463A" />
          {/* Safety brake shoes on both sides of the car. They close on the rails for `safety`. */}
          {[-1, 1].map((side) => (
            <motion.rect key={side} y={340} width={8} height={16} rx={2} initial={false}
              animate={{ x: side < 0 ? (safety ? 146 : 150) : (safety ? 214 : 210), fill: safety ? '#D2342B' : '#9AA7B8' }}
              transition={safety && !still ? { duration: 0.4, delay: 0.6 } : fade} />
          ))}
        </motion.g>
        {/* The counterweight, drawn at the top of its path. */}
        <motion.g initial={{ y: 0 }} animate={ride(1)} transition={moving ? loop : fade}>
          <line x1={236} y1={-200} x2={236} y2={120} stroke="#4A4A4A" strokeWidth="3" />
          <motion.rect x={226} y={120} width={20} height={64} rx={3} initial={false}
            animate={{ fill: counterweight ? HIGHLIGHT : '#5B6573' }} transition={fade} />
        </motion.g>
      </g>

      {/* The sheave, over everything so the ropes seem to wrap it. */}
      <motion.g initial={{ rotate: 0 }}
        animate={moving ? { rotate: [0, -360, -360, 0, 0] } : { rotate: 0 }}
        transition={moving ? loop : { duration: 0 }}>
        <motion.circle cx={SHEAVE.x} cy={SHEAVE.y} r={SHEAVE.r} fill="#F4F1EA" strokeWidth="6" initial={false}
          animate={{ stroke: motor ? HIGHLIGHT : '#6B7785' }} transition={fade} />
        <path d={`M${SHEAVE.x - 18} ${SHEAVE.y}h36M${SHEAVE.x} ${SHEAVE.y - 18}v36`} stroke="#6B7785" strokeWidth="4" />
      </motion.g>

      {/* Counterweight: a small seesaw. One end goes up while the other goes down. */}
      <motion.g initial={false} animate={{ opacity: counterweight ? 1 : 0 }} transition={fade}>
        <motion.g initial={{ rotate: -12 }}
          animate={counterweight && !still ? { rotate: [-12, 12, 12, -12, -12] } : { rotate: counterweight ? 12 : 0 }}
          transition={counterweight && !still ? loop : fade}>
          <rect x={370} y={156} width={100} height={8} rx={4} fill="#A86F37" />
          <rect x={372} y={136} width={22} height={20} rx={3} fill="#2F6FD6" />
          <rect x={448} y={132} width={18} height={24} rx={3} fill={HIGHLIGHT} />
        </motion.g>
        <path d="M420 162l14 24h-28z" fill="#6B7785" />
        <text x={420} y={208} textAnchor="middle" fontSize="14" fontWeight="800" fill="#33475B">像蹺蹺板 Like a seesaw</text>
      </motion.g>

      {/* Safety: 台北101 with a fast elevator, then a stairs sign. */}
      <motion.g initial={false} animate={{ opacity: safety ? 1 : 0 }}
        transition={safety && !still ? { duration: 0.6, delay: 1.4 } : fade}>
        <path d="M545 30v24" stroke="#5B6573" strokeWidth="4" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${527 - i * 0.5} ${60 + i * 30}h${36 + i}l6 30h${-48 - i}z`} fill="#6E8FA8" stroke="#E0E7EF" strokeWidth="2" />
        ))}
        <rect x={520} y={300} width={50} height={64} fill="#5E7E96" />
        <rect x={543} y={64} width={4} height={300} fill="#DCE2EA" />
        <motion.rect x={540} width={10} height={14} rx={2} fill="#FFD23F"
          animate={safety && !still ? { y: [340, 70, 70, 340] } : { y: 70 }}
          transition={safety && !still ? { duration: 3, times: [0, 0.25, 0.8, 1], repeat: Infinity, delay: 1.6, ease: 'easeIn' } : fade} />
        <text x={545} y={22} textAnchor="middle" fontSize="14" fontWeight="800" fill="#33475B">台北101 Taipei 101</text>
        <text x={445} y={70} textAnchor="middle" fontSize="14" fontWeight="800" fill="#33475B">5 → 89 樓 37 秒</text>
        <text x={445} y={90} textAnchor="middle" fontSize="14" fontWeight="800" fill="#33475B">5F → 89F in 37 s</text>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: safety ? 1 : 0 }}
        transition={safety && !still ? { duration: 0.6, delay: 2.4 } : fade}>
        <rect x={380} y={262} width={110} height={88} rx={10} fill="#2E8B57" />
        <path d="M398 318h16v-14h16v-14h16v-14h16" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" />
        <text x={435} y={340} textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">樓梯 Stairs</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
