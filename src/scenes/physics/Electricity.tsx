import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// A power plant sends electricity along power lines on two towers to a house. `safety` puts a
// friendly "hands off" sign over the wall socket, `circuit` closes the switch so dots run round the
// loop and the bulb lights, and `power-plant` sends dots along the lines to the house. With reduced
// motion nothing moves: the line dots sit still, and the switch is closed with the bulb lit.

const LINE = [[130, 226], [205, 176], [325, 176], [420, 206]]
const LOOP = { x: 440, y: 216, w: 110, h: 76 }
// Points round the circuit loop, clockwise from the bulb.
const ROUND = [[495, 216], [550, 216], [550, 292], [440, 292], [440, 216], [495, 216]]
const LABELS: Record<string, string> = {
  safety: '不要碰插座 Never touch sockets',
  circuit: '電路 A circuit',
  'power-plant': '發電廠 Power plant',
}

function Tower({ x }: { x: number }) {
  return (
    <g stroke="#6B7785" strokeWidth="5" strokeLinecap="round" fill="none">
      <path d={`M${x - 22} 330L${x} 176L${x + 22} 330`} />
      <path d={`M${x - 26} 190h52M${x - 15} 250h30M${x - 12} 270l24 30M${x + 12} 270l-24 30`} />
    </g>
  )
}

export default function Electricity({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const on = focus === 'circuit'
  const flow = focus === 'power-plant'
  const safety = focus === 'safety'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="發電廠、電線、房子、電路和插座 A power plant, power lines, a house, a circuit and a wall socket">
      <rect width="640" height="420" fill="#DDF1FF" />
      <rect y="328" width="640" height="46" fill="#8CCB6A" />

      {/* The power plant. */}
      <motion.g animate={{ scale: flow ? 1.06 : 1 }} transition={{ duration: still ? 0 : 0.5 }}>
        <rect x={30} y={222} width={100} height={108} rx={6} fill="#C98A4B" />
        <rect x={42} y={186} width={22} height={40} fill="#A86F37" />
        <path d="M86 244l-14 30h14l-8 30l24-38h-14l10-22z" fill="#FFD76A" />
      </motion.g>

      {/* The power lines. */}
      <Tower x={205} />
      <Tower x={325} />
      <path d={`M${LINE.map(([x, y]) => `${x} ${y}`).join('L')}`} fill="none" stroke="#33291F" strokeWidth="3" />
      {flow && [0, 1, 2, 3].map((i) => (
        <motion.circle key={i} r={7} fill="#FFB020"
          initial={false}
          animate={still
            ? { cx: LINE[i][0], cy: LINE[i][1] }
            : { cx: LINE.map(([x]) => x), cy: LINE.map(([, y]) => y) }}
          transition={still ? { duration: 0 } : { duration: 2.4, delay: i * 0.6, repeat: Infinity, ease: 'linear' }} />
      ))}

      {/* The house. */}
      <rect x={420} y={190} width={190} height={140} fill="#FFF3DE" stroke="#C98A4B" strokeWidth="4" />
      <path d="M406 194l109-62l109 62z" fill="#B8352B" />

      {/* A circuit with a bulb and a switch. */}
      <motion.rect x={LOOP.x} y={LOOP.y} width={LOOP.w} height={LOOP.h} rx={8} fill="none" stroke="#6B7785" strokeWidth="5"
        animate={{ stroke: on ? '#E8A33A' : '#6B7785' }} transition={{ duration: still ? 0 : 0.4 }} />
      <rect x={483} y={286} width={30} height={12} fill="#FFF3DE" />
      <circle cx={483} cy={292} r={4} fill="#33291F" />
      <circle cx={513} cy={292} r={4} fill="#33291F" />
      <motion.line x1={483} y1={292} x2={513} y2={292} stroke="#33291F" strokeWidth="5" strokeLinecap="round"
        style={{ transformOrigin: '0% 50%' }}
        animate={{ rotate: on ? 0 : -35 }} transition={{ duration: still ? 0 : 0.5 }} />
      <motion.circle cx={495} cy={210} r={16} fill="#F4F1EA" stroke="#6B7785" strokeWidth="3"
        animate={{ fill: on ? '#FFE66B' : '#F4F1EA', scale: on ? 1.15 : 1 }} transition={{ duration: still ? 0 : 0.5, delay: on && !still ? 0.4 : 0 }} />
      {on && !still && [0, 1, 2].map((i) => (
        <motion.circle key={i} r={5} fill="#FFB020"
          initial={false}
          animate={{ cx: ROUND.map(([x]) => x), cy: ROUND.map(([, y]) => y) }}
          transition={{ duration: 3, delay: 0.5 + i, repeat: Infinity, ease: 'linear' }} />
      ))}

      {/* The wall socket, with a hands-off sign when it is the focus. */}
      <motion.g animate={{ scale: safety ? 1.15 : 1 }} transition={{ duration: still ? 0 : 0.5 }}>
        <rect x={568} y={288} width={32} height={36} rx={6} fill="#FFFFFF" stroke="#9AA3AD" strokeWidth="3" />
        <rect x={576} y={298} width={4} height={12} rx={2} fill="#33291F" />
        <rect x={588} y={298} width={4} height={12} rx={2} fill="#33291F" />
      </motion.g>
      {safety && (
        <motion.g initial={{ opacity: still ? 1 : 0, y: still ? 0 : 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: still ? 0 : 0.6 }}>
          <rect x={572} y={236} width={10} height={22} rx={5} fill="#F2C9A0" />
          <rect x={570} y={252} width={26} height={20} rx={8} fill="#F2C9A0" />
          <circle cx={584} cy={252} r={22} fill="none" stroke="#E0463A" strokeWidth="5" />
          <path d="M569 237l30 30" stroke="#E0463A" strokeWidth="5" strokeLinecap="round" />
        </motion.g>
      )}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
