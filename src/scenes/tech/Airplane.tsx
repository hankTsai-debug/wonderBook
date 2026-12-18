import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The sky over a runway. `wing` shows a big wing cut across: air flows past it and is turned down, and
// a big arrow pushes the wing up (lift). `engine` shows a plane speeding down the runway and lifting
// off, with its engine lit. `forces` shows the plane in the sky with four arrows: lift up, weight
// down, thrust forward and drag back, and the lift arrow grows. With reduced motion everything stays
// still at its end position.

const LABELS: Record<string, string> = {
  wing: '機翼把空氣往下推 Wings turn the air down',
  engine: '引擎把飛機往前推 Engines push the plane forward',
  forces: '升力比重量大，就往上飛 More lift than weight: up!',
}
const HIGHLIGHT = '#E8A33A'
const TEXT = '#33475B'
// The streamlines above the wing (distance from the wing) and below it.
const ABOVE = [34, 66, 98]
const BELOW = [34, 70]

/** A plane seen from the side, nose to the right, centred on (0, 0). */
function Plane({ engineFill }: { engineFill: string }) {
  return (
    <g>
      <path d="M-86 -12L-102 -50H-76L-56 -12Z" fill="#2F6FD6" />
      <path d="M-90 -6Q-90 -14 -80 -14H58Q92 -14 98 0Q92 14 58 14H-80Q-90 14 -90 6Z" fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="2" />
      <path d="M70 -10Q86 -8 90 -2H70Z" fill="#5B8FD6" />
      {[-60, -46, -32, -18, -4, 10, 24, 38, 52].map((x) => (
        <circle key={x} cx={x} cy={-3} r={3.2} fill="#5B8FD6" />
      ))}
      <path d="M-14 4L-38 26H-22L20 4Z" fill="#7D8FA6" />
      <circle cx={-40} cy={24} r={6} fill="#33475B" />
      <circle cx={56} cy={22} r={5} fill="#33475B" />
      <motion.rect x={-24} y={14} width={34} height={13} rx={6.5} initial={false} animate={{ fill: engineFill }} transition={{ duration: 0.5 }} />
    </g>
  )
}

