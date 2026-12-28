import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

// The small flat pictures on the 魚缸裡的朋友 Fish-tank friends cards (src/CardsPage.tsx), one per card
// id, each drawn in a 160 × 110 box. Each shows what its card's fact is about: the goldfish beside the
// grey-green wild fish it comes from, a colourful guppy dad beside a silver mum and babies, and so on.
// The animals bob gently; with reduced motion they stand still.

function Bob({ children, d = 3, dy = -3, still }: { children: ReactNode; d?: number; dy?: number; still: boolean }) {
  return (
    <motion.g animate={still ? { y: 0 } : { y: [0, dy, 0] }} transition={still ? { duration: 0 } : { duration: d, repeat: Infinity, ease: 'easeInOut' }}>
      {children}
    </motion.g>
  )
}

function Eye({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFFFFF" />
      <circle cx={x + r * 0.25} cy={y} r={r * 0.55} fill="#1B1B1B" />
    </g>
  )
}

/** A wild grey-green carp, an arrow, then an orange goldfish. */
function Goldfish({ still }: { still: boolean }) {
  return (
    <g>
      <Bob still={still} d={3.4}>
        <path d="M18 60l-12-9v18z" fill="#6B7C5C" />
        <ellipse cx="38" cy="60" rx="22" ry="10" fill="#7E8F6C" />
        <Eye x={51} y={57} r={2.6} />
      </Bob>
      <path d="M68 60h18M80 53l8 7l-8 7" stroke="#8A6A3A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Bob still={still} d={2.8}>
        <path d="M100 58q-14-22-8-26q10 10 14 22zM100 62q-14 22-8 26q10-10 14-22z" fill="#FFB347" />
        <ellipse cx="122" cy="60" rx="24" ry="16" fill="#FF8A1F" />
        <path d="M114 45q8-10 16 0z" fill="#FFB347" />
        <Eye x={136} y={55} r={3.6} />
      </Bob>
    </g>
  )
}

/** A guppy dad with a big rainbow tail, a plain silver mum and two tiny silver babies. */
function Guppy({ still }: { still: boolean }) {
  return (
    <g>
      <Bob still={still} d={2.6}>
        <path d="M50 42L14 18Q4 42 14 66z" fill="#FF4FA0" />
        <path d="M48 42L20 28Q14 42 20 56z" fill="#FFD23F" />
        <path d="M46 42L26 36Q24 42 26 48z" fill="#3FA9F5" />
        <ellipse cx="64" cy="42" rx="17" ry="7" fill="#A9C6D6" />
        <circle cx="60" cy="40" r="2.4" fill="#FF7A1A" /><circle cx="68" cy="44" r="2.2" fill="#3FA9F5" />
        <path d="M58 36l6-10l6 10z" fill="#FFD23F" />
        <Eye x={75} y={41} r={2.4} />
      </Bob>
      <Bob still={still} d={3.2}>
        <path d="M96 76l-12-8v16z" fill="#B7C2CA" />
        <ellipse cx="112" cy="76" rx="18" ry="8" fill="#C9D3DA" />
        <Eye x={124} y={74} r={2.4} />
      </Bob>
      <Bob still={still} d={2.2} dy={-2}>
        {[[134, 94], [148, 86]].map(([x, y]) => (
          <g key={x}><ellipse cx={x} cy={y} rx="6" ry="2.6" fill="#C9D3DA" /><circle cx={x + 3} cy={y - 0.5} r="1" fill="#1B1B1B" /></g>
        ))}
      </Bob>
    </g>
  )
}

function OneAngelfish() {
  return (
    <g>
      <path d="M-4 -10L-16 -36L8 -10z" fill="#E8E4D8" />
      <path d="M-4 10L-16 36L8 10z" fill="#E8E4D8" />
      <path d="M-12 0L-22 -7v14z" fill="#E8E4D8" />
      <ellipse cx="0" cy="0" rx="13" ry="14" fill="#F2EEE2" />
      <path d="M-4 -13v26M5 -12v24" stroke="#3B3B3B" strokeWidth="3" />
      <Eye x={8} y={-3} r={2.4} />
    </g>
  )
}

