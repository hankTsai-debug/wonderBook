import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A yellow excavator on tracks beside a dirt pile, seen from the side. The top half (body, cab, boom,
// arm and bucket) sits on a turntable above the tracks. A pump box in the body sends oil along a hose
// to the boom cylinder under the boom.
// `arm` cuts the boom cylinder open: orange oil dots flow from the pump to the cylinder, the rod slides
// out, and the boom and bucket lift out of the dirt and come back down.
// `oil` lights the cylinder and opens a bubble: a thin piston and a fat piston joined by orange oil.
// The thin one goes down a lot, and the fat one lifts a rock a little ("1" and "10").
// On the deeper fact (大 only, focus `oil`) the bubble grows tick marks instead: the thin piston goes
// down 10 ticks ("10 英寸 in") while the fat one rises 1 tick ("1 英寸 in"). Only the bubble glows. With
// reduced motion it holds the end: the thin piston 10 ticks down, the fat one 1 tick up.
// `turn` lights the turntable and the tracks: the top half swings round (a squash fakes the turn),
// then the track treads roll and the machine creeps forward a little.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  arm: '油推著手臂動 Oil pushes the arm',
  oil: '小小推，大大舉 Small push, big lift',
  turn: '上半身會轉圈 The top can turn round',
}
const DEEPER_LABEL = '推 10 英寸，舉 1 英寸 Push 10 in, lift 1 in'
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const OIL = '#E2701E'
const STEEL = '#6B7785'
const GROUND = 336
// The boom pivot, the boom cylinder's base on the body, and where the rod meets the boom (at rest).
const P = { x: 340, y: 240 }
const A = { x: 368, y: 288 }
const Q0 = { x: 398, y: 196 }
const LIFT = -14
const STEPS = 9
// Boom angles from rest to fully up, spaced so a linear tween looks smooth.
const ANGLES = Array.from({ length: STEPS }, (_, i) => (LIFT * (1 - Math.cos((Math.PI * i) / (STEPS - 1)))) / 2)

