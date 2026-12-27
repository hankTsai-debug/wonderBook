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
// On the deeper fact (大 only, focus `blade`) the ground slopes down to the right. A smaller bulldozer
// starts at the top with several small dirt piles in front of its blade and pushes them all down the
// slope in one go; an arrow says gravity helps. Only the piles glow.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  blade: '大鏟刀把土往前推 The blade pushes the dirt',
  tracks: '履帶把重量分散開 Tracks spread the weight',
  ripper: '鬆土器把硬土弄鬆 The ripper breaks hard ground',
}
const DEEPER_LABEL = '往下坡推，重力也幫忙 Downhill: gravity helps'
// The deeper slope: flat at the top-left, then down at SLOPE degrees from (150, 196) to the right edge.
const SLOPE = 16
const SLOPE_Y = (x: number) => 196 + (x - 150) * Math.tan((SLOPE * Math.PI) / 180)
// The bulldozer, shrunk and tipped onto the slope: the middle of its tracks (284, 336) sits at x = 236.
const ON_SLOPE = `translate(236 ${SLOPE_Y(236)}) rotate(${SLOPE}) scale(0.62) translate(-284 -336)`
const PUSH = 240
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

export default function Bulldozer({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const blade = focus === 'blade' && !deeper
  const downhill = focus === 'blade' && deeper
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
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
      {downhill && (
        <g>
          <path d={`M0 196H150L640 ${SLOPE_Y(640)}V374H0Z`} fill="#B08A64" />
          <path d={`M0 196H150L640 ${SLOPE_Y(640)}`} fill="none" stroke="#C9C2B5" strokeWidth="6" />
          <path d={`M170 ${SLOPE_Y(170) + 46}L410 ${SLOPE_Y(410) + 46}`} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <path d={`M396 ${SLOPE_Y(396) + 34}L414 ${SLOPE_Y(414) + 47}L394 ${SLOPE_Y(394) + 56}`} fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <Name x={140} y={SLOPE_Y(140) + 100} zh="往下坡推" en="Push downhill" fill="#FFFFFF" anchor="start" />
          {/* Gravity pulls straight down. */}
          <path d="M600 160V220" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M590 210L600 226L610 210Z" fill={INK} />
          <Name x={590} y={128} zh="重力幫忙" en="Gravity helps" anchor="end" />
        </g>
      )}
      {!downhill && <rect y={GROUND} width="640" height={374 - GROUND} fill={ripper ? '#9C7656' : '#B08A64'} />}
      {!downhill && <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />}
      {/* Pebbles in the ground slide left as the bulldozer drives. */}
      {!downhill && <motion.g initial={{ x: 0 }} animate={driving ? { x: [0, -80] } : { x: 0 }} transition={driving ? spin(2) : fade}>
        {Array.from({ length: driving ? 10 : 8 }, (_, i) => (
          <g key={i} fill="#8E6A48">
            <circle cx={i * 80 + 20} cy={350} r={3} />
            <circle cx={i * 80 + 54} cy={364} r={4} />
          </g>
        ))}
      </motion.g>}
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
      {!downhill && <path d="M446 336V250Q500 240 532 286Q556 316 590 336Z" fill={DIRT} />}
      {!downhill && [[470, 262], [500, 270], [524, 292]].map(([x, y], i) => (
        <motion.circle key={x} cx={x} cy={y} r={6} fill="#6E5034" initial={{ x: 0, y: 0 }}
          animate={driving ? { x: [0, 14, 28], y: [0, -6, 10] } : { x: 0, y: 0 }}
          transition={driving ? { duration: 1.6, delay: i * 0.5, repeat: Infinity, ease: 'easeIn' } : fade} />
      ))}

      {/* On the deeper slope the bulldozer is shrunk and tipped, and it pushes its piles down in one go. */}
      <g transform={downhill ? ON_SLOPE : undefined}>
      <motion.g initial={{ x: downhill && still ? PUSH / 2 : 0, opacity: 1 }}
        animate={downhill && go ? { x: [0, 0, PUSH, PUSH, 0, 0], opacity: [1, 1, 1, 0, 0, 1] } : { x: downhill && still ? PUSH / 2 : 0, opacity: 1 }}
        transition={downhill && go ? { duration: 7, times: [0, 0.15, 0.75, 0.86, 0.9, 1], repeat: Infinity, ease: 'easeInOut' } : fade}>
      {downhill && [455, 515, 575].map((x) => (
        <path key={x} d={`M${x} 336Q${x + 4} 300 ${x + 26} 298Q${x + 50} 300 ${x + 54} 336Z`} fill={DIRT} stroke={HIGHLIGHT} strokeWidth="5" strokeLinejoin="round" />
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
      </motion.g>
      </g>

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

      {label && <Label text={label} />}
    </svg>
  )
}
