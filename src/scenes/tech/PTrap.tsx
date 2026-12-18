import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A bathroom cut open from the side. On the left, a sink sits on a cabinet with its doors taken off: the
// drain pipe bends into an S (the trap) and goes down through the floor into the sewer pipe. A little
// pool of water always sits in the bottom of the bend. On the right, a toilet is cut open to show the
// same kind of bend built into it, joined to the same sewer pipe.
// `bend` lights up both bends, and water runs from the tap down the pipe while the pool stays.
// `seal` lights up the pools: smelly puffs and a bug climb up from the sewer, bump into the water and stop.
// `dry` loops: the sink's pool dries up, a puff gets through into the room, then a cup pours water in and
// the pool fills again. With reduced motion everything stays still at its end position.
// Looping elements get a real `initial` (not `false`), so their keyframes start from the first frame.

const LABELS: Record<string, string> = {
  bend: '存水彎留住一點水 The trap keeps some water',
  seal: '水封擋住臭氣 Water blocks the smells',
  dry: '水乾了就倒杯水 Dry? Pour in some water',
}
const HIGHLIGHT = '#E8A33A'
const WATER = '#4FA3D9'
const PIPE = '#7D8FA6'
const HOLLOW = '#EEF3F8'
const INK = '#33475B'
const SMELL = '#8DB23E'
const FLOOR = 318
// The sink's drain pipe: down, round the bottom of the S, up and over the top, then down into the floor.
const SINK_PIPE = 'M200 150V214A30 30 0 0 0 260 214V190A30 30 0 0 1 320 190V346'
// The pool in the bottom of the S, and the same for the toilet's built-in bend.
const SINK_POOL = 'M200 190V214A30 30 0 0 0 260 214V190'
const TOILET_PIPE = 'M470 236V256A16 16 0 0 0 502 256V244A13 13 0 0 1 528 244V346'
const TOILET_POOL = 'M470 238V256A16 16 0 0 0 502 256V238'
const SEWER = 'M300 346H640'
// The sink pool's clip box: its top sits at the water line. DRY moves it down until the pool is gone.
const POOL_TOP = 190
const DRY = 76
// How a smelly puff climbs the sink's pipe from the sewer, as steps from (320, 330): up the right leg,
// over the top of the S, and down to the water, where it stops.
const CLIMB = { x: [0, 0, -30, -60, -60, -56], y: [0, -130, -168, -134, -130, -138] }
// In `dry` the pool is gone, so the puff goes on round the bend, up the drain and out above the sink.
const SNEAK = {
  x: [0, 0, 0, -30, -60, -60, -90, -120, -120, -120, -120],
  y: [0, 0, -130, -168, -130, -90, -66, -116, -180, -250, -250],
  opacity: [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
}
// One `dry` loop: the pool dries up, a puff sneaks in, the cup pours, the pool fills again.
const DRY_LOOP = 9
const SNEAK_TIMES = [0, 0.28, 0.31, 0.33, 0.35, 0.37, 0.39, 0.41, 0.44, 0.48, 1]

function Name({ x, y, zh, en, fill = INK }: { x: number; y: number; zh: string; en: string; fill?: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

// A little cloud of smelly air with wavy lines.
function Puff({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x - 6} cy={y + 2} r={7} fill={SMELL} stroke="#5F7F22" strokeWidth="1.5" />
      <circle cx={x + 5} cy={y - 2} r={8} fill={SMELL} stroke="#5F7F22" strokeWidth="1.5" />
      <path d={`M${x - 6} ${y - 12}q3 -4 0 -8M${x + 4} ${y - 14}q3 -4 0 -8`} fill="none" stroke="#6E8F2E" strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

// A cup of water.
function Cup() {
  return (
    <g>
      <path d="M262 44H286L282 74H266Z" fill="#DDF1FF" stroke="#2F86C9" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x={265} y={56} width={18} height={16} fill={WATER} opacity={0.8} />
    </g>
  )
}

// A small round bug.
function Bug({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 7} ${y - 3}h-4M${x - 7} ${y + 3}h-4M${x + 7} ${y - 3}h4M${x + 7} ${y + 3}h4`} stroke="#4A3626" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx={x} cy={y} rx={7} ry={6} fill="#8A5A3C" />
      <circle cx={x} cy={y - 7} r={3.5} fill="#4A3626" />
    </g>
  )
}

export default function PTrap({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const bend = focus === 'bend'
  const seal = focus === 'seal'
  const dry = focus === 'dry'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'linear' })
  // A dashed line that seems to flow along a path while `on`.
  const flow = (on: boolean) =>
    on && !still
      ? { animate: { strokeDashoffset: [0, -32], opacity: 1 }, transition: { strokeDashoffset: loop(0.8), opacity: fade } }
      : { animate: { strokeDashoffset: 0, opacity: on ? 1 : 0 }, transition: fade }
  const drying = dry && !still
  const climbing = seal && !still
  const pipeStroke = { stroke: bend ? HIGHLIGHT : PIPE }
  const poolGlow = { opacity: seal || dry ? 1 : 0 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="浴室的剖面：洗手台下面的水管彎成 S 形，彎的底部留著一點水，下水道的臭氣和小蟲被水擋住；旁邊剖開的馬桶裡也有一樣的彎管；水乾了以後倒一杯水補回來 A bathroom cut open: the pipe under a sink bends into an S with a little water left in the bottom, which stops smelly sewer air and a bug; a toilet cut open beside it has the same bend inside; when the water dries up a cup of water fills it again">
      <defs>
        <clipPath id="ptrap-pool">
          <motion.rect x={180} y={POOL_TOP} width={100} height={90} initial={{ y: 0 }}
            animate={drying ? { y: [0, DRY, DRY, 0, 0] } : { y: 0 }}
            transition={drying ? { duration: DRY_LOOP, times: [0, 0.28, 0.6, 0.74, 1], repeat: Infinity, ease: 'easeInOut' } : fade} />
        </clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      {/* Wall tiles. */}
      {[40, 80].map((y) => (
        <line key={y} x1={0} y1={y} x2={640} y2={y} stroke="#D2DBE6" strokeWidth="2" />
      ))}

      {/* The floor, then the ground under it, cut open to show the sewer pipe. */}
      <rect y={FLOOR} width="640" height="8" fill="#C9B9A6" />
      <rect y={FLOOR + 8} width="640" height="48" fill="#A98463" />
      <path d={SEWER} fill="none" stroke={PIPE} strokeWidth="18" />
      <path d={SEWER} fill="none" stroke={HOLLOW} strokeWidth="10" />
      <text x={600} y={369} textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">下水道 Sewer</text>

      {/* The sink cabinet, its doors off, and the counter with the basin and tap. */}
      <rect x={60} y={116} width={300} height={FLOOR - 116} fill="#F4E6D0" stroke="#B8A58A" strokeWidth="3" />
      <rect x={40} y={104} width={340} height={14} rx={3} fill="#DCE2EA" stroke="#9AA7B8" strokeWidth="2" />
      <path d="M150 112H250V122C250 144 230 152 200 152C170 152 150 144 150 122Z" fill="#FFFFFF" stroke="#9AA7B8" strokeWidth="3" />
      <path d="M186 104V76H226V86" fill="none" stroke="#9AA7B8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={180} y={66} width={14} height={8} rx={2} fill="#6B7785" />
      <Name x={110} y={62} zh="洗手台" en="Sink" />
      {/* Water from the tap, shown in `bend`. */}
      <motion.path d="M226 92V140" stroke={WATER} strokeWidth="4" strokeDasharray="6 6" initial={{ strokeDashoffset: 0, opacity: 0 }} {...flow(bend)} />

      {/* The S-shaped trap: pipe, its hollow inside, the pool, and water running through. */}
      <motion.path d={SINK_PIPE} fill="none" strokeWidth="22" strokeLinejoin="round" initial={false} animate={pipeStroke} transition={fade} />
      <path d={SINK_PIPE} fill="none" stroke={HOLLOW} strokeWidth="13" strokeLinejoin="round" />
      <motion.path d={SINK_POOL} fill="none" stroke={HIGHLIGHT} strokeWidth="20" strokeLinecap="round" clipPath="url(#ptrap-pool)"
        initial={{ opacity: 0 }} animate={poolGlow} transition={fade} />
      <path d={SINK_POOL} fill="none" stroke={WATER} strokeWidth="13" clipPath="url(#ptrap-pool)" />
      <motion.path d={SINK_PIPE} fill="none" stroke="#BFE6FF" strokeWidth="4" strokeDasharray="6 10" initial={{ strokeDashoffset: 0, opacity: 0 }} {...flow(bend)} />
      <Name x={150} y={262} zh="S 形存水彎" en="S-bend trap" />
      <Name x={110} y={198} zh="留著的水" en="Water stays" fill={WATER} />

      {/* Little drops leaving the pool as it dries, in `dry`. */}
      {[206, 254].map((x, i) => (
        <motion.circle key={x} cx={x} cy={200} r={2.5} fill={WATER} initial={{ y: 0, opacity: 0 }}
          animate={drying ? { y: [0, -40, 0, -40, 0, 0], opacity: [0.9, 0, 0.9, 0, 0, 0] } : { y: 0, opacity: 0 }}
          transition={drying ? { duration: DRY_LOOP, delay: i * 0.5, times: [0, 0.12, 0.12, 0.24, 0.24, 1], repeat: Infinity } : fade} />
      ))}

      {/* The cup that pours water back in, in `dry`: it shows up, then tips over the basin. */}
      <motion.g initial={{ opacity: 0 }}
        animate={drying ? { opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0] } : { opacity: dry ? 1 : 0 }}
        transition={drying ? { duration: DRY_LOOP, times: [0, 0.5, 0.52, 0.58, 0.59, 0.74, 0.75, 0.9, 0.93, 1], repeat: Infinity } : fade}>
        <Cup />
      </motion.g>
      <motion.g initial={{ opacity: 0 }}
        animate={drying ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: 0 }}
        transition={drying ? { duration: DRY_LOOP, times: [0, 0.58, 0.59, 0.74, 0.75, 1], repeat: Infinity } : fade}>
        <g transform="rotate(-60 262 74)">
          <Cup />
        </g>
      </motion.g>
      <motion.path d="M236 60C226 80 214 110 206 146" fill="none" stroke={WATER} strokeWidth="5" strokeLinecap="round" initial={{ opacity: 0 }}
        animate={drying ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: 0 }}
        transition={drying ? { duration: DRY_LOOP, times: [0, 0.59, 0.61, 0.72, 0.74, 1], repeat: Infinity } : fade} />

      {/* The toilet, cut open: tank, seat and bowl, with its own bend inside. */}
      <rect x={560} y={140} width={50} height={78} rx={5} fill="#FFFFFF" stroke="#9AA7B8" strokeWidth="3" />
      <path d="M428 218H566V230C566 262 552 284 540 292V318H456V296C440 284 428 258 428 230Z" fill="#FFFFFF" stroke="#9AA7B8" strokeWidth="3" strokeLinejoin="round" />
      <rect x={424} y={210} width={146} height={10} rx={5} fill="#E8EEF4" stroke="#9AA7B8" strokeWidth="2" />
      <path d="M440 222C446 236 458 240 470 240" fill="none" stroke="#C7D2DE" strokeWidth="3" />
      <motion.path d={TOILET_PIPE} fill="none" strokeWidth="16" strokeLinejoin="round" initial={false} animate={pipeStroke} transition={fade} />
      <path d={TOILET_PIPE} fill="none" stroke={HOLLOW} strokeWidth="9" strokeLinejoin="round" />
      <motion.path d={TOILET_POOL} fill="none" stroke={HIGHLIGHT} strokeWidth="15" strokeLinecap="round"
        initial={{ opacity: 0 }} animate={{ opacity: seal ? 1 : 0 }} transition={fade} />
      <path d={TOILET_POOL} fill="none" stroke={WATER} strokeWidth="9" />
      <Name x={500} y={118} zh="馬桶裡也有彎" en="A toilet has one too" />

      {/* Smelly puffs and a bug climb up from the sewer and stop at the water, in `seal`. */}
      <motion.g initial={{ x: 0, y: 0, opacity: 0 }}
        animate={climbing ? { ...CLIMB, opacity: [0, 1, 1, 1, 1, 0] } : { x: -60, y: -138, opacity: seal ? 1 : 0 }}
        transition={climbing ? { duration: 3.2, times: [0, 0.4, 0.55, 0.7, 0.8, 1], repeat: Infinity, ease: 'easeInOut' } : fade}>
        <Puff x={320} y={330} />
      </motion.g>
      <motion.g initial={{ x: 0, y: 0, opacity: 0 }}
        animate={climbing ? { ...CLIMB, opacity: [0, 1, 1, 1, 1, 0] } : { x: 0, y: -100, opacity: seal ? 1 : 0 }}
        transition={climbing ? { duration: 3.2, delay: 1.6, times: [0, 0.4, 0.55, 0.7, 0.8, 1], repeat: Infinity, ease: 'easeInOut' } : fade}>
        <Bug x={320} y={336} />
      </motion.g>
      <motion.g initial={{ x: 0, y: 0, opacity: 0 }}
        animate={climbing ? { x: [0, 0, -16, -34, -34, -32], y: [0, -86, -108, -84, -80, -88], opacity: [0, 1, 1, 1, 1, 0] } : { x: -34, y: -88, opacity: seal ? 1 : 0 }}
        transition={climbing ? { duration: 3.2, delay: 0.8, times: [0, 0.4, 0.55, 0.7, 0.8, 1], repeat: Infinity, ease: 'easeInOut' } : fade}>
        <Puff x={528} y={330} />
      </motion.g>
      {/* In `dry`, one puff gets past the empty bend and up into the room. */}
      <motion.g initial={{ x: 0, y: 0, opacity: 0 }}
        animate={drying ? SNEAK : { x: 0, y: 0, opacity: 0 }}
        transition={drying ? { duration: DRY_LOOP, times: SNEAK_TIMES, repeat: Infinity, ease: 'linear' } : fade}>
        <Puff x={320} y={330} />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
