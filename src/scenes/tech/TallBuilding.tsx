import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A tall building with its left half cut away, so its steel skeleton shows: upright columns and flat
// beams. The ground under it is cut open too: long piles go down through the soil to the hard rock.
// A small house beside it sits on a shallow footing in ordinary soil. A paperclip bubble shows the
// idea of bending without breaking.
// `frame` lights the columns and beams. `foundation` lights the piles and sends arrows down to the rock.
// `sway` makes the building bend gently from side to side while the ground shakes, and bends the
// paperclip. Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  frame: '柱子和樑是大樓的骨架 Columns and beams make the skeleton',
  foundation: '樁把重量送到岩石 Piles carry the weight to the rock',
  sway: '大樓會彎，但不會斷 The building bends but does not break',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const STEEL = '#7D8FA6'
const GROUND = 262
const ROCK = 336
// The building: x from 188 to 356, the roof at y = 54, a floor every 26 px.
const LEFT = 188
const RIGHT = 356
const MID = 272
const ROOF = 54
const FLOORS = Array.from({ length: 8 }, (_, i) => ROOF + i * 26)
const COLUMNS = [LEFT, 216, 244, MID]
const PILES = [200, 236, 272, 308, 344]

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function TallBuilding({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const frame = focus === 'frame'
  const foundation = focus === 'foundation'
  const sway = focus === 'sway'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const moving = sway && !still
  const steel = frame ? HIGHLIGHT : STEEL
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="大樓剖面：左半邊切開，看得到鋼做的柱子和樑；地底下也切開，長長的樁穿過泥土到岩石；旁邊有一間蓋在土上的小房子，還有一個會彎的迴紋針 A tall building with its left half cut away to show steel columns and beams; the ground is cut open too, with long piles going down through the soil to the rock; a small house sits on the soil beside it, with a bending paperclip">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={590} cy={46} r={22} fill="#F6D06B" />

      {/* The ground, cut open: soil, then hard rock. It shakes a little in `sway`. */}
      <motion.g initial={{ x: 0 }} animate={moving ? { x: [0, -3, 3, -2, 0] } : { x: 0 }} transition={moving ? loop(0.9) : fade}>
        <rect y={GROUND} width="640" height={ROCK - GROUND} fill="#B08A64" />
        <rect y={GROUND - 4} width="640" height="6" fill="#8CCB6A" />
        {[[40, 290], [120, 312], [430, 296], [600, 318], [90, 326]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={4} fill="#9A7652" />
        ))}
        <motion.rect y={ROCK} width="640" height={374 - ROCK} initial={false}
          animate={{ fill: foundation ? '#8E8A86' : '#9C9893' }} transition={fade} />
        <path d={`M0 ${ROCK + 12}l40 6l50 -8l60 10l70 -6l80 8l70 -10l90 8l70 -6l110 8`} fill="none" stroke="#7F7B76" strokeWidth="2" />
        <Name x={600} y={ROCK + 16} zh="岩石" en="Rock" fill="#FFFFFF" anchor="end" />
        <Name x={600} y={GROUND + 20} zh="泥土" en="Soil" fill="#FFFFFF" anchor="end" />

        {/* The piles under the building, down to the rock. */}
        {PILES.map((x) => (
          <motion.rect key={x} x={x - 5} y={GROUND} width={10} height={ROCK - GROUND + 10} rx={2} initial={false}
            animate={{ fill: foundation ? HIGHLIGHT : '#C9C2B5' }} transition={fade} />
        ))}
        <rect x={LEFT - 6} y={GROUND - 2} width={RIGHT - LEFT + 12} height={10} fill="#C9C2B5" />
        {/* Arrows that carry the weight down the piles. */}
        {foundation && [0, 1].map((row) => PILES.filter((_, i) => i % 2 === 0).map((x, i) => (
          <motion.path key={`${row}-${x}`} d={`M${x + 12} ${GROUND + 12}l6 8l6 -8`} fill="none" stroke={HIGHLIGHT} strokeWidth="3"
            strokeLinecap="round" strokeLinejoin="round"
            initial={{ y: 0, opacity: still ? 1 : 0 }}
            animate={still ? { y: 24, opacity: 1 } : { y: [0, 52], opacity: [0, 1, 0] }}
            transition={still ? fade : { duration: 1.4, delay: row * 0.7 + i * 0.15, repeat: Infinity, ease: 'linear' }} />
        )))}
        <Name x={150} y={300} zh="樁" en="Piles" fill="#FFFFFF" anchor="end" />

        {/* A small house on a shallow footing in the soil. */}
        <rect x={452} y={GROUND} width={90} height={10} fill="#C9C2B5" />
        <rect x={460} y={206} width={74} height={GROUND - 206} fill="#F4E3C9" stroke="#C9A98A" strokeWidth="2" />
        <path d="M452 208L497 172L542 208Z" fill="#D2694F" />
        <rect x={488} y={232} width={18} height={30} fill="#9A6B47" />
        <rect x={466} y={220} width={14} height={14} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth="2" />
        <rect x={514} y={220} width={14} height={14} fill="#BFE6FF" stroke="#FFFFFF" strokeWidth="2" />
        <Name x={497} y={156} zh="小房子" en="Small house" />
      </motion.g>

      {/* The building. In `sway` it bends gently from its base. */}
      <motion.g style={{ transformOrigin: `${MID}px ${GROUND}px` }} initial={{ skewX: 0 }}
        animate={moving ? { skewX: [0, 3, 0, -3, 0] } : { skewX: 0 }} transition={moving ? loop(2.2) : fade}>
        {/* The right half: walls and windows. */}
        <rect x={MID} y={ROOF} width={RIGHT - MID} height={GROUND - ROOF} fill="#DDE3EA" stroke="#9AA7B8" strokeWidth="2" />
        {FLOORS.map((y) => [284, 308, 332].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y + 6} width={16} height={14} rx={2} fill="#9CC8E8" />
        )))}
        {/* The left half, cut away: the steel skeleton. */}
        <rect x={LEFT} y={ROOF} width={MID - LEFT} height={GROUND - ROOF} fill="#F4F1EA" />
        {COLUMNS.map((x) => (
          <motion.rect key={x} x={x - 3} y={ROOF} width={6} height={GROUND - ROOF} initial={false}
            animate={{ fill: steel }} transition={fade} />
        ))}
        {[...FLOORS, GROUND].map((y) => (
          <motion.rect key={y} x={LEFT - 3} y={y - 3} width={MID - LEFT + 6} height={6} initial={false}
            animate={{ fill: steel }} transition={fade} />
        ))}
        {/* The glow around the skeleton in `frame`. */}
        <motion.rect x={LEFT - 8} y={ROOF - 8} width={MID - LEFT + 16} height={GROUND - ROOF + 16} rx={6} fill="none"
          stroke={HIGHLIGHT} strokeWidth="4"
          initial={{ opacity: 0 }}
          animate={frame && !still ? { opacity: [0.2, 0.9, 0.2] } : { opacity: frame ? 0.7 : 0 }}
          transition={frame && !still ? { duration: 1.6, repeat: Infinity } : fade} />
        <rect x={MID - 2} y={ROOF - 14} width={RIGHT - MID + 4} height={14} fill="#9AA7B8" />
      </motion.g>
      <Name x={140} y={110} zh="柱子" en="Column" anchor="end" />
      <path d={`M144 112H${LEFT - 4}`} stroke={INK} strokeWidth="2" />
      <Name x={140} y={176} zh="樑" en="Beam" anchor="end" />
      <path d={`M144 178H${LEFT + 14}V${FLOORS[5] - 3}`} fill="none" stroke={INK} strokeWidth="2" />

      {/* The paperclip bubble: bend it back and forth, and it does not break. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: sway ? 1 : 0 }} transition={fade}>
        <circle cx={500} cy={80} r={46} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
        <g transform="translate(500 106)">
          <motion.path d="M0 0V-44a10 10 0 0 1 20 0V-10a6 6 0 0 1 -12 0V-38" fill="none" stroke="#6B7785" strokeWidth="4"
            strokeLinecap="round" style={{ transformOrigin: '0px 0px' }} initial={{ rotate: 0 }}
            animate={moving ? { rotate: [0, 18, 0, -18, 0] } : { rotate: 0 }} transition={moving ? loop(2.2) : fade} />
        </g>
        <Name x={444} y={56} zh="迴紋針" en="Paperclip" anchor="end" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
