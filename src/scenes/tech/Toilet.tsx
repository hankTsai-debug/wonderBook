import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Where toilet water goes, left to right. A house is cut open to show a toilet: its tank (with a
// float) above the bowl. A small pipe runs from the bowl down under the ground and joins a big sewer
// pipe under the road; a neighbour's pipe joins it too. The sewer pipe reaches a treatment plant: a
// tank with a screen that catches trash, a tank where round microbes eat the dirt, then a pipe of
// clean water into a river with a fish.
// `flush` empties the tank into the bowl and refills it. `sewer` sends water along the pipes.
// `clean` slides trash against the screen, makes the microbes eat and the clean water flow out.
// With reduced motion everything stays still at its end position.

const LABELS: Record<string, string> = {
  flush: '水箱的水沖進馬桶 Tank water rushes into the bowl',
  sewer: '小水管接到大水管 Small pipes join bigger pipes',
  clean: '微生物把水變乾淨 Microbes clean the water',
}
const HIGHLIGHT = '#E8A33A'
const WATER = '#4FA3D9'
const PIPE = '#7D8FA6'
// The small pipes from the two houses, and the big sewer pipe under the road.
const HOME_PIPE = 'M122 236V296H200'
const NEXT_PIPE = 'M290 240V290'
const SEWER = 'M196 300H432'
const OUT_PIPE = 'M576 282H600'
const MICROBES = [
  { x: 514, y: 300 },
  { x: 538, y: 320 },
  { x: 560, y: 296 },
]
const DIRT = [
  { x: 524, y: 284 },
  { x: 550, y: 308 },
  { x: 508, y: 324 },
  { x: 566, y: 322 },
]
const BARS = [462, 468, 474]

function Name({ x, y, zh, en, fill = '#FFFFFF' }: { x: number; y: number; zh: string; en: string; fill?: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function Toilet({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const flush = focus === 'flush'
  const sewer = focus === 'sewer'
  const clean = focus === 'clean'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'linear' })
  // One flush: the tank empties fast, waits, then fills up slowly again.
  const cycle: Transition = { duration: 4.5, times: [0, 0.2, 0.35, 1], repeat: Infinity, ease: 'easeInOut' }
  const flushing = flush && !still
  // A dashed line that seems to flow along a path while `on`.
  const flow = (on: boolean) =>
    on && !still
      ? { animate: { strokeDashoffset: [0, -32], opacity: 1 }, transition: { strokeDashoffset: loop(0.8), opacity: fade } }
      : { animate: { strokeDashoffset: 0, opacity: on ? 1 : 0 }, transition: fade }
  const pipeColor = { stroke: sewer ? HIGHLIGHT : PIPE }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="馬桶的水去哪裡：剖開的房子裡有馬桶和水箱，地底下的小水管接到馬路下的大污水管，送到污水處理廠的攔污柵和微生物池，乾淨的水流進有魚的河 Where toilet water goes: a house cut open shows a toilet and its tank, small pipes under the ground join a big sewer pipe under the road, which goes to a treatment plant with a screen and a tank of microbes, and clean water flows into a river with a fish">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={590} cy={50} r={22} fill="#F7D774" />
      {/* The ground, cut open below the grass so the pipes show. */}
      <rect y={244} width="640" height="130" fill="#A98463" />
      <rect y={238} width="640" height="8" fill="#8CCB6A" />
      {/* The road over the sewer pipe. */}
      <rect x={200} y={236} width={220} height={10} fill="#6B7785" />
      {[214, 254, 294, 334, 374].map((x) => (
        <rect key={x} x={x} y={240} width={20} height={2} fill="#FFFFFF" />
      ))}

      {/* The river, cut into the ground, with a fish. */}
      <rect x={598} y={238} width={42} height={92} fill={WATER} />
      <motion.g initial={false}
        animate={clean && !still ? { x: [-6, 4, -6] } : { x: 0 }}
        transition={clean && !still ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : fade}>
        <ellipse cx={614} cy={296} rx={10} ry={6} fill="#F29B4B" />
        <path d="M623 296l8-6v12z" fill="#F29B4B" />
        <circle cx={609} cy={294} r={1.6} fill="#33475B" />
      </motion.g>
      <Name x={619} y={350} zh="河" en="River" />

      {/* House 1, cut open: the toilet. */}
      <path d="M14 100L112 42L210 100Z" fill="#C96F4A" />
      <rect x={24} y={98} width={176} height={140} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="3" />
      <rect x={30} y={104} width={164} height={130} fill="#DDF1FF" />
      <Name x={84} y={140} zh="馬桶" en="Toilet" fill="#33475B" />
      {/* The tank. Its water drains and refills; the float rides on the water. */}
      <motion.rect x={140} y={128} width={44} height={58} rx={4} fill="#FFFFFF" strokeWidth="3" initial={false}
        animate={{ stroke: flush ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <motion.rect x={144} y={140} width={36} height={42} rx={2} fill={WATER}
        style={{ transformBox: 'fill-box', transformOrigin: 'bottom' }} initial={false}
        animate={flushing ? { scaleY: [1, 0.15, 0.15, 1] } : { scaleY: 1 }} transition={flushing ? cycle : fade} />
      <motion.g initial={false} animate={flushing ? { y: [0, 34, 34, 0] } : { y: 0 }} transition={flushing ? cycle : fade}>
        <line x1={156} y1={141} x2={168} y2={141} stroke="#6B7785" strokeWidth="2" />
        <circle cx={172} cy={141} r={6} fill="#F2C94C" stroke="#B88A1F" strokeWidth="1.5" />
      </motion.g>
      {/* The handle. */}
      <rect x={130} y={136} width={12} height={5} rx={2} fill="#6B7785" />
      {/* The bowl and its seat. */}
      <rect x={146} y={184} width={12} height={12} fill="#E8EEF4" />
      <path d="M76 196H170V204C170 226 150 236 128 236H116C94 236 76 222 76 204Z" fill="#FFFFFF" stroke="#9AA7B8" strokeWidth="3" />
      <rect x={72} y={190} width={102} height={8} rx={4} fill="#E8EEF4" stroke="#9AA7B8" strokeWidth="2" />
      <ellipse cx={122} cy={216} rx={30} ry={8} fill={WATER} />
      {/* Tank water rushing into the bowl. */}
      <motion.path d="M152 186C152 200 140 206 126 214" fill="none" stroke="#2F86C9" strokeWidth="6" strokeLinecap="round"
        initial={false}
        animate={flushing ? { opacity: [0, 1, 1, 0, 0] } : { opacity: flush ? 1 : 0 }}
        transition={flushing ? { duration: 4.5, times: [0, 0.04, 0.2, 0.3, 1], repeat: Infinity } : fade} />

      {/* House 2, the neighbour's. */}
      <path d="M228 162L273 128L318 162Z" fill="#7FA36B" />
      <rect x={236} y={160} width={74} height={78} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="3" />
      <rect x={250} y={176} width={22} height={20} rx={3} fill="#BFE6FF" />
      <rect x={282} y={206} width={18} height={32} rx={2} fill="#B8C2CE" />

      {/* The pipes, then the water flowing in them. */}
      <motion.path d={HOME_PIPE} fill="none" strokeWidth="9" strokeLinejoin="round" initial={false} animate={pipeColor} transition={fade} />
      <motion.path d={NEXT_PIPE} fill="none" strokeWidth="9" initial={false} animate={pipeColor} transition={fade} />
      <motion.path d={SEWER} fill="none" strokeWidth="22" initial={false} animate={pipeColor} transition={fade} />
      <path d={OUT_PIPE} fill="none" stroke={PIPE} strokeWidth="9" />
      {[HOME_PIPE, NEXT_PIPE].map((d) => (
        <motion.path key={d} d={d} fill="none" stroke="#BFE6FF" strokeWidth="3" strokeDasharray="6 10" strokeLinejoin="round"
          initial={false} {...flow(sewer)} />
      ))}
      <motion.path d={SEWER} fill="none" stroke="#BFE6FF" strokeWidth="5" strokeDasharray="8 10" initial={false} {...flow(sewer)} />
      <Name x={316} y={334} zh="污水管" en="Sewer pipe" />

      {/* The treatment plant: a building above, two tanks below. */}
      <rect x={436} y={192} width={140} height={46} rx={4} fill="#DCE2EA" stroke="#9AA7B8" strokeWidth="3" />
      <Name x={506} y={212} zh="污水處理廠" en="Treatment plant" fill="#33475B" />
      {/* Tank 1: a screen of bars catches trash. */}
      <motion.rect x={432} y={262} width={54} height={78} rx={3} fill="#A7B9A0" strokeWidth="3" initial={false}
        animate={{ stroke: clean ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      {BARS.map((x) => (
        <line key={x} x1={x} y1={266} x2={x} y2={336} stroke="#4F5B67" strokeWidth="3" />
      ))}
      <motion.g initial={false}
        animate={clean && !still ? { x: [-10, 12, 12] } : { x: clean ? 12 : 0 }}
        transition={clean && !still ? { duration: 3, times: [0, 0.6, 1], repeat: Infinity } : fade}>
        {/* A plastic bag and a wet wipe. */}
        <path d="M438 280h10l2 14h-14z" fill="#FFFFFF" stroke="#9AA7B8" strokeWidth="1.5" />
        <rect x={436} y={308} width={14} height={10} rx={2} fill="#F4E9D8" stroke="#B8A58A" strokeWidth="1.5" />
      </motion.g>
      <Name x={459} y={352} zh="攔污柵" en="Screen" />
      <path d="M486 300H494" stroke={PIPE} strokeWidth="9" />
      {/* Tank 2: air bubbles and microbes eating the dirt. */}
      <motion.rect x={494} y={262} width={82} height={78} rx={3} fill="#B7D9CF" strokeWidth="3" initial={false}
        animate={{ stroke: clean ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      {DIRT.map((d, i) => (
        <motion.circle key={d.x} cx={d.x} cy={d.y} r={3} fill="#7A5A3A" initial={false}
          animate={clean && !still ? { opacity: [1, 1, 0, 0] } : { opacity: clean ? 0 : 1 }}
          transition={clean && !still ? { duration: 3, times: [0, 0.3 + i * 0.1, 0.5 + i * 0.1, 1], repeat: Infinity } : fade} />
      ))}
      {[506, 530, 554].map((x, i) => (
        <motion.circle key={x} cx={x} cy={334} r={2.5} fill="#FFFFFF" initial={false}
          animate={clean && !still ? { y: [0, -62], opacity: [1, 0] } : { y: 0, opacity: clean ? 1 : 0 }}
          transition={clean && !still ? loop(1.8, i * 0.5) : fade} />
      ))}
      {MICROBES.map((m, i) => (
        <motion.g key={m.x} initial={false}
          animate={clean && !still ? { y: [0, -4, 0] } : { y: 0 }}
          transition={clean && !still ? { duration: 1.2, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' } : fade}>
          <circle cx={m.x} cy={m.y} r={8} fill="#8BD17C" stroke="#4E9A45" strokeWidth="1.5" />
          <circle cx={m.x - 3} cy={m.y - 2} r={1.3} fill="#2F4A2B" />
          <circle cx={m.x + 3} cy={m.y - 2} r={1.3} fill="#2F4A2B" />
          <path d={`M${m.x - 3} ${m.y + 2}q3 3 6 0`} fill="none" stroke="#2F4A2B" strokeWidth="1.3" strokeLinecap="round" />
        </motion.g>
      ))}
      <Name x={535} y={352} zh="微生物" en="Microbes" />
      {/* Clean water flowing out to the river. */}
      <motion.path d={OUT_PIPE} fill="none" stroke="#DDF1FF" strokeWidth="3" strokeDasharray="6 10" initial={false} {...flow(clean)} />

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