/** Where the rod meets the boom when the boom has turned `deg` degrees about P. */
function rodEnd(deg: number) {
  const r = (deg * Math.PI) / 180
  const dx = Q0.x - P.x
  const dy = Q0.y - P.y
  return { x: P.x + dx * Math.cos(r) - dy * Math.sin(r), y: P.y + dx * Math.sin(r) + dy * Math.cos(r) }
}
const ENDS = ANGLES.map(rodEnd)
const BARREL = ENDS.map((q) => (Math.atan2(q.y - A.y, q.x - A.x) * 180) / Math.PI)

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function Excavator({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const arm = focus === 'arm'
  const oil = focus === 'oil' && !deeper
  const ticks = focus === 'oil' && deeper
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const turn = focus === 'turn'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' })
  const lifting = arm && !still
  const swing = turn && !still
  const pressing = (oil || ticks) && !still
  // With reduced motion, `arm` holds the boom up; otherwise it rests at angle 0.
  const pose = arm ? STEPS - 1 : 0
  const boomT: Transition = lifting ? { duration: 2.6, repeat: Infinity, repeatType: 'reverse', ease: 'linear' } : fade
  const cylLit = arm || oil
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="挖土機：履帶上的黃色挖土機站在土堆旁，上半身有駕駛室、大臂、小臂和挖斗，車身裡的幫浦把油送到大臂下面的油壓缸 An excavator: a yellow excavator on tracks beside a dirt pile, with a cab, a boom, an arm and a bucket on top; a pump in the body sends oil to the cylinder under the boom">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={600} cy={40} r={20} fill="#F6D06B" />
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#B08A64" />
      <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />
      {/* The dirt pile. */}
      <path d="M450 336Q488 272 548 276Q606 280 640 306V336Z" fill="#8E6A48" />
      {[[520, 304], [566, 298], [606, 316], [486, 324]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#6E5034" />)}

      <motion.g initial={{ x: 0 }} animate={swing ? { x: [0, 0, 26] } : { x: 0 }}
        transition={swing ? { duration: 6, times: [0, 0.55, 1], repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' } : fade}>
        {/* The tracks. */}
        <motion.rect x={150} y={300} width={220} height={36} rx={18} initial={false}
          animate={{ fill: '#4A5562', stroke: turn ? HIGHLIGHT : '#2F3843' }} strokeWidth={turn ? 5 : 2} transition={fade} />
        {[172, 216, 260, 304, 348].map((x) => <circle key={x} cx={x} cy={318} r={9} fill="#8A96A3" stroke="#2F3843" strokeWidth="2" />)}
        <motion.path d="M162 302H358" stroke="#2F3843" strokeWidth="4" strokeDasharray="6 8" fill="none" initial={{ strokeDashoffset: 0 }}
          animate={swing ? { strokeDashoffset: [0, 0, -84] } : { strokeDashoffset: 0 }}
          transition={swing ? { duration: 6, times: [0, 0.55, 1], repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' } : fade} />
        {/* The turntable. */}
        <motion.rect x={200} y={286} width={120} height={14} rx={3} initial={false}
          animate={{ fill: turn ? HIGHLIGHT : STEEL }} transition={fade} />

        {/* The top half: it squashes sideways to look as if it turns round. */}
        <motion.g initial={{ scaleX: 1 }} animate={swing ? { scaleX: [1, 0.45, 1] } : { scaleX: 1 }}
          transition={swing ? { duration: 3.3, repeat: Infinity, repeatDelay: 2.7, ease: 'easeInOut' } : fade}
          style={{ transformBox: 'view-box', originX: '260px', originY: '0px' }}>
          {/* Body, counterweight and cab. */}
          <rect x={152} y={244} width={32} height={46} rx={6} fill={DARK_YELLOW} />
          <rect x={170} y={236} width={180} height={54} rx={6} fill={YELLOW} />
          {[196, 206, 216].map((x) => <path key={x} d={`M${x} 252v22`} stroke={DARK_YELLOW} strokeWidth="3" />)}
          <rect x={262} y={172} width={68} height={66} rx={8} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
          <path d="M272 182H322V214H272Z" fill="#9CC8E8" />
          {/* The pump box, with a hose to the cylinder. */}
          <motion.rect x={226} y={252} width={34} height={26} rx={3} initial={false}
            animate={{ fill: arm ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
          <path d={`M260 270H344L${A.x} ${A.y}`} fill="none" stroke={arm ? OIL : '#2F3843'} strokeWidth="4" strokeLinejoin="round" />
          {arm && [0, 0.6, 1.2].map((d) => (
            <motion.circle key={d} r={4} fill="#FFF3D6" stroke={OIL} strokeWidth="2"
              initial={{ cx: 260, cy: 270 }} animate={still ? { cx: 330, cy: 270 } : { cx: [260, 344, A.x], cy: [270, 270, A.y] }}
              transition={still ? fade : { duration: 1.8, delay: d, repeat: Infinity, ease: 'linear' }} />
          ))}

          {/* The boom cylinder: the rod reaches the boom; the barrel turns about its base. */}
          <motion.line x1={A.x} y1={A.y} stroke="#C7CED6" strokeWidth="6" strokeLinecap="round"
            initial={{ x2: ENDS[pose].x, y2: ENDS[pose].y }}
            animate={lifting ? { x2: ENDS.map((q) => q.x), y2: ENDS.map((q) => q.y) } : { x2: ENDS[pose].x, y2: ENDS[pose].y }}
            transition={boomT} />
          <motion.g initial={{ rotate: BARREL[pose] }} animate={lifting ? { rotate: BARREL } : { rotate: BARREL[pose] }} transition={boomT}
            style={{ transformBox: 'view-box', originX: `${A.x}px`, originY: `${A.y}px` }}>
            <rect x={A.x - 4} y={A.y - 8} width={62} height={16} rx={5} fill={cylLit ? '#FFFFFF' : STEEL}
              stroke={cylLit ? HIGHLIGHT : '#4A5562'} strokeWidth={cylLit ? 4 : 2} />
            {cylLit && <rect x={A.x} y={A.y - 4} width={54} height={8} rx={2} fill={OIL} />}
          </motion.g>
          <circle cx={A.x} cy={A.y} r={5} fill="#4A5562" />

          {/* Boom, arm and bucket turn together about the pivot. */}
          <motion.g initial={{ rotate: ANGLES[pose] }} animate={lifting ? { rotate: ANGLES } : { rotate: ANGLES[pose] }} transition={boomT}
            style={{ transformBox: 'view-box', originX: `${P.x}px`, originY: `${P.y}px` }}>
            <path d={`M${P.x} ${P.y}L450 150`} stroke={YELLOW} strokeWidth="22" strokeLinecap="round" />
            <path d="M450 150L504 236" stroke={YELLOW} strokeWidth="15" strokeLinecap="round" />
            <path d={`M${P.x} ${P.y}L450 150L504 236`} stroke={DARK_YELLOW} strokeWidth="2" fill="none" />
            <path d="M494 230L534 244L528 276Q506 288 488 270Z" fill="#4A5562" />
            <path d="M500 282l-4 8M512 284l-2 9M524 280l0 9" stroke="#4A5562" strokeWidth="4" strokeLinecap="round" />
            <path d="M498 258Q512 248 526 256" stroke="#8E6A48" strokeWidth="8" strokeLinecap="round" opacity={arm ? 1 : 0} />
            <circle cx={P.x} cy={P.y} r={6} fill="#4A5562" />
            <circle cx={450} cy={150} r={5} fill="#4A5562" />
          </motion.g>
        </motion.g>
      </motion.g>

      {arm && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <Name x={210} y={206} zh="幫浦" en="Pump" />
          <Name x={384} y={302} zh="油壓缸" en="Cylinder" anchor="start" />
        </motion.g>
      )}
      {turn && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <path d="M210 150Q260 120 310 150" fill="none" stroke={HIGHLIGHT} strokeWidth="5" strokeLinecap="round" />
          <path d="M302 138L314 152L297 156Z" fill={HIGHLIGHT} />
          <path d="M218 138L206 152L223 156Z" fill={HIGHLIGHT} />
          <Name x={260} y={354} zh="轉盤和履帶" en="Turntable and tracks" fill="#FFFFFF" />
        </motion.g>
      )}

      {/* The bubble: a thin piston and a fat piston joined by oil. */}
      {oil && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x={20} y={16} width={232} height={168} rx={18} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
          <Name x={62} y={38} zh="小小推" en="Small push" />
          <Name x={184} y={38} zh="大大舉" en="Big lift" />
          {/* Tubes. */}
          <path d="M50 64V166H222V96H146V146H72V64" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x={52} y={146} width={168} height={18} fill={OIL} />
          <motion.rect x={52} width={18} fill={OIL} initial={{ y: 82, height: 64 }}
            animate={pressing ? { y: [82, 112], height: [64, 34] } : { y: 82, height: 64 }} transition={pressing ? loop(2.4) : fade} />
          <motion.rect x={148} width={72} fill={OIL} initial={{ y: 118, height: 28 }}
            animate={pressing ? { y: [118, 112], height: [28, 34] } : { y: 118, height: 28 }} transition={pressing ? loop(2.4) : fade} />
          {/* The thin piston and its push. */}
          <motion.g initial={{ y: 0 }} animate={pressing ? { y: [0, 30] } : { y: 0 }} transition={pressing ? loop(2.4) : fade}>
            <rect x={50} y={76} width={22} height={7} rx={2} fill={STEEL} />
            <path d="M61 58V74" stroke={INK} strokeWidth="3" />
            <path d="M55 66L61 76L67 66" fill="none" stroke={INK} strokeWidth="3" />
            <text x={80} y={74} fontSize="16" fontWeight="900" fill={INK}>1</text>
          </motion.g>
          {/* The fat piston lifting a rock. */}
          <motion.g initial={{ y: 0 }} animate={pressing ? { y: [0, -6] } : { y: 0 }} transition={pressing ? loop(2.4) : fade}>
            <rect x={146} y={112} width={76} height={7} rx={2} fill={STEEL} />
            <path d="M150 112Q152 82 184 80Q216 82 218 112Z" fill="#9AA7B8" />
            <text x={184} y={104} textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF">10</text>
          </motion.g>
        </motion.g>
      )}

      {/* The deeper bubble: the same two pistons, with tick marks. The thin one goes down 10 ticks, the fat one up 1. */}
      {ticks && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x={20} y={16} width={232} height={214} rx={18} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
          <Name x={78} y={38} zh="往下 10 英寸" en="Down 10 in" anchor="start" />
          <Name x={240} y={104} zh="上升 1 英寸" en="Up 1 in" anchor="end" />
          {/* Ticks: ten steps by the thin tube, one step by the fat tube. */}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M72 ${73 + i * 10}H${i % 5 === 0 ? 86 : 80}`} stroke={INK} strokeWidth="2" />
          ))}
          <path d="M236 166H248M236 176H248" stroke={INK} strokeWidth="2" />
          {/* Tubes and oil. */}
          <path d="M54 56V214H232V140M128 140V200H68V56" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x={56} y={200} width={174} height={12} fill={OIL} />
          <motion.rect x={56} width={10} fill={OIL} initial={{ y: still ? 176 : 76, height: still ? 24 : 124 }}
            animate={pressing ? { y: [76, 176], height: [124, 24] } : { y: 176, height: 24 }} transition={pressing ? loop(3) : fade} />
          <motion.rect x={130} width={100} fill={OIL} initial={{ y: still ? 172 : 182, height: still ? 28 : 18 }}
            animate={pressing ? { y: [182, 172], height: [18, 28] } : { y: 172, height: 28 }} transition={pressing ? loop(3) : fade} />
          {/* The thin piston and its push. */}
          <motion.g initial={{ y: still ? 100 : 0 }} animate={pressing ? { y: [0, 100] } : { y: 100 }} transition={pressing ? loop(3) : fade}>
            <rect x={54} y={70} width={14} height={6} rx={2} fill={STEEL} />
            <path d="M61 52V68M55 60L61 70L67 60" fill="none" stroke={INK} strokeWidth="3" />
          </motion.g>
          {/* The fat piston lifting a rock. */}
          <motion.g initial={{ y: still ? -10 : 0 }} animate={pressing ? { y: [0, -10] } : { y: -10 }} transition={pressing ? loop(3) : fade}>
            <rect x={128} y={176} width={104} height={6} rx={2} fill={STEEL} />
            <path d="M136 176Q140 146 180 144Q220 146 224 176Z" fill="#9AA7B8" />
          </motion.g>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
