import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A parking tower cut open. A lift shaft runs up the middle, with a parking slot on each side of every
// floor. `drive-in` drives a car onto the metal tray at the bottom; the driver walks out to the family
// that waits behind the yellow line. `lift` raises the tray and car up the shaft and slides them into the
// empty slot, next to a bookshelf and a Ferris-wheel tower whose cars hang level from a chain loop. `save-space` compares a flat car park
// with a tower on the same land. With reduced motion everything stays still at its end position.

const GROUND = 364
const FLOOR = 50
const LEVELS = 6
const SHAFT = { x: 165, w: 70, mid: 200 }
const LEFT = 117
const RIGHT = 283
// The empty slot the car goes to: left side, 3 floors up.
const TARGET = { dx: LEFT - SHAFT.mid, dy: -3 * FLOOR }
// Where the car starts for `drive-in`, outside the door, as an offset from the shaft.
const OUTSIDE = 160
const LABELS: Record<string, string> = {
  'drive-in': '車停上車台板 Park on the tray',
  lift: '升降機把車送進車位 A lift puts the car away',
  'save-space': '疊起來，停更多車 Stack up, park more',
}
const COLORS = ['#E0463A', '#2F6FD6', '#2E8B57', '#F2A541', '#8A5CC2', '#3FA7B5', '#D9677F', '#6B7785', '#C9A227', '#4A7BB7']
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'

// The Ferris-wheel tower's chain loop: straight sides from y 142 to 194 at x 538 and 598, joined by half
// circles of radius 30. loopPoint(u) is the point a share u (0 to 1) of the way round, clockwise from the top.
const LOOP_STEPS = 48
const PALLETS = [0, 1, 2, 3, 4, 5]
function loopPoint(u: number): [number, number] {
  const r = 30, side = 52, arc = Math.PI * r, total = 2 * side + 2 * arc
  let d = (((u % 1) + 1) % 1) * total
  if (d < arc / 2) { const a = d / r; return [568 + r * Math.sin(a), 142 - r * Math.cos(a)] }
  d -= arc / 2
  if (d < side) return [598, 142 + d]
  d -= side
  if (d < arc) { const a = d / r; return [568 + r * Math.cos(a), 194 + r * Math.sin(a)] }
  d -= arc
  if (d < side) return [538, 194 - d]
  d -= side
  const a = d / r
  return [568 - r * Math.cos(a), 142 - r * Math.sin(a)]
}

// A car seen from the side, standing on y. Its middle is at x.
function Car({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path d={`M${x - 18} ${y - 15}l6 -9h22l6 9z`} fill={color} />
      <path d={`M${x - 10} ${y - 15}l3 -6h7v6zM${x + 3} ${y - 15}v-6h6l4 6z`} fill="#DDF1FF" />
      <rect x={x - 30} y={y - 16} width={60} height={11} rx={4} fill={color} />
      <circle cx={x - 18} cy={y - 4} r={5} fill="#333" />
      <circle cx={x + 18} cy={y - 4} r={5} fill="#333" />
    </g>
  )
}

// A person standing on the ground at x. `size` 1 is a grown-up; a child is smaller.
function Person({ x, size, shirt }: { x: number; size: number; shirt: string }) {
  const h = 54 * size
  return (
    <g>
      <circle cx={x} cy={GROUND - h + 7 * size} r={7 * size} fill="#F2C9A0" />
      <rect x={x - 7 * size} y={GROUND - h + 15 * size} width={14 * size} height={22 * size} rx={5 * size} fill={shirt} />
      <rect x={x - 6 * size} y={GROUND - h + 36 * size} width={5 * size} height={18 * size} fill="#3B4A5C" />
      <rect x={x + 1 * size} y={GROUND - h + 36 * size} width={5 * size} height={18 * size} fill="#3B4A5C" />
    </g>
  )
}

