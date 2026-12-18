import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A microwave oven cut open, seen from the front. On the left, the magnetron sits beside the cooking
// box. In the box, a bowl of rice sits on a plate. On the right, the control panel. `waves` lights the
// magnetron and sends dashed waves bouncing between the metal walls, with a side panel: invisible waves,
// like radio waves. `water` warms the rice and shows water molecules in a magnifier, shaking. `safe`
// lights the metal walls, shows a small oven that stops when its door opens, a "no metal spoon" sign and
// a grown-up's hand on the start button. With reduced motion everything stays still.

// The cooking box. Its metal walls are at these edges.
const BOX = { x: 156, y: 90, w: 200, h: 230 }
// The way one wave goes: out of the magnetron, then off the right, left and right walls.
const BOUNCE = 'M150 130L353 175L159 220L353 265L159 300'
// Water molecules in the magnifier: an oxygen ball with two hydrogen balls.
const MOLECULES = [
  { x: 520, y: 160, a: 0 },
  { x: 578, y: 175, a: 60 },
  { x: 535, y: 225, a: 140 },
  { x: 590, y: 235, a: 220 },
]
const LABELS: Record<string, string> = {
  waves: '微波彈來彈去 Waves bounce around',
  water: '水抖動就變熱 Shaking water makes heat',
  safe: '門一開就停 It stops when the door opens',
}
const HIGHLIGHT = '#E8A33A'
const WAVE = '#7A5BD6'
const WARM = '#F07A24'
const METAL = '#8A96A6'

