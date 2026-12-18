import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A see-through EasyCard on the left and a station gate on the right. The card shows its wire coil
// (four loops) and its chip. `coil` makes the loops and the chip glow and shows a crossed-out
// battery. `waves` sends wave arcs out of the reader; the card slides close and its coil lights up.
// `talk` holds the card at the reader: dots go back and forth, a green light, "嗶 Beep!", and the
// gate flaps open. With reduced motion everything stays still at its end position.

// The card is drawn at (0, 0) and moved to CARD; it slides right by CLOSE to reach the reader.
const CARD = { x: 60, y: 120, w: 180, h: 114 }
const CLOSE = 150
// The reader panel stands on the left gate cabinet. Waves leave its left side at READER.
const READER = { x: 440, y: 185 }
const LOOPS = [10, 16, 22, 28]
const COPPER = '#B87333'
const HIGHLIGHT = '#E8A33A'
const LABELS: Record<string, string> = {
  coil: '線圈和晶片，沒有電池 A coil and a chip, no battery',
  waves: '電波讓晶片醒過來 Waves wake the chip up',
  talk: '嗶！車資扣好了 Beep! The fare is paid',
}

export default function EasyCard({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const coil = focus === 'coil'
  const waves = focus === 'waves'
  const talk = focus === 'talk'
  const fade = { duration: still ? 0 : 0.5 }
  // `waves` loops the card in and out; the coil glows while the card is close.
  const loop: Transition = { duration: 5, times: [0, 0.35, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }
  const glowLoop: Transition = { duration: 5, times: [0, 0.3, 0.4, 0.8, 1], repeat: Infinity }
  const sliding = waves && !still
  const cardX = sliding ? [0, CLOSE, CLOSE, 0] : waves || talk ? CLOSE : 0
  const lit = coil || waves || talk
  const coilAnimate = sliding
    ? { stroke: [COPPER, COPPER, HIGHLIGHT, HIGHLIGHT, COPPER] }
    : coil && !still
      ? { stroke: HIGHLIGHT, strokeWidth: [2.5, 4.5, 2.5] }
      : { stroke: lit ? HIGHLIGHT : COPPER, strokeWidth: 2.5 }
  const coilTransition: Transition = sliding
    ? glowLoop
    : coil && !still
      ? { strokeWidth: { duration: 1.6, repeat: Infinity }, stroke: fade }
      : fade
  const glowAnimate = sliding ? { opacity: [0, 0, 0.9, 0.9, 0] } : { opacity: lit ? 0.9 : 0 }
  // The gate's answer in `talk` comes after the dots have gone back and forth for a moment.
  const answer = talk && !still ? { duration: 0.4, delay: 1.4 } : fade
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="透明的悠遊卡，看得到線圈和晶片，旁邊是捷運閘門和讀卡機 A see-through EasyCard showing its coil and chip, next to an MRT gate with a card reader">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={364} width="640" height="10" fill="#B8C2CE" />

      {/* MRT sign. */}
      <rect x={540} y={24} width={90} height={32} rx={8} fill="#2F6FD6" />
      <text x={585} y={46} textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">捷運 MRT</text>

      {/* The gate: two cabinets with flaps between them. The flaps slide away in `talk`. */}
      <rect x={430} y={240} width={80} height={124} rx={8} fill="#7D8FA6" />
      <rect x={580} y={240} width={50} height={124} rx={8} fill="#7D8FA6" />
      <motion.rect y={270} height={30} rx={8} fill="#D2342B" initial={false}
        animate={{ x: 510, width: talk ? 6 : 36 }} transition={answer} />
      <motion.rect y={270} height={30} rx={8} fill="#D2342B" initial={false}
        animate={{ x: talk ? 574 : 544, width: talk ? 6 : 36 }} transition={answer} />
      <text x={470} y={350} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">閘門 Gate</text>

      {/* The reader panel and its light. */}
      <rect x={440} y={140} width={60} height={100} rx={10} fill="#33475B" />
      <rect x={450} y={152} width={40} height={50} rx={6} fill="#5B7FA6" />
      <path d="M460 170h20M460 178h20M460 186h12" stroke="#DCE6FB" strokeWidth="3" strokeLinecap="round" />
      <motion.circle cx={470} cy={222} r={8} initial={false}
        animate={{ fill: talk ? '#3BC15A' : '#9AA7B8' }} transition={answer} />
      <text x={470} y={130} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">讀卡機 Reader</text>

      {/* Waves: arcs leave the reader's left side, one after another. */}
      {[18, 34, 50].map((r, i) => (
        <motion.path key={r} d={`M${READER.x} ${READER.y - r}A${r} ${r} 0 0 0 ${READER.x} ${READER.y + r}`}
          fill="none" stroke={HIGHLIGHT} strokeWidth="5" strokeLinecap="round" initial={false}
          animate={waves && !still ? { opacity: [0, 1, 0] } : { opacity: waves ? 0.9 : 0 }}
          transition={waves && !still ? { duration: 1.5, repeat: Infinity, delay: i * 0.4 } : fade} />
      ))}
      <motion.text x={365} y={290} textAnchor="middle" fontSize="14" fontWeight="800" fill="#9A5B00"
        initial={false} animate={{ opacity: waves ? 1 : 0 }} transition={fade}>電波 Waves</motion.text>

      {/* Talk: dots go to the reader (yellow) and back to the card (blue). */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <motion.circle cy={172} r={5} fill="#E8A33A" initial={false}
            animate={talk && !still ? { cx: [392, 436], opacity: [0, 1, 0] } : { cx: 400 + i * 14, opacity: talk ? 1 : 0 }}
            transition={talk && !still ? { duration: 0.8, repeat: Infinity, delay: i * 0.27 } : fade} />
          <motion.circle cy={198} r={5} fill="#2F6FD6" initial={false}
            animate={talk && !still ? { cx: [436, 392], opacity: [0, 1, 0] } : { cx: 400 + i * 14, opacity: talk ? 1 : 0 }}
            transition={talk && !still ? { duration: 0.8, repeat: Infinity, delay: 0.4 + i * 0.27 } : fade} />
        </g>
      ))}
      <motion.g initial={false} animate={{ opacity: talk ? 1 : 0 }} transition={answer}>
        <rect x={420} y={64} width={110} height={40} rx={20} fill="#3BC15A" />
        <path d="M462 104l8 12 8-12z" fill="#3BC15A" />
        <text x={475} y={90} textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">嗶 Beep!</text>
      </motion.g>

      {/* The card, see-through, with its coil and chip. */}
      <g transform={`translate(${CARD.x} ${CARD.y})`}>
        <motion.g initial={false} animate={{ x: cardX }} transition={sliding ? loop : fade}>
          <rect width={CARD.w} height={CARD.h} rx={12} fill="#CFE8F7" fillOpacity={0.85} stroke="#2F6FD6" strokeWidth="3" />
          {LOOPS.map((d) => (
            <motion.rect key={d} x={d} y={d} width={CARD.w - 2 * d} height={CARD.h - 2 * d} rx={8}
              fill="none" initial={false} animate={coilAnimate} transition={coilTransition} />
          ))}
          {/* The chip, joined to the inner loop. A glow shows it is awake. */}
          <path d="M70 57h-42M110 57h42" stroke={COPPER} strokeWidth="2.5" />
          <motion.circle cx={90} cy={57} r={30} fill="#FFE07A" initial={false}
            animate={glowAnimate} transition={sliding ? glowLoop : fade} />
          <rect x={70} y={42} width={40} height={30} rx={5} fill="#D9A520" stroke="#8A6A10" strokeWidth="2" />
          <path d="M80 42v30M90 42v30M100 42v30M70 57h40" stroke="#8A6A10" strokeWidth="1.5" />
          <text x={CARD.w / 2} y={-12} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">線圈 Coil</text>
          <text x={CARD.w / 2} y={CARD.h + 22} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">晶片 Chip</text>
        </motion.g>
      </g>

      {/* Coil: no battery inside. */}
      <motion.g initial={false} animate={{ opacity: coil ? 1 : 0 }}
        transition={coil && !still ? { duration: 0.6, delay: 0.8 } : fade}>
        <rect x={80} y={290} width={44} height={24} rx={4} fill="#FFFFFF" stroke="#5B6573" strokeWidth="3" />
        <rect x={124} y={296} width={6} height={12} rx={2} fill="#5B6573" />
        <path d="M74 324l62-44" stroke="#D2342B" strokeWidth="5" strokeLinecap="round" />
        <text x={146} y={308} fontSize="15" fontWeight="800" fill="#33475B">沒有電池 No battery</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
