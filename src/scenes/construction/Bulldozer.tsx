import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A yellow bulldozer seen from the side, facing right: long tracks, the engine and cab on top, a big
// curved blade at the front pushing a dirt pile, and a ripper claw at the back.
// `blade` lights the blade and its steel cutting edge with bolt heads. The ground slides past, so the
// bulldozer drives forward, and clods tumble on the dirt pile.
// `tracks` lights the tracks; their treads roll. A bubble shows two prints in soft ground: a narrow
// wheel sinks deep, the long track only a little.
// `ripper` lights the claw at the back. It drops into the hard ground, and cracks spread behind it as
// the bulldozer drives straight ahead.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  blade: '大鏟刀把土往前推 The blade pushes the dirt',
  tracks: '履帶把重量分散開 Tracks spread the weight',
  ripper: '鬆土器把硬土弄鬆 The ripper breaks hard ground',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const DIRT = '#8E6A48'
const GROUND = 336

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function Bulldozer({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const blade = focus === 'blade'
  const tracks = focus === 'tracks'
  const ripper = focus === 'ripper'
  const fade = { duration: still ? 0 : 0.5 }
  const go = !still
  // The bulldozer drives in every focus but the calm one.
  const driving = go
  const spin = (d: number): Transition => ({ duration: d, repeat: Infinity, ease: 'linear' })
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="推土機：黃色推土機有長長的履帶，前面是大鏟刀，正把一堆土往前推，鏟刀底部有用螺栓鎖上的鋼刃，後面有鬆土器的大爪子 A bulldozer: a yellow bulldozer on long tracks, with a big blade at the front pushing a pile of dirt, a steel cutting edge bolted to the bottom of the blade, and a ripper claw at the back">
      <defs>
        <clipPath id="bd-behind"><rect x={0} y={GROUND} width={128} height={38} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={600} cy={40} r={20} fill="#F6D06B" />
      <rect y={GROUND} width="640" height={374 - GROUND} fill={ripper ? '#9C7656' : '#B08A64'} />
      <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />
      {/* Pebbles in the ground slide left as the bulldozer drives. */}
      <motion.g initial={{ x: 0 }} animate={driving ? { x: [0, -80] } : { x: 0 }} transition={driving ? spin(2) : fade}>
        {Array.from({ length: driving ? 10 : 8 }, (_, i) => (
          <g key={i} fill="#8E6A48">
            <circle cx={i * 80 + 20} cy={350} r={3} />
            <circle cx={i * 80 + 54} cy={364} r={4} />
          </g>
        ))}
      </motion.g>
      {/* `ripper`: cracks spread behind the claw. */}
      {ripper && (
        <g clipPath="url(#bd-behind)">
          <motion.g initial={{ x: 0 }} animate={go ? { x: [0, -60] } : { x: 0 }} transition={go ? spin(1.5) : fade}>
            {Array.from({ length: 4 }, (_, i) => (
              <path key={i} d={`M${i * 60} 344L${i * 60 + 14} 352L${i * 60 + 26} 346L${i * 60 + 40} 356L${i * 60 + 60} 344M${i * 60 + 22} 348L${i * 60 + 28} 366`}
                fill="none" stroke="#4A3626" strokeWidth="3" strokeLinejoin="round" />
            ))}
          </motion.g>
        </g>
      )}

      {/* The dirt pile in front of the blade, with tumbling clods. */}
      <path d="M446 336V250Q500 240 532 286Q556 316 590 336Z" fill={DIRT} />
      {[[470, 262], [500, 270], [524, 292]].map(([x, y], i) => (
        <motion.circle key={x} cx={x} cy={y} r={6} fill="#6E5034" initial={{ x: 0, y: 0 }}
          animate={driving ? { x: [0, 14, 28], y: [0, -6, 10] } : { x: 0, y: 0 }}
          transition={driving ? { duration: 1.6, delay: i * 0.5, repeat: Infinity, ease: 'easeIn' } : fade} />
      ))}

      <motion.g initial={{ y: 0 }} animate={driving ? { y: [0, -1.5] } : { y: 0 }} transition={driving ? loop(0.4) : fade}>
        {/* The tracks. */}
        <rect x={150} y={292} width={242} height={44} rx={22} fill="#4A5562" stroke={tracks ? HIGHLIGHT : '#2F3843'} strokeWidth={tracks ? 5 : 2} />
        {[176, 224, 272, 320, 366].map((x) => <circle key={x} cx={x} cy={314} r={12} fill="#8A96A3" stroke="#2F3843" strokeWidth="2" />)}
        <motion.path d="M168 294H374M168 334H374" stroke="#2F3843" strokeWidth="5" strokeDasharray="8 8" fill="none"
          initial={{ strokeDashoffset: 0 }} animate={driving ? { strokeDashoffset: [0, -32] } : { strokeDashoffset: 0 }} transition={driving ? spin(0.8) : fade} />

        {/* The body, the engine and the cab. */}
        <rect x={172} y={218} width={140} height={76} rx={8} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
        <rect x={300} y={240} width={100} height={54} rx={6} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
        {[320, 334, 348, 362, 376].map((x) => <path key={x} d={`M${x} 252V282`} stroke={DARK_YELLOW} strokeWidth="3" />)}
        <rect x={356} y={208} width={8} height={32} fill="#4A5562" />
        <rect x={186} y={150} width={92} height={70} rx={8} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
        <rect x={180} y={144} width={104} height={10} rx={4} fill={DARK_YELLOW} />
        <path d="M198 164H266V206H198Z" fill="#9CC8E8" />

        {/* The push arm and the lift cylinder hold the blade. */}
        <path d="M330 306H426" stroke={DARK_YELLOW} strokeWidth="12" strokeLinecap="round" />
        <path d="M384 246L428 262" stroke="#6B7785" strokeWidth="8" strokeLinecap="round" />

        {/* The blade with its steel cutting edge. */}
        <path d="M420 224Q438 280 422 330H448Q462 280 446 224Z" fill={YELLOW} stroke={blade ? HIGHLIGHT : DARK_YELLOW} strokeWidth={blade ? 5 : 2} strokeLinejoin="round" />
        <motion.rect x={420} y={322} width={30} height={14} rx={2} initial={false}
          animate={{ fill: blade ? HIGHLIGHT : '#6B7785' }} transition={fade} />
        {blade && [428, 442].map((x) => <circle key={x} cx={x} cy={329} r={3} fill={INK} />)}

        {/* The ripper at the back: it drops into the ground in `ripper`. */}
        <path d="M172 262L130 262" stroke={DARK_YELLOW} strokeWidth="10" strokeLinecap="round" />
        <motion.g initial={{ y: 0 }} animate={{ y: ripper ? 24 : 0 }} transition={{ duration: still ? 0 : 1.2, ease: 'easeInOut' }}>
          <path d="M126 258L136 258L132 318L118 334L120 314Z" fill={ripper ? HIGHLIGHT : '#6B7785'} stroke="#2F3843" strokeWidth="2" strokeLinejoin="round" />
        </motion.g>
      </motion.g>

      {blade && <Name x={436} y={354} zh="鋼刃" en="Cutting edge" fill="#FFFFFF" />}
      {ripper && <Name x={110} y={210} zh="鬆土器" en="Ripper" />}
      {ripper && <Name x={540} y={200} zh="只能直直走" en="Straight ahead only" />}

      {/* `tracks`: a bubble with two prints in soft ground. */}
      {tracks && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x={312} y={14} width={312} height={170} rx={18} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
          <path d="M324 122H360Q392 160 424 122H484Q550 134 612 122V170H324Z" fill={DIRT} />
          <motion.g initial={{ y: 0 }} animate={go ? { y: [0, 14] } : { y: 14 }} transition={go ? loop(1.6) : fade}>
            <circle cx={392} cy={104} r={22} fill="#2F3843" />
            <circle cx={392} cy={104} r={8} fill="#9AA7B8" />
            <path d="M392 36V68M382 58L392 70L402 58" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
          <motion.g initial={{ y: 0 }} animate={go ? { y: [0, 4] } : { y: 4 }} transition={go ? loop(1.6) : fade}>
            <rect x={490} y={104} width={120} height={20} rx={10} fill="#4A5562" />
            <path d="M550 36V90M540 80L550 92L560 80" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
          <Name x={392} y={152} zh="輪子：陷很深" en="Wheel: deep" fill="#FFFFFF" />
          <Name x={550} y={152} zh="履帶：陷很淺" en="Track: shallow" fill="#FFFFFF" />
        </motion.g>
      )}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
