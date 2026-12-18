import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// An astronaut floating inside the space station at mealtime. `tortilla` puts a tortilla in their
// hand while bread crumbs drift toward a machine, `drinks` fills a drink pouch from a hose and adds
// a straw, and `taste` shows a stuffy nose and a bottle of hot sauce. The astronaut bobs gently
// unless the device asks for reduced motion.

const HAND = { x: 330, y: 190 }
const CRUMBS = [[0, 0], [14, -10], [6, 14], [22, 6], [-8, 10]]
const LABELS: Record<string, string> = {
  tortilla: '墨西哥薄餅不會掉屑屑 Tortillas make no crumbs',
  drinks: '加水，再用吸管喝 Add water, then sip',
  taste: '辣醬讓味道重一點 Hot sauce adds flavour',
}

export default function SpaceFood({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太空站裡吃飯的太空人 An astronaut eating on the space station">
      {/* The module: a rounded room with wall panels, a window and a machine rack. */}
      <rect width="640" height="420" fill="#AEB8C8" />
      <rect x="16" y="16" width="608" height="352" rx="40" fill="#DDE3EC" />
      {[110, 220, 330, 440].map((x) => <line key={x} x1={x} y1="16" x2={x} y2="368" stroke="#C7CFDB" strokeWidth="3" />)}
      <circle cx="170" cy="80" r="40" fill="#0B1233" stroke="#9AA4B5" strokeWidth="8" />
      <path d="M140,105 A40,40 0 0 0 200,105 Q170,88 140,105 Z" fill="#2F7FD8" />
      <rect x="470" y="70" width="130" height="250" rx="10" fill="#8A93A8" />
      {[100, 150, 200, 250].map((y) => <rect key={y} x="485" y={y} width="100" height="34" rx="4" fill="#6C7A99" />)}
      {[[500, 85, '#4DB36A'], [520, 85, '#FFB020'], [540, 85, '#4DB36A']].map(([x, y, c]) => (
        <circle key={`${x}`} cx={x as number} cy={y as number} r="5" fill={c as string} />
      ))}
      <text x="535" y="310" textAnchor="middle" fill="#FFFFFF" fontSize="14">機器 Machines</text>

      {focus === 'drinks' && (
        <g>
          <rect x="30" y="150" width="60" height="90" rx="8" fill="#9AA4B5" />
          <text x="60" y="260" textAnchor="middle" fill="#3F4A5E" fontSize="14">水 Water</text>
          <path d={`M90,200 C170,210 230,260 ${HAND.x - 14},${HAND.y + 24}`} fill="none" stroke="#5F6B80" strokeWidth="6" />
          <motion.circle cx="120" cy="300" r="12" fill="#7FC8FF" opacity="0.8"
            animate={still ? { scale: 1 } : { scale: [1, 1.15, 0.9, 1], y: [0, -8, 0] }} transition={loop(2.4)} />
        </g>
      )}

      <motion.g animate={still ? { y: 0, rotate: -8 } : { y: [0, -8, 0], rotate: -8 }}
        style={{ transformOrigin: '250px 220px' }} transition={still ? { duration: 0 } : { y: loop(3), rotate: { duration: 0 } }}>
        {/* Legs, body, arm and head. */}
        <rect x="226" y="236" width="20" height="80" rx="9" fill="#C9B28A" />
        <rect x="254" y="236" width="20" height="80" rx="9" fill="#C9B28A" />
        <rect x="220" y="150" width="60" height="96" rx="18" fill="#2457C5" />
        <rect x="200" y="160" width="18" height="60" rx="9" fill="#2457C5" />
        <path d="M272,168 L325,188" stroke="#2457C5" strokeWidth="18" strokeLinecap="round" />
        <circle cx="250" cy="120" r="30" fill="#F2C9A0" />
        <path d="M220,116 Q218,88 250,88 Q282,88 280,116 Q270,102 250,102 Q230,102 220,116 Z" fill="#5A3A20" />
        <circle cx="240" cy="118" r="3.5" fill="#2A1A00" />
        <circle cx="262" cy="118" r="3.5" fill="#2A1A00" />
        <path d="M242,134 Q251,140 260,134" stroke="#2A1A00" strokeWidth="3" fill="none" strokeLinecap="round" />
        {focus === 'taste' && (
          <>
            {/* Fluids drift up toward the head; the nose feels stuffy. */}
            {[232, 268].map((x, i) => (
              <motion.path key={x} d={`M${x},230 L${x},180 M${x - 8},190 L${x},180 L${x + 8},190`}
                stroke="#7FC8FF" strokeWidth="4" fill="none" strokeLinecap="round"
                animate={still ? { opacity: 0.9 } : { opacity: [0.2, 1, 0.2], y: [6, -6, 6] }} transition={loop(1.6, i * 0.4)} />
            ))}
            <circle cx="251" cy="126" r="7" fill="#E89A8A" />
            <line x1="290" y1="100" x2="262" y2="122" stroke="#5B4BB0" strokeWidth="2.5" />
            <text x="294" y="98" fill="#5B4BB0" fontSize="16">鼻塞 Stuffy</text>
          </>
        )}
      </motion.g>

      <motion.g key={focus} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        style={{ transformOrigin: `${HAND.x}px ${HAND.y}px` }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}>
        {focus === 'tortilla' && (
          <g>
            <ellipse cx={HAND.x + 10} cy={HAND.y} rx="40" ry="34" fill="#F2D28B" stroke="#D8AE5A" strokeWidth="3" />
            {[[-8, -12], [18, -4], [0, 14], [26, 16], [-14, 6]].map(([dx, dy]) => (
              <circle key={`${dx}-${dy}`} cx={HAND.x + 10 + dx} cy={HAND.y + dy} r="4" fill="#C98F3C" />
            ))}
          </g>
        )}
        {focus === 'drinks' && (
          <g>
            <rect x={HAND.x - 20} y={HAND.y - 20} width="44" height="64" rx="8" fill="#E8EBF0" stroke="#9AA4B5" strokeWidth="3" />
            <motion.rect x={HAND.x - 16} width="36" rx="5" fill="#FFB020"
              initial={{ y: HAND.y + 40, height: 0 }} animate={{ y: HAND.y, height: 40 }}
              transition={{ duration: still ? 0 : 2 }} />
            <path d={`M${HAND.x},${HAND.y - 20} L${HAND.x - 30},${HAND.y - 48} L${HAND.x - 90},${HAND.y - 36}`}
              stroke="#E0503A" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        )}
        {focus === 'taste' && (
          <g>
            <rect x={HAND.x - 4} y={HAND.y - 40} width="14" height="16" rx="3" fill="#3D7A2E" />
            <rect x={HAND.x - 14} y={HAND.y - 26} width="34" height="70" rx="10" fill="#D93A2B" />
            <path d={`M${HAND.x - 4},${HAND.y + 12} q6,-18 16,-14 q-4,14 -16,14 Z`} fill="#3D7A2E" />
            <motion.circle cx={HAND.x + 3} cy={HAND.y + 6} r="52" fill="none" stroke="#FFB020" strokeWidth="4"
              animate={still ? { opacity: 0.8 } : { opacity: [0.2, 0.9, 0.2], scale: [0.95, 1.08, 0.95] }} transition={loop(1.6)} />
          </g>
        )}
      </motion.g>

      {focus === 'tortilla' && (
        <g>
          <rect x="390" y="270" width="54" height="50" rx="14" fill="#E3B26B" stroke="#B9823A" strokeWidth="3" />
          <rect x="398" y="282" width="38" height="30" rx="6" fill="#F7E2B5" />
          <text x="417" y="345" textAnchor="middle" fill="#3F4A5E" fontSize="14">麵包 Bread</text>
          {CRUMBS.map(([dx, dy], i) => (
            <motion.circle key={i} r="4" fill="#B9823A"
              initial={{ cx: 444, cy: 280 + dy }}
              animate={still ? { cx: 470 + dx, cy: 250 + dy } : { cx: [444, 470 + dx], cy: [280 + dy, 250 + dy], opacity: [1, 1, 0.3] }}
              transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, delay: i * 0.5, ease: 'linear' }} />
          ))}
        </g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