/** Two tall angelfish beside a broad leaf with a row of tiny eggs stuck on it. */
function Angelfish({ still }: { still: boolean }) {
  return (
    <g>
      <path d="M128 108C104 80 108 36 132 8C150 40 150 80 128 108z" fill="#4FA34A" />
      <path d="M128 106C126 74 128 40 132 10" stroke="#2F7A35" strokeWidth="2" fill="none" />
      {[30, 40, 50, 60, 70, 80].map((y) => <circle key={y} cx={128 + (y - 55) * -0.06} cy={y} r="2.6" fill="#F5E6B8" stroke="#C9B37A" strokeWidth="0.8" />)}
      <Bob still={still} d={3}><g transform="translate(48 52)"><OneAngelfish /></g></Bob>
      <Bob still={still} d={3.6} dy={3}><g transform="translate(88 62) scale(0.85)"><OneAngelfish /></g></Bob>
    </g>
  )
}

/** A round, smiling pufferfish face from the front, its beak-like teeth showing, by a small clam. */
function Pufferfish({ still }: { still: boolean }) {
  return (
    <g>
      <Bob still={still} d={3.2}>
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2
          return <path key={i} d={`M${66 + Math.cos(a) * 34} ${54 + Math.sin(a) * 34}l${Math.cos(a) * 6} ${Math.sin(a) * 6}`} stroke="#C9A43A" strokeWidth="2.5" strokeLinecap="round" />
        })}
        <path d="M32 60q-12 4-12 14q10-2 14-8zM100 60q12 4 12 14q-10-2-14-8z" fill="#E9C24F" />
        <circle cx="66" cy="54" r="34" fill="#F2D16B" />
        <path d="M34 64a34 34 0 0 0 64 0q-32 12-64 0z" fill="#FFF6D8" />
        {[[50, 36], [80, 32], [66, 26], [90, 46], [42, 48]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill="#C9A43A" />)}
        <Eye x={54} y={48} r={7} /><Eye x={78} y={48} r={7} />
        <rect x="58" y="64" width="16" height="10" rx="4" fill="#FFFFFF" stroke="#8A6A1A" strokeWidth="1.6" />
        <path d="M66 64v10M58 69h16" stroke="#8A6A1A" strokeWidth="1.4" />
      </Bob>
      <g transform="translate(134 90)">
        <path d="M-16 0a16 12 0 0 1 32 0z" fill="#C9B8E8" stroke="#8C7AB8" strokeWidth="1.6" />
        <path d="M-10 0q4-8 10-11M0 0v-11M10 0q-4-8-10-11" stroke="#8C7AB8" strokeWidth="1.4" fill="none" />
        <path d="M-16 0h32l-4 4h-24z" fill="#B3A2D6" />
      </g>
    </g>
  )
}

/** A betta with long flowing fins under a raft of small bubbles at the water's surface. */
function Betta({ still }: { still: boolean }) {
  return (
    <g>
      <rect width="160" height="14" fill="#F2FAFF" />
      <path d="M0 14h160" stroke="#8FD0F5" strokeWidth="2" />
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={i} cx={48 + i * 6.5 + (i % 2) * 2} cy={18 + (i % 3) * 3} r={3.5 + (i % 2)} fill="#FFFFFF" fillOpacity="0.85" stroke="#9FD3F0" strokeWidth="1" />
      ))}
      <Bob still={still} d={3.6}>
        <path d="M66 66C40 44 22 60 18 86C34 80 46 92 66 72z" fill="#C2338A" />
        <path d="M76 58C70 40 92 36 104 52z" fill="#C2338A" />
        <path d="M74 74C70 96 92 100 104 80z" fill="#B02A7C" />
        <ellipse cx="88" cy="66" rx="22" ry="10" fill="#3A4FD0" />
        <Eye x={102} y={63} r={2.8} />
      </Bob>
    </g>
  )
}

