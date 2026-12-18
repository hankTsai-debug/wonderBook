import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The back of a yellow garbage truck, cut open and seen from the side, facing left. The body holds
// squeezed trash and the ejector plate at its front; the rear hopper (後車斗) at the back has the
// opening, the packer blade and its hydraulic cylinder.
// `hopper` lights the opening while a grown-up tosses a bag in and a child waits a step back.
// `squeeze` swings the packer blade round the hopper again and again, sweeping the bags into the body.
// `empty` moves the truck to the incinerator: the rear hopper lifts, the ejector plate slides back and
// pushes the trash out into the trash pit. With reduced motion everything stays still at its end position.

const LABELS: Record<string, string> = {
  hopper: '垃圾袋丟進後車斗 Bags go into the rear hopper',
  squeeze: '推板把垃圾壓緊 The packer blade packs trash tight',
  empty: '後車斗打開，倒出垃圾 The back opens to empty',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2C230'
const YELLOW_EDGE = '#C99A12'
const INSIDE = '#F4F1EA'
const STEEL = '#5B6573'
const GROUND = 330
// The rear hopper turns about its top front corner when it lifts.
const HINGE = { x: 400, y: 140 }
// The packer blade turns about this point, inside the rear hopper.
const PIVOT = { x: 465, y: 165 }
const BLADE = 96
// Squeezed trash in the body, as blocks. The ejector plate pushes them out the back.
const TRASH = [
  { x: 122, y: 200, w: 70, c: '#7FA36B' },
  { x: 196, y: 196, w: 64, c: '#4C8FD6' },
  { x: 264, y: 204, w: 60, c: '#B8C2CE' },
  { x: 328, y: 210, w: 60, c: '#C98A5A' },
  { x: 122, y: 248, w: 90, c: '#8A6BC4' },
  { x: 216, y: 250, w: 84, c: '#E0A050' },
  { x: 304, y: 252, w: 84, c: '#6FAF9A' },
]
// Pieces that tumble into the pit while emptying, and how far right each one lands.
const PIECES = [
  { c: '#8A6BC4', dx: 20 },
  { c: '#E0A050', dx: 44 },
  { c: '#6FAF9A', dx: 66 },
]
// The bags waiting in the hopper.
const BAGS = [
  { x: 492, y: 270, c: '#4C8FD6' },
  { x: 516, y: 276, c: '#2E9E6A' },
]

function Name({ x, y, zh, en, fill = INK }: { x: number; y: number; zh: string; en: string; fill?: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

function Bag({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g>
      <path d={`M${x} ${y - 12}c-9 0-14 9-12 18 2 7 22 7 24 0 2-9-3-18-12-18z`} fill={c} />
      <path d={`M${x - 4} ${y - 10}l4-6 4 6`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

export default function GarbageCompactor({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const hopper = focus === 'hopper'
  const squeeze = focus === 'squeeze'
  const empty = focus === 'empty'
  const fade = { duration: still ? 0 : 0.5 }
  const move = !still
  // One packing cycle: swing back, drop behind the bags, sweep them forward, slide them in.
  const cycle = (duration: number): Transition => ({ duration, repeat: Infinity, ease: 'easeInOut', times: [0, 0.25, 0.6, 0.8, 1] })
  // One emptying cycle: the ejector plate slides back, the trash drops into the pit, the plate returns.
  const eject: Transition = { duration: 5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.45, 0.6, 0.9, 1] }
  // The trash comes back only once the ejector plate is home again, so the loop can start over.
  const refill: Transition = { duration: 5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.35, 0.45, 0.5, 0.92, 1] }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="剖開的垃圾車後半部：車身裡壓緊的垃圾和前面的排出板，後車斗裡有開口、推板和油壓缸；在焚化廠，後車斗升起，排出板把垃圾推進垃圾貯坑 The back half of a garbage truck cut open: squeezed trash in the body with the ejector plate at its front, and the rear hopper with its opening, packer blade and hydraulic cylinder; at the incinerator the rear hopper lifts and the ejector plate pushes the trash into the trash pit">
      <rect width="640" height="420" fill="#E0E7EF" />

      {/* Homes on the street, or the incinerator wall when emptying. */}
      <motion.g initial={false} animate={{ opacity: empty ? 0 : 1 }} transition={fade}>
        <rect x={430} y={34} width={90} height={80} fill="#F1E6D6" stroke="#B8C2CE" strokeWidth="3" />
        <rect x={540} y={20} width={84} height={94} fill="#F4F1EA" stroke="#B8C2CE" strokeWidth="3" />
        {[0, 1].map((c) => <rect key={c} x={444 + c * 34} y={52} width={24} height={20} rx={3} fill="#BFE6FF" />)}
        {[0, 1].map((r) => [0, 1].map((c) => (
          <rect key={`${r}${c}`} x={554 + c * 32} y={34 + r * 36} width={24} height={20} rx={3} fill="#BFE6FF" />
        )))}
      </motion.g>
      <motion.g initial={false} animate={{ opacity: empty ? 1 : 0 }} transition={fade}>
        <rect x={150} y={20} width={476} height={100} fill="#DCE2EA" stroke="#9AA7B8" strokeWidth="3" />
        <Name x={300} y={56} zh="焚化廠 傾卸平台" en="Incinerator tipping floor" />
      </motion.g>

      {/* The road, and the trash pit at the incinerator. */}
      <rect y={GROUND} width="640" height="44" fill="#9AA3AD" />
      <motion.g initial={false} animate={{ opacity: empty ? 1 : 0 }} transition={fade}>
        <rect x={560} y={GROUND - 6} width={80} height={50} fill="#4A3B2E" />
        <motion.path d="M562 374c10-26 24-30 38-18 10-14 26-12 40 2v16z" fill="#7D6A55"
          style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }} initial={{ scaleY: 0.5 }}
          animate={empty && move ? { scaleY: [0.5, 0.5, 1, 1, 0.5] } : { scaleY: empty ? 1 : 0.5 }}
          transition={empty && move ? eject : fade} />
        <Name x={600} y={GROUND + 12} zh="垃圾貯坑" en="Trash pit" fill="#FFFFFF" />
      </motion.g>

      {/* The cab, cut off at the left edge. */}
      <rect x={10} y={200} width={78} height={100} rx={8} fill={YELLOW} stroke={YELLOW_EDGE} strokeWidth="3" />
      <rect x={18} y={210} width={46} height={30} rx={4} fill="#DDF1FF" />

      {/* The body, cut open. */}
      <rect x={90} y={140} width={310} height={160} rx={6} fill={YELLOW} stroke={YELLOW_EDGE} strokeWidth="3" />
      <rect x={102} y={150} width={298} height={142} fill={INSIDE} />
      <rect x={10} y={300} width={538} height={12} fill={STEEL} />
      {[52, 300, 350].map((x) => (
        <g key={x}><circle cx={x} cy={316} r={16} fill="#333" /><circle cx={x} cy={316} r={6} fill="#C9CFD6" /></g>
      ))}

      {/* The squeezed trash. It slides out the back and drops into the pit when emptying. */}
      <motion.g initial={{ x: 0, opacity: 1 }}
        animate={empty && move ? { x: [0, 184, 236, 0, 0, 0], opacity: [1, 1, 0, 0, 0, 1] } : { x: 0, opacity: empty ? 0 : 1 }}
        transition={empty && move ? refill : fade}>
        {TRASH.map((t) => <rect key={`${t.x}${t.y}`} x={t.x} y={t.y} width={t.w} height={t.y < 240 ? 44 : 40} rx={8} fill={t.c} />)}
      </motion.g>
      {/* Empty: pieces of trash tumble off the back into the pit. */}
      {PIECES.map((p, i) => (
        <motion.rect key={p.c} x={548} y={262} width={26} height={22} rx={5} fill={p.c} initial={{ x: 0, y: 0, opacity: 0 }}
          animate={empty && move ? { x: [0, p.dx], y: [0, 70], opacity: [0, 1, 1, 0] } : { x: p.dx, y: 70, opacity: 0 }}
          transition={empty && move ? { duration: 1, delay: 1.6 + i * 0.25, repeat: Infinity, repeatDelay: 4, ease: 'easeIn' } : fade} />
      ))}
      {/* Squeeze: arrows show the trash being packed toward the front. */}
      {[0, 1].map((i) => (
        <motion.path key={i} d={`M${330 - i * 110} ${170}h-40m10-8l-10 8 10 8`} fill="none" stroke={HIGHLIGHT} strokeWidth="5"
          strokeLinecap="round" strokeLinejoin="round" initial={{ x: 0, opacity: 0 }}
          animate={squeeze && move ? { x: [0, -16, 0], opacity: 1 } : { x: 0, opacity: squeeze ? 1 : 0 }}
          transition={squeeze && move ? { x: { duration: 1.2, repeat: Infinity, delay: i * 0.3 }, opacity: fade } : fade} />
      ))}

      {/* The ejector plate at the front of the body, on a long hydraulic cylinder. */}
      <motion.g initial={{ x: 0 }}
        animate={empty ? (move ? { x: [0, 236, 236, 0, 0] } : { x: 236 }) : { x: 0 }}
        transition={empty && move ? eject : fade}>
        <rect x={90} y={216} width={18} height={10} fill="#C9CFD6" />
        <motion.rect x={104} y={152} width={14} height={138} rx={3} strokeWidth="3" initial={false}
          animate={{ fill: empty ? HIGHLIGHT : STEEL, stroke: empty ? HIGHLIGHT : STEEL }} transition={fade} />
      </motion.g>
      <rect x={102} y={214} width={10} height={14} fill="#E07A2A" />
      <Name x={111} y={118} zh="排出板" en="Ejector plate" />
      <Name x={250} y={GROUND + 18} zh="車身" en="Body" fill="#FFFFFF" />

      {/* The rear hopper. It turns about its top front corner when emptying. */}
      <motion.g style={{ transformBox: 'fill-box', transformOrigin: 'center' }} initial={{ rotate: 0 }}
        animate={{ rotate: empty ? -34 : 0 }} transition={empty && move ? { duration: 1.2, ease: 'easeInOut' } : fade}>
        {/* An invisible circle centered on the hinge, so the group turns about the hinge. */}
        <circle cx={HINGE.x} cy={HINGE.y} r={225} fill="transparent" />
        <motion.path d="M400 140H530Q548 140 548 158V300H400Z" fill={YELLOW} strokeWidth="3" initial={false}
          animate={{ stroke: empty ? HIGHLIGHT : YELLOW_EDGE }} transition={fade} />
        <path d="M402 152H534V292H402Z" fill={INSIDE} />
        {/* The opening at the back, where the bags go in. */}
        <rect x={532} y={208} width={18} height={50} fill={INSIDE} />
        <motion.rect x={538} y={206} width={14} height={54} rx={4} fill="none" strokeWidth="4" initial={{ opacity: 0 }}
          stroke={HIGHLIGHT}
          animate={hopper && move ? { opacity: [0.3, 1, 0.3] } : { opacity: hopper ? 1 : 0 }}
          transition={hopper && move ? { duration: 1.4, repeat: Infinity } : fade} />
        {/* The hopper floor, a curved bowl. */}
        <path d="M404 238Q408 294 466 294H534V258" fill="none" stroke="#6B7785" strokeWidth="6" />

        {/* The bags in the hopper. While squeezing, the blade sweeps them into the body. */}
        <motion.g initial={{ x: 0, opacity: 1 }}
          animate={squeeze && move ? { x: [0, 0, -70, -110, 0], opacity: [1, 1, 1, 0, 1] } : { x: 0, opacity: empty ? 0 : 1 }}
          transition={squeeze && move ? cycle(3.6) : fade}>
          {BAGS.map((b) => <Bag key={b.x} {...b} />)}
        </motion.g>

        {/* The hydraulic cylinder that drives the packer blade. */}
        <rect x={406} y={157} width={40} height={14} rx={4} fill="#E07A2A" />
        <motion.g initial={{ x: 0 }}
          animate={squeeze && move ? { x: [0, 0, 0, -26, 0] } : { x: 0 }}
          transition={squeeze && move ? cycle(3.6) : fade}>
          <rect x={440} y={161} width={PIVOT.x - 440} height={6} fill="#C9CFD6" />
          {/* The packer blade, drawn hanging down from its pivot. */}
          <motion.g style={{ transformBox: 'fill-box', transformOrigin: 'center' }} initial={{ rotate: -45 }}
            animate={squeeze && move ? { rotate: [-45, -50, 25, 25, -45] } : { rotate: squeeze ? 10 : -45 }}
            transition={squeeze && move ? cycle(3.6) : fade}>
            <circle cx={PIVOT.x} cy={PIVOT.y} r={BLADE + 4} fill="transparent" />
            <motion.path d={`M${PIVOT.x - 6} ${PIVOT.y}h12v${BLADE - 16}l-6 16-6-16z`} strokeWidth="3" initial={false}
              animate={{ fill: squeeze ? HIGHLIGHT : STEEL, stroke: squeeze ? '#B9721B' : STEEL }} transition={fade} />
            <circle cx={PIVOT.x} cy={PIVOT.y} r={7} fill="#333" />
          </motion.g>
        </motion.g>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: empty ? 0 : 1 }} transition={fade}>
        <Name x={444} y={118} zh="推板" en="Packer blade" />
        <Name x={474} y={GROUND + 18} zh="後車斗" en="Rear hopper" fill="#FFFFFF" />
      </motion.g>

      {/* Hopper: a grown-up tosses a bag in; the child waits a step back. */}
      <motion.g initial={false} animate={{ opacity: empty ? 0 : 1 }} transition={fade}>
        <circle cx={590} cy={246} r={9} fill="#F2C9A0" />
        <rect x={581} y={256} width={18} height={40} rx={6} fill="#2F6FD6" />
        <rect x={582} y={296} width={6} height={34} fill={INK} />
        <rect x={592} y={296} width={6} height={34} fill={INK} />
        <path d="M582 268l-14 8" stroke="#F2C9A0" strokeWidth="4" strokeLinecap="round" />
        <circle cx={622} cy={284} r={7} fill="#F2C9A0" />
        <rect x={615} y={292} width={14} height={22} rx={5} fill="#E0463A" />
        <rect x={616} y={314} width={5} height={16} fill={INK} />
        <rect x={623} y={314} width={5} height={16} fill={INK} />
      </motion.g>
      <motion.g initial={{ x: 0, y: 0, opacity: 0 }}
        animate={hopper && move ? { x: [0, -24, -44], y: [0, -24, 4], opacity: [1, 1, 0] } : { x: -44, y: 4, opacity: 0 }}
        transition={hopper && move ? { duration: 1.6, repeat: Infinity, repeatDelay: 0.8, ease: 'easeOut' } : fade}>
        <Bag x={566} y={278} c="#E0A050" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