export default function ParkingTower({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const driveIn = focus === 'drive-in'
  const lift = focus === 'lift'
  const saveSpace = focus === 'save-space'
  const fade = { duration: still ? 0 : 0.5 }
  // The tray (with the car) stays at the bottom for drive-in; it rides up and in for lift; it is parked
  // for save-space.
  const parked = { x: TARGET.dx, y: TARGET.dy }
  const loop: Transition = { duration: 8, times: [0, 0.1, 0.4, 0.55, 0.75, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }
  const trayMove = lift && !still
    ? { x: [0, 0, 0, TARGET.dx, TARGET.dx, 0, 0], y: [0, 0, TARGET.dy, TARGET.dy, TARGET.dy, TARGET.dy, 0] }
    : lift || saveSpace ? parked : { x: 0, y: 0 }
  const carIn = driveIn && !still ? { x: [OUTSIDE, 0] } : { x: 0 }
  const driverWalk = driveIn && !still
    ? { x: [SHAFT.mid - 480, SHAFT.mid - 480, 0], opacity: [0, 1, 1] }
    : { x: 0, opacity: 1 }
  // Every slot except the bottom right (the way in) and the empty target slot has a parked car.
  const slots: { x: number; k: number }[] = []
  for (let k = 0; k < LEVELS; k++) {
    if (k !== 3) slots.push({ x: LEFT, k })
    if (k !== 0) slots.push({ x: RIGHT, k })
  }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="停車塔剖面：中間的升降機井、兩邊一層一層停好的車、門口的車台板，旁邊有在黃線外等的一家人、書架和摩天輪，還有平面停車場和停車塔的比較 A parking tower cut open: a lift shaft in the middle, parked cars on each floor on both sides and a tray at the door, with a family waiting behind a yellow line, a bookshelf, a Ferris wheel and a flat car park next to a tower">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={GROUND} width="640" height="10" fill="#8CCB6A" />

      {/* The tower, cut open. */}
      <text x={200} y={36} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>停車塔 Parking tower</text>
      <rect x={60} y={46} width={280} height={14} rx={4} fill="#7D8FA6" />
      <motion.rect x={70} y={GROUND - LEVELS * FLOOR} width={260} height={LEVELS * FLOOR} fill="#F4F1EA" strokeWidth="4"
        initial={false} animate={{ stroke: saveSpace ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      {/* The way in: an open door on the right of the bottom floor. */}
      <rect x={326} y={GROUND - FLOOR + 6} width={10} height={FLOOR - 6} fill="#E0E7EF" />
      {Array.from({ length: LEVELS - 1 }, (_, i) => GROUND - (i + 1) * FLOOR).map((y) => (
        <g key={y}>
          <rect x={70} y={y - 3} width={SHAFT.x - 70} height={6} fill="#B8C2CE" />
          <rect x={SHAFT.x + SHAFT.w} y={y - 3} width={330 - SHAFT.x - SHAFT.w} height={6} fill="#B8C2CE" />
        </g>
      ))}
      {/* The lift shaft and its rails. */}
      <rect x={SHAFT.x} y={GROUND - LEVELS * FLOOR} width={SHAFT.w} height={LEVELS * FLOOR} fill="#C9D3DE" />
      {[SHAFT.x + 3, SHAFT.x + SHAFT.w - 3].map((x) => (
        <motion.rect key={x} x={x - 2} y={GROUND - LEVELS * FLOOR} width={4} height={LEVELS * FLOOR} initial={false}
          animate={{ fill: lift ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      ))}

      {slots.map((s, i) => (
        <g key={`${s.x}-${s.k}`}>
          <rect x={s.x - 38} y={GROUND - s.k * FLOOR - 7} width={76} height={4} fill="#8C97A5" />
          <Car x={s.x} y={GROUND - s.k * FLOOR - 7} color={COLORS[i % COLORS.length]} />
        </g>
      ))}

      {/* The moving tray with its car. It starts at the bottom of the shaft. */}
      <motion.g initial={false} animate={trayMove} transition={lift && !still ? loop : fade}>
        <motion.rect x={SHAFT.mid - 38} y={GROUND - 7} width={76} height={6} rx={2} initial={false}
          animate={{ fill: driveIn || lift ? HIGHLIGHT : '#8C97A5' }} transition={fade} />
        <motion.g initial={false} animate={carIn} transition={driveIn && !still ? { duration: 1.4, ease: 'easeOut' } : fade}>
          <Car x={SHAFT.mid} y={GROUND - 7} color="#FFD23F" />
        </motion.g>
      </motion.g>

      {/* The yellow line on the ground, and the family waiting behind it. */}
      <motion.rect x={432} y={GROUND - 3} width={28} height={10} rx={2} fill="#FFD23F" strokeWidth="2" initial={false}
        animate={{ stroke: driveIn || saveSpace ? '#B8860B' : '#FFD23F' }} transition={fade} />
      {/* The way in. */}
      <text x={RIGHT} y={GROUND - FLOOR + 22} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>入口 Way in</text>
      <motion.g initial={false} animate={{ opacity: driveIn || saveSpace ? 1 : 0 }} transition={fade}>
        <text x={530} y={278} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK}>在黃線外等</text>
        <text x={530} y={295} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK}>Wait behind the line</text>
      </motion.g>
      <Person x={530} size={1} shirt="#2F6FD6" />
      <Person x={556} size={0.7} shirt="#E0463A" />
      {/* Holding hands. */}
      <path d={`M537 ${GROUND - 32}q10 6 13 2`} fill="none" stroke="#F2C9A0" strokeWidth="3" strokeLinecap="round" />
      {/* The driver, who walks out of the tower after parking. */}
      <motion.g initial={false} animate={driverWalk}
        transition={driveIn && !still ? { duration: 3.4, times: [0, 0.45, 1], ease: 'easeInOut' } : fade}>
        <Person x={480} size={1} shirt="#2E8B57" />
      </motion.g>

      {/* Lift: a book goes onto a high shelf, and a tower that turns like a Ferris wheel. */}
      <motion.g initial={false} animate={{ opacity: lift ? 1 : 0 }} transition={fade}>
        <rect x={380} y={110} width={110} height={110} rx={4} fill="none" stroke="#A86F37" strokeWidth="5" />
        {[146, 183].map((y) => <rect key={y} x={380} y={y} width={110} height={4} fill="#A86F37" />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={390 + i * 14} y={190} width={10} height={28} fill={COLORS[i]} />)}
        {[0, 1, 2].map((i) => <rect key={i} x={430 + i * 14} y={155} width={10} height={28} fill={COLORS[i + 4]} />)}
        {[0, 1].map((i) => <rect key={i} x={390 + i * 14} y={118} width={10} height={28} fill={COLORS[i + 7]} />)}
        <motion.rect y={118} width={10} height={28} fill="#FFD23F"
          animate={lift && !still ? { x: [470, 470, 418, 418, 470, 470] } : { x: 418 }}
          transition={lift && !still ? { duration: 8, times: [0, 0.4, 0.55, 0.75, 0.85, 1], repeat: Infinity } : fade} />
        <text x={435} y={242} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>像把書放上書架</text>
        <text x={435} y={258} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Like a book on a shelf</text>

        <text x={568} y={66} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>摩天輪式</text>
        <text x={568} y={82} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Ferris-wheel type</text>
        {/* Drawn 1.4 times bigger, so the cars on it can be seen. */}
        <g transform="translate(568 176) scale(1.4) translate(-568 -168)">
        <rect x={538} y={112} width={60} height={112} rx={30} fill="none" stroke="#6B7785" strokeWidth="4" />
        {/* The chain loop, and 6 cars on trays that ride round it and stay level, as in a real tower. */}
        {[142, 194].map((cy) => (
          <g key={cy}>
            <circle cx={568} cy={cy} r={4} fill="#6B7785" />
          </g>
        ))}
        {PALLETS.map((k) => {
          const pts = Array.from({ length: LOOP_STEPS + 1 }, (_, i) => loopPoint((i + k * (LOOP_STEPS / PALLETS.length)) / LOOP_STEPS))
          const rest = pts[0]!
          return (
            <motion.g key={k} initial={false}
              animate={lift && !still ? { x: pts.map((q) => q[0]), y: pts.map((q) => q[1]) } : { x: rest[0], y: rest[1] }}
              transition={lift && !still ? { duration: 12, repeat: Infinity, ease: 'linear' } : fade}>
              <circle cx={0} cy={0} r={2.5} fill="#6B7785" />
              <rect x={-0.75} y={0} width={1.5} height={12} fill="#6B7785" />
              <rect x={-12} y={12} width={24} height={3} rx={1} fill={HIGHLIGHT} />
              <g transform="translate(0 12) scale(0.34)"><Car x={0} y={0} color={COLORS[k + 1]} /></g>
            </motion.g>
          )
        })}
        </g>
      </motion.g>

      {/* Save space: the same land holds 2 cars flat, or many cars in a tower. */}
      <motion.g initial={false} animate={{ opacity: saveSpace ? 1 : 0 }} transition={fade}>
        <text x={420} y={150} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>平面：2 台</text>
        <text x={420} y={166} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Flat: 2 cars</text>
        <rect x={375} y={216} width={90} height={8} fill="#A86F37" />
        <g transform="translate(398 216) scale(0.6) translate(-398 -216)"><Car x={398} y={216} color={COLORS[0]} /></g>
        <g transform="translate(442 216) scale(0.6) translate(-442 -216)"><Car x={442} y={216} color={COLORS[1]} /></g>

        <text x={560} y={52} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>停車塔：好多台</text>
        <text x={560} y={68} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Tower: many cars</text>
        <rect x={515} y={216} width={90} height={8} fill="#A86F37" />
        <rect x={525} y={76} width={70} height={140} fill="none" stroke={HIGHLIGHT} strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <g key={k} transform={`translate(560 ${214 - k * 23}) scale(0.6) translate(-560 ${-(214 - k * 23)})`}>
            <Car x={560} y={214 - k * 23} color={COLORS[k + 2]} />
          </g>
        ))}
        <text x={490} y={246} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>同一塊地 Same land</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