const SHRIMP_SEGMENTS = [[-26, 4], [-17, -2], [-8, -5], [1, -6], [10, -5]]
function OneShrimp({ shell = false }: { shell?: boolean }) {
  const fill = shell ? '#FFFFFF' : '#E8483A'
  const stroke = shell ? '#E8A49C' : '#B92E22'
  const common = { fill, fillOpacity: shell ? 0.35 : 1, stroke, strokeWidth: 1.5, strokeDasharray: shell ? '3 2' : undefined }
  return (
    <g>
      <path d="M-30 6l-10-8l2 14z" {...common} />
      {SHRIMP_SEGMENTS.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="6" ry="7.5" {...common} />)}
      <ellipse cx="24" cy="-4" rx="13" ry="8" {...common} />
      <path d="M36 -8l10-4" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      {!shell && <circle cx="30" cy="-7" r="2.2" fill="#1B1B1B" />}
      <path d="M34 -10q20-24 40-14M34 -9q24-10 38 4" stroke={stroke} strokeWidth="1.4" fill="none" strokeDasharray={shell ? '3 2' : undefined} />
      {[-14, -5, 4, 14, 22].map((x) => <path key={x} d={`M${x} 4l-2 9`} stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />)}
    </g>
  )
}

/** A small red shrimp next to its empty, see-through old shell. */
function Shrimp({ still }: { still: boolean }) {
  return (
    <g>
      <Bob still={still} d={2.8}><g transform="translate(52 48)"><OneShrimp /></g></Bob>
      <g transform="translate(104 84) rotate(8)"><OneShrimp shell /></g>
      <path d="M0 104q40-6 80 0t80 0v6H0z" fill="#DCCBB0" />
    </g>
  )
}

/** A snail on the tank glass, with a round magnifier showing rows of tiny teeth on a ribbon. */
function WaterSnail({ still }: { still: boolean }) {
  return (
    <g>
      <path d="M8 6v98" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <Bob still={still} d={4} dy={-2}>
        <path d="M18 88q2-10 16-10h30q12 0 14 10q-30 6-60 0z" fill="#D9C7A8" />
        <path d="M70 80l8-14M74 82l12-10" stroke="#B9A584" strokeWidth="3" strokeLinecap="round" />
        <circle cx="78" cy="66" r="2.6" fill="#1B1B1B" /><circle cx="86" cy="72" r="2.6" fill="#1B1B1B" />
        <circle cx="46" cy="66" r="18" fill="#C98A3A" />
        <path d="M46 66m-12 0a12 12 0 1 0 12-12a8 8 0 1 0 6 8a4 4 0 1 0-6-2" stroke="#7A4A1A" strokeWidth="2.4" fill="none" />
      </Bob>
      <path d="M100 66L86 84" stroke="#555555" strokeWidth="7" strokeLinecap="round" />
      <circle cx="118" cy="42" r="30" fill="#FFFFFF" stroke="#555555" strokeWidth="4" />
      <clipPath id="tf-lens"><circle cx="118" cy="42" r="27" /></clipPath>
      <g clipPath="url(#tf-lens)">
        <path d="M86 50q32-30 64-12v20q-32-18-64 12z" fill="#F2B6B0" />
        {[0, 1, 2].map((row) => Array.from({ length: 6 }, (_, i) => {
          const x = 94 + i * 9 + row * 2, y = 46 + row * 6 - i * 2.4
          return <path key={`${row}${i}`} d={`M${x} ${y}l2.5-5l2.5 5z`} fill="#FFFFFF" stroke="#B96A62" strokeWidth="0.8" />
        }))}
      </g>
    </g>
  )
}

/** A small red crab half out of the water, standing on a rock, with bubbles beside it. */
function Crab({ still }: { still: boolean }) {
  return (
    <g>
      <rect y="58" width="160" height="52" fill="#7FC8E8" />
      <path d="M0 58h160" stroke="#BDE6F7" strokeWidth="2" />
      <path d="M50 110q-4-50 36-62q36 6 38 62z" fill="#8E8A80" />
      <Bob still={still} d={3} dy={-2}>
        {[-1, 1].map((side) => [0, 1, 2].map((j) => (
          <path key={`${side}${j}`} d={`M${86 + side * 12} ${40 + j * 3}l${side * 12} ${4 + j * 2}l${side * 4} 8`} stroke="#C23A26" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )))}
        {[-1, 1].map((side) => (
          <g key={side}>
            <path d={`M${86 + side * 14} 34l${side * 10}-10`} stroke="#C23A26" strokeWidth="3" strokeLinecap="round" />
            <path d={`M${86 + side * 24} 24a7 6 0 1 0 ${side * 0.1} 0l${side * 6}-4`} fill="#E24B33" stroke="#C23A26" strokeWidth="1.5" />
          </g>
        ))}
        <ellipse cx="86" cy="40" rx="18" ry="11" fill="#E24B33" />
        <path d="M80 30v-8M92 30v-8" stroke="#C23A26" strokeWidth="2.4" />
        <circle cx="80" cy="21" r="3" fill="#1B1B1B" /><circle cx="92" cy="21" r="3" fill="#1B1B1B" />
      </Bob>
      {[[30, 96, 4], [36, 82, 3], [28, 70, 2.4]].map(([x, y, r]) => (
        <motion.circle key={y} cx={x} cy={y} r={r} fill="#FFFFFF" fillOpacity="0.8" stroke="#BDE6F7"
          animate={still ? { y: 0 } : { y: [0, -6, 0] }} transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, delay: r / 4 }} />
      ))}
    </g>
  )
}