/** An arrow from (x1, y1) to (x2, y2) with a head at the end. */
function Arrow({ x1, y1, x2, y2, color, width = 12 }: { x1: number; y1: number; x2: number; y2: number; color: string; width?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const head = width * 1.8
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${angle})`}>
      <rect x={0} y={-width / 2} width={Math.max(len - head, 0)} height={width} fill={color} />
      <path d={`M${len - head} ${-width * 1.4}L${len} 0L${len - head} ${width * 1.4}Z`} fill={color} />
    </g>
  )
}

export default function Airplane({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const wing = focus === 'wing'
  const engine = focus === 'engine'
  const forces = focus === 'forces'
  const fade = { duration: still ? 0 : 0.5 }
  const flow: Transition = { duration: 1.2, repeat: Infinity, ease: 'linear' }
  // The take-off: speed up along the runway, then tip the nose up and climb.
  const takeoff: Transition = { duration: 6, times: [0, 0.5, 0.75, 0.92, 1], repeat: Infinity, ease: 'easeIn' }
  const pulse: Transition = { duration: 2.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="天空和跑道：機翼把空氣往下推產生升力，飛機在跑道上加速起飛，飛機上的四個力：升力、重量、推力、阻力 The sky over a runway: a wing turns the air down to make lift, a plane speeds down the runway and takes off, and four forces on a plane: lift, weight, thrust and drag">
      <rect width="640" height="420" fill="#DCEFFB" />
      <g fill="#FFFFFF" opacity={0.9}>
        <ellipse cx={90} cy={70} rx={46} ry={16} />
        <ellipse cx={120} cy={60} rx={30} ry={16} />
        <ellipse cx={540} cy={110} rx={50} ry={16} />
        <ellipse cx={570} cy={98} rx={28} ry={14} />
      </g>

      {/* The ground and the runway, hidden while the wing is shown up close. */}
      <motion.g initial={false} animate={{ opacity: wing ? 0 : 1 }} transition={fade}>
        <rect y={330} width="640" height="44" fill="#8CCB6A" />
        <rect y={334} width="640" height="28" fill="#6B7785" />
        <path d="M0 348H640" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="22 18" />
      </motion.g>

      {/* Wing: a wing cut across, with air flowing past and turned down. */}
      <motion.g initial={false} animate={{ opacity: wing ? 1 : 0 }} transition={fade}>
        {ABOVE.map((d) => (
          <motion.path key={`a${d}`} fill="none" stroke="#2F6FD6" strokeWidth="4" strokeLinecap="round" strokeDasharray="16 12"
            d={`M20 ${172 - d}C160 ${172 - d} 230 ${150 - d * 0.9} 330 ${168 - d * 0.75}S520 ${236 - d * 0.35} 610 ${262 - d * 0.2}`}
            initial={false} animate={wing && !still ? { strokeDashoffset: [0, -56] } : { strokeDashoffset: 0 }}
            transition={wing && !still ? flow : { duration: 0 }} />
        ))}
        {BELOW.map((d) => (
          <motion.path key={`b${d}`} fill="none" stroke="#2F6FD6" strokeWidth="4" strokeLinecap="round" strokeDasharray="16 12"
            d={`M20 ${206 + d}C170 ${206 + d} 300 ${222 + d * 0.8} 440 ${232 + d * 0.6}S560 ${262 + d * 0.4} 610 ${280 + d * 0.3}`}
            initial={false} animate={wing && !still ? { strokeDashoffset: [0, -56] } : { strokeDashoffset: 0 }}
            transition={wing && !still ? flow : { duration: 0 }} />
        ))}
        <path d="M150 204C170 150 300 140 452 214C330 226 200 228 150 204Z" fill="#7D8FA6" stroke="#4E5D6E" strokeWidth="3" />
        <Arrow x1={590} y1={268} x2={612} y2={300} color="#2F6FD6" width={8} />
        <text x={70} y={110} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>空氣 Air →</text>
        <text x={240} y={256} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>機翼 Wing</text>
        <text x={520} y={340} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>空氣往下 Air turned down</text>
        <motion.g style={{ transformOrigin: '300px 186px' }} initial={false}
          animate={wing && !still ? { scaleY: [0.6, 1] } : { scaleY: 1 }} transition={wing && !still ? pulse : fade}>
          <Arrow x1={300} y1={186} x2={300} y2={60} color={HIGHLIGHT} width={18} />
        </motion.g>
        <text x={300} y={40} textAnchor="middle" fontSize="20" fontWeight="900" fill="#B36B00">升力 Lift</text>
      </motion.g>

      {/* Engine: the plane speeds down the runway and lifts off. */}
      <motion.g initial={false} animate={{ opacity: engine ? 1 : 0 }} transition={fade}>
        <motion.g initial={false}
          animate={engine && !still
            ? { x: [110, 330, 440, 520, 520], y: [0, 0, -50, -130, -130], rotate: [0, 0, -10, -12, -12], opacity: [1, 1, 1, 1, 0] }
            : { x: 400, y: -40, rotate: -10, opacity: 1 }}
          transition={engine && !still ? takeoff : fade}>
          {/* Speed lines behind the plane. */}
          <g stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity={0.9}>
            <path d="M-150 296H-110M-160 308H-118M-146 320H-112" />
          </g>
          <g transform="translate(0 304)">
            <Plane engineFill={HIGHLIGHT} />
            <Arrow x1={26} y1={20} x2={86} y2={20} color="#2E8B57" width={7} />
          </g>
        </motion.g>
        <text x={580} y={322} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>跑道 Runway</text>
        <text x={330} y={60} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>越跑越快，就飛起來了</text>
        <text x={330} y={80} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>Faster and faster, then up!</text>
      </motion.g>

      {/* Forces (and no focus): the plane in the sky, with four arrows for `forces`. */}
      <motion.g initial={false} animate={{ opacity: wing || engine ? 0 : 1 }} transition={fade}>
        <motion.g initial={false} animate={forces && !still ? { y: [8, -14] } : { y: 0 }} transition={forces && !still ? pulse : fade}>
          <motion.g initial={false} animate={{ opacity: forces ? 1 : 0 }} transition={fade}>
            <Arrow x1={320} y1={230} x2={320} y2={318} color="#5B6573" />
            <Arrow x1={418} y1={190} x2={540} y2={190} color="#2E8B57" />
            <Arrow x1={222} y1={190} x2={110} y2={190} color="#D2342B" />
            <motion.g style={{ transformOrigin: '320px 172px' }} initial={false}
              animate={forces && !still ? { scaleY: [0.75, 1.15] } : { scaleY: 1.15 }} transition={forces && !still ? pulse : fade}>
              <Arrow x1={320} y1={172} x2={320} y2={80} color={HIGHLIGHT} width={14} />
            </motion.g>
            <text x={320} y={52} textAnchor="middle" fontSize="17" fontWeight="900" fill="#B36B00">升力 Lift</text>
            <text x={400} y={312} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>重量 Weight</text>
            <text x={540} y={170} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>推力 Thrust</text>
            <text x={110} y={170} textAnchor="middle" fontSize="15" fontWeight="800" fill={TEXT}>阻力 Drag</text>
          </motion.g>
          <g transform="translate(320 190)">
            <Plane engineFill="#5B6573" />
          </g>
        </motion.g>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