export default function Microwave({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const waves = focus === 'waves'
  const water = focus === 'water'
  const safe = focus === 'safe'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="微波爐剖面：旁邊的磁控管、金屬箱子裡的一碗飯和盤子、控制面板，旁邊有放大的水分子、開門就停的小微波爐和不放金屬湯匙的標誌 A microwave oven cut open: the magnetron at the side, a bowl of rice on a plate in the metal box and the control panel, with water molecules up close, a small oven that stops when its door opens and a no-metal-spoon sign">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={340} width="640" height="34" fill="#C9B79C" />

      {/* The oven body. */}
      <rect x={60} y={70} width={390} height={270} rx={16} fill="#F2F4F7" stroke="#6B7787" strokeWidth="4" />
      {/* The magnetron's room, cut open. */}
      <rect x={76} y={90} width={70} height={230} rx={6} fill="#DDE3EA" />
      <motion.rect x={86} y={150} width={50} height={64} rx={8} initial={false}
        animate={{ fill: waves ? HIGHLIGHT : '#5B6573' }} transition={fade} />
      {[162, 174, 186, 198].map((y) => (
        <rect key={y} x={90} y={y} width={42} height={4} rx={2} fill="#F2F4F7" opacity={0.6} />
      ))}
      <rect x={136} y={124} width={20} height={14} fill="#5B6573" />
      <path d="M111 150v-19h25" fill="none" stroke="#5B6573" strokeWidth="6" />
      <text x={111} y={240} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">磁控管</text>
      <text x={111} y={256} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">Magnetron</text>

      {/* The cooking box with metal walls. */}
      <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="#FFF8E8" />
      <motion.rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} fill="none" initial={false}
        animate={{ stroke: safe ? HIGHLIGHT : METAL, strokeWidth: safe ? 10 : 6 }} transition={fade} />

      {/* The plate and the bowl of rice. */}
      <ellipse cx={256} cy={300} rx={82} ry={10} fill="#E7EBF0" stroke={METAL} strokeWidth="2" />
      <motion.path d="M214 262a42 12 0 0 1 84 0z" initial={false}
        animate={{ fill: water ? '#FFE9C7' : '#FFFFFF' }} transition={fade} stroke="#C9C2B0" strokeWidth="2" />
      <path d="M210 262h92l-10 30h-72z" fill="#4A90D9" />
      <rect x={210} y={262} width={92} height={6} fill="#357ABD" />
      {/* Steam when the rice is warm. */}
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        {[236, 256, 276].map((x, i) => (
          <motion.path key={x} d={`M${x} 244q-6-8 0-16t0-16`} fill="none" stroke={WARM} strokeWidth="3" strokeLinecap="round"
            initial={false}
            animate={water && !still ? { y: [0, -10], opacity: [0, 1, 0] } : { y: -4, opacity: 1 }}
            transition={water && !still ? loop(2, i * 0.5) : fade} />
        ))}
      </motion.g>

      {/* The control panel. */}
      <rect x={370} y={90} width={64} height={230} rx={6} fill="#C9D2DC" />
      <rect x={378} y={104} width={48} height={26} rx={4} fill="#1F2A36" />
      <text x={402} y={123} textAnchor="middle" fontSize="14" fontWeight="900" fill="#7CF0A0">0:30</text>
      {[150, 182, 214, 246].map((y) => (
        <g key={y}>
          <rect x={380} y={y} width={18} height={18} rx={4} fill="#F2F4F7" />
          <rect x={406} y={y} width={18} height={18} rx={4} fill="#F2F4F7" />
        </g>
      ))}
      <motion.circle cx={402} cy={292} r={14} initial={false}
        animate={{ fill: safe ? HIGHLIGHT : '#3FA65A' }} transition={fade} />

      {/* Waves: dashed waves leave the magnetron and bounce between the metal walls. */}
      <motion.g initial={false} animate={{ opacity: waves ? 1 : 0 }} transition={fade}>
        <motion.path d={BOUNCE} fill="none" stroke={WAVE} strokeWidth="5" strokeDasharray="14 10" strokeLinejoin="round"
          initial={false}
          animate={waves && !still ? { strokeDashoffset: [0, -96] } : { strokeDashoffset: 0 }}
          transition={waves && !still ? { duration: 1.2, repeat: Infinity, ease: 'linear' } : fade} />
        <rect x={466} y={84} width={158} height={232} rx={14} fill="#FFFFFF" stroke={WAVE} strokeWidth="3" />
        <text x={545} y={112} textAnchor="middle" fontSize="15" fontWeight="900" fill="#4B3594">微波 Microwaves</text>
        <motion.path d="M485 150q10-16 20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke={WAVE} strokeWidth="4"
          strokeLinecap="round" initial={false}
          animate={waves && !still ? { x: [0, 8, 0] } : { x: 0 }}
          transition={waves && !still ? loop(1.4) : fade} />
        <text x={545} y={186} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">看不見的波</text>
        <text x={545} y={202} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Invisible waves</text>
        {/* A little radio. */}
        <rect x={510} y={222} width={56} height={36} rx={6} fill="#E8A33A" />
        <circle cx={548} cy={240} r={10} fill="#5B6573" />
        <rect x={518} y={232} width={18} height={4} rx={2} fill="#5B6573" />
        <path d="M520 222l-8-16" stroke="#5B6573" strokeWidth="3" />
        <text x={545} y={280} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">像收音機的電波</text>
        <text x={545} y={296} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Like radio waves</text>
      </motion.g>

      {/* Water: a magnifier on the rice shows water molecules shaking. */}
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        <path d="M290 250L470 200" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={552} cy={198} r={88} fill="#FFF1DE" stroke="#6B7787" strokeWidth="6" />
        {MOLECULES.map((m, i) => (
          <motion.g key={i} style={{ transformOrigin: `${m.x}px ${m.y}px` }} initial={false}
            animate={water && !still ? { rotate: [m.a - 30, m.a + 30, m.a - 30] } : { rotate: m.a }}
            transition={water && !still ? { duration: 0.35, repeat: Infinity, ease: 'easeInOut', delay: i * 0.08 } : fade}>
            <circle cx={m.x - 15} cy={m.y + 10} r={8} fill="#FFFFFF" stroke="#7D8FA6" strokeWidth="2" />
            <circle cx={m.x + 15} cy={m.y + 10} r={8} fill="#FFFFFF" stroke="#7D8FA6" strokeWidth="2" />
            <circle cx={m.x} cy={m.y} r={14} fill="#E0463A" />
          </motion.g>
        ))}
        <text x={552} y={312} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">水分子</text>
        <text x={552} y={332} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Water molecules</text>
      </motion.g>

      {/* Safe: a small oven stops when its door opens, no metal spoon, and a grown-up's hand. */}
      <motion.g initial={false} animate={{ opacity: safe ? 1 : 0 }} transition={fade}>
        {/* The small oven with its door open. */}
        <rect x={478} y={78} width={110} height={70} rx={8} fill="#F2F4F7" stroke="#6B7787" strokeWidth="3" />
        <rect x={486} y={86} width={70} height={54} fill="#FFF8E8" stroke={METAL} strokeWidth="3" />
        <path d="M486 86l-22 12v54l22-12z" fill="#C9D2DC" stroke="#6B7787" strokeWidth="3" />
        <rect x={562} y={92} width={22} height={14} rx={3} fill="#1F2A36" />
        <text x={573} y={103} textAnchor="middle" fontSize="10" fontWeight="900" fill="#FF8A80">停</text>
        <text x={540} y={170} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">門開了，就停</text>
        <text x={540} y={186} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Door open: it stops</text>
        {/* No metal spoon. */}
        <circle cx={540} cy={250} r={42} fill="#FFFFFF" stroke="#D93A2B" strokeWidth="7" />
        <g transform="rotate(-35 540 250)">
          <ellipse cx={540} cy={226} rx={10} ry={14} fill={METAL} />
          <rect x={537} y={238} width={6} height={42} rx={3} fill={METAL} />
        </g>
        <path d="M510 220l60 60" stroke="#D93A2B" strokeWidth="7" />
        <text x={540} y={312} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">不放金屬</text>
        <text x={540} y={328} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">No metal inside</text>
        {/* A grown-up's hand presses the start button. */}
        <motion.g initial={false}
          animate={safe && !still ? { x: [0, -4, 0], y: [0, -4, 0] } : { x: 0, y: 0 }}
          transition={safe && !still ? loop(1.6) : fade}>
          <path d="M406 296l20 16" stroke="#E7B48F" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx={438} cy={322} rx={17} ry={12} fill="#E7B48F" transform="rotate(38 438 322)" />
          <path d="M450 334l18 14" stroke="#4A90D9" strokeWidth="20" strokeLinecap="round" />
        </motion.g>
        <text x={404} y={364} textAnchor="middle" fontSize="12" fontWeight="900" fill="#33475B">大人按 A grown-up</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