/** A green stem cut open like a straw, showing round air holes, with tiny bubbles inside. */
function WaterPlant({ still }: { still: boolean }) {
  const HOLES = [[0, -12], [9, -6], [9, 6], [0, 12], [-9, 6], [-9, -6], [0, 0]]
  return (
    <g>
      <path d="M40 40q-16-26 4-34q10 18-4 34zM60 40q14-24 34-18q-12 20-34 18z" fill="#4FA34A" />
      <rect x="16" y="38" width="96" height="40" rx="4" fill="#5DBB4A" />
      <path d="M16 46h96" stroke="#7FD06A" strokeWidth="3" />
      <ellipse cx="112" cy="58" rx="16" ry="20" fill="#A7DB86" stroke="#3E8A3E" strokeWidth="2.4" />
      {HOLES.map(([x, y]) => <ellipse key={`${x}${y}`} cx={112 + x * 0.8} cy={58 + y} rx="4.2" ry="4.8" fill="#EAF8FF" stroke="#7FB46A" strokeWidth="1" />)}
      {[[128, 50], [136, 40], [132, 28], [140, 18]].map(([x, y], i) => (
        <motion.circle key={y} cx={x} cy={y} r={2 + (i % 2)} fill="#FFFFFF" stroke="#9FD3F0" strokeWidth="1"
          animate={still ? { y: 0 } : { y: [0, -8, 0], opacity: [1, 0.5, 1] }} transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.4 }} />
      ))}
    </g>
  )
}

export const FRIEND_PICTURES: Record<string, (p: { still: boolean }) => ReactNode> = {
  goldfish: Goldfish, guppy: Guppy, angelfish: Angelfish, pufferfish: Pufferfish, betta: Betta,
  shrimp: Shrimp, 'water-snail': WaterSnail, crab: Crab, 'water-plant': WaterPlant,
}

/** A card's picture: water behind it, then the drawing. */
export function FriendPicture({ id }: { id: string }) {
  const still = useReducedMotion() ?? false
  const Draw = FRIEND_PICTURES[id]
  return (
    <svg viewBox="0 0 160 110" className="friend-pic" aria-hidden="true">
      <rect width="160" height="110" rx="10" fill="#D5F0F7" />
      {Draw && <Draw still={still} />}
    </svg>
  )
}

/** The top of the page, and its tile's picture: a long tank with some of the friends in it. */
export function FriendsBanner({ label }: { label: string }) {
  const still = useReducedMotion() ?? false
  const row = ['goldfish', 'angelfish', 'pufferfish', 'guppy', 'water-plant'] as const
  return (
    <svg viewBox="0 0 640 230" className="friends-banner" role="img" aria-label={label}>
      <rect width="640" height="230" rx="18" fill="#7FCBEA" />
      <rect width="640" height="16" rx="8" fill="#3B4252" />
      <path d="M0 200q80-12 160 0t160 0t160 0t160 0v30H0z" fill="#DCCBB0" />
      {row.map((id, i) => {
        const Draw = FRIEND_PICTURES[id]
        return (
          <svg key={id} x={8 + i * 126} y={i % 2 ? 70 : 34} width="128" height="128" viewBox="0 0 160 110">
            <Draw still={still} />
          </svg>
        )
      })}
    </svg>
  )
}
