import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A sleek white train with an orange stripe on a long viaduct over green fields. Poles on the viaduct
// hold the overhead wire, and a pantograph on the roof touches it. A road passes under the viaduct.
// A zoom bubble at the top left shows the pantograph sliding along the wire.
// `nose` lights the long nose and lets air lines flow over it. `power` lights the pantograph and the
// wire, with a soft glow where they touch and power dots running down the arm. `track` lights the
// viaduct while the piers and poles slide past, so the train seems to glide. Every loop has a real
// `initial` value, so it starts from it and keeps looping. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  nose: '長車頭跑得快又安靜 A long nose: fast and quiet',
  power: '集電弓從電線拿電 The pantograph takes power',
  track: '列車跑在高架橋上 The train runs on a viaduct',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const ORANGE = '#E46A1F'
const WIRE = '#4B5563'
const GROUND = 330
const DECK = 246
const WIRE_Y = 150
// Piers stand every 80 px, poles every 160 px; the sliding scenery repeats every 160 px.
const PIERS = Array.from({ length: 11 }, (_, i) => i * 80 - 40)
const POLES = Array.from({ length: 6 }, (_, i) => i * 160 - 100)
// The train: a long body with a long nose pointing right.
const BODY = 'M-20 196H430C500 198 548 218 566 238Q570 244 560 246H-20Z'
const NOSE = 'M430 196C500 198 548 218 566 238Q570 244 560 246H430'
const STRIPE = 'M-20 226H445C500 229 535 236 556 242L552 245C530 240 495 234 445 232H-20Z'
// Air lines that meet the nose and flow back over the roof.
const AIR = [
  'M640 238C600 238 575 228 545 216C510 200 470 188 400 188',
  'M640 218C605 218 580 208 545 197C510 184 470 177 380 177',
  'M640 198C610 198 585 189 550 181C515 169 470 165 360 165',
]
// The zoom bubble.
const BX = 112
const BY = 88
const BW = 70

function Name({ x, y, zh, en, fill = INK }: { x: number; y: number; zh: string; en: string; fill?: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function HighSpeedRail({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const nose = focus === 'nose'
  const power = focus === 'power'
  const track = focus === 'track'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'linear' })
  // A dashed line that seems to flow along its path while `on`.
  const flow = (on: boolean, length: number, duration: number) =>
    on && !still
      ? {
          initial: { strokeDashoffset: 0, opacity: 0 },
          animate: { strokeDashoffset: [0, -length], opacity: 1 },
          transition: { strokeDashoffset: loop(duration), opacity: fade },
        }
      : { initial: false as const, animate: { strokeDashoffset: 0, opacity: on ? 1 : 0 }, transition: fade }
  const glide = track && !still
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="高架橋上的高鐵：白色車身、橘色線條和長長的車頭，車頂的集電弓碰著上面的電線，空氣順著車頭流過去，高架橋下面有道路和田；左上放大的泡泡裡，集電弓在電線下面滑動 A high-speed train on a viaduct: a white body with an orange stripe and a long nose, a pantograph on the roof touching the wire above, air flowing over the nose, and a road and fields under the viaduct; a zoom bubble at the top left shows the pantograph sliding under the wire">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={604} cy={44} r={20} fill="#F6D06B" />
      <path d="M0 300C90 262 170 270 250 292C330 270 430 258 520 286C570 272 610 276 640 284V330H0Z" fill="#B9CFA8" />

      {/* Fields and the road that passes under the viaduct. */}
      <rect y={GROUND} width="640" height="44" fill="#8CCB6A" />
      {[340, 352, 364].map((y) => (
        <path key={y} d={`M0 ${y}H640`} stroke="#79B65A" strokeWidth="2" />
      ))}
      <path d="M404 374L428 330H464L500 374Z" fill="#8A96A6" />
      <path d="M446 334V372" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 6" />
      <motion.rect x={-7} y={-5} width={14} height={10} rx={3} fill="#2F80C9"
        initial={{ x: 458, y: 366, scale: 1 }}
        animate={glide ? { x: [458, 450], y: [366, 336], scale: [1, 0.5] } : { x: 456, y: 356, scale: 0.8 }}
        transition={glide ? loop(2.4) : fade} />
      <Name x={560} y={350} zh="道路" en="Road" />

      {/* Piers and poles. While `track` is on they slide left, so the train seems to glide right. */}
      <motion.g initial={{ x: 0 }} animate={glide ? { x: [0, -160] } : { x: 0 }}
        transition={glide ? loop(1.1) : { duration: 0 }}>
        {PIERS.map((x) => (
          <motion.rect key={x} x={x} y={DECK + 16} width={18} height={GROUND - DECK - 16} initial={false}
            animate={{ fill: track ? '#F3D9A8' : '#C9C2B5' }} transition={fade} />
        ))}
        {POLES.map((x) => (
          <g key={x} stroke="#6B7785" strokeWidth="4" strokeLinecap="round">
            <path d={`M${x} ${DECK}V${WIRE_Y - 18}`} />
            <path d={`M${x} ${WIRE_Y - 10}H${x + 26}`} strokeWidth="3" />
          </g>
        ))}
      </motion.g>

      {/* The viaduct deck. */}
      <motion.rect x={-10} y={DECK} width={660} height={16} strokeWidth="3" initial={false}
        animate={{ fill: track ? '#FBEBCF' : '#DCD6CB', stroke: track ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <Name x={60} y={300} zh="高架橋" en="Viaduct" />

      {/* The overhead wire: a top wire with hangers, and the contact wire under it. */}
      <path d={`M0 ${WIRE_Y - 10}H640`} stroke={WIRE} strokeWidth="1.5" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${i * 40 + 10} ${WIRE_Y - 10}V${WIRE_Y}`} stroke={WIRE} strokeWidth="1" />
      ))}
      <motion.path d={`M0 ${WIRE_Y}H640`} strokeWidth="3" initial={false}
        animate={{ stroke: power ? HIGHLIGHT : WIRE }} transition={fade} />
      <Name x={470} y={112} zh="電車線" en="Overhead wire" />

      {/* The train. */}
      <path d={BODY} fill="#FBFBF8" stroke="#9AA7B8" strokeWidth="2" />
      <path d={STRIPE} fill={ORANGE} />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={i * 30 + 8} y={207} width={18} height={10} rx={3} fill="#3B4A5C" />
      ))}
      {[140, 290].map((x) => (
        <path key={x} d={`M${x} 198V244`} stroke="#C9CED6" strokeWidth="2" />
      ))}
      <path d="M462 201C492 204 515 212 528 220L500 220C488 212 474 206 462 206Z" fill="#3B4A5C" />
      <motion.path d={NOSE} fill="none" stroke={HIGHLIGHT} strokeWidth="7" strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={nose && !still ? { opacity: [0.3, 0.9, 0.3] } : { opacity: nose ? 0.8 : 0 }}
        transition={nose && !still ? { duration: 1.6, repeat: Infinity } : fade} />
      <Name x={520} y={276} zh="長車頭" en="Long nose" />

      {/* Air flowing over the long nose. */}
      {AIR.map((d, i) => (
        <motion.path key={d} d={d} fill="none" stroke="#5B8DB8" strokeWidth="3" strokeLinecap="round"
          strokeDasharray="14 12" {...flow(nose, 52, 0.7 + i * 0.1)} />
      ))}

      {/* The pantograph on the roof: a folding arm with a bar on top that touches the wire. */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={`M290 196V190H316V196M296 190L324 170L302 ${WIRE_Y + 2}M286 ${WIRE_Y + 2}H318`} strokeWidth="4"
          initial={false} animate={{ stroke: power ? HIGHLIGHT : INK }} transition={fade} />
      </g>
      <Name x={250} y={170} zh="集電弓" en="Pantograph" />

      {/* The zoom bubble: the bar slides along the wire, a soft glow where they touch. */}
      <path d={`M${BX + 52} ${BY + 48}L290 ${WIRE_Y - 2}`} stroke="#9AA7B8" strokeWidth="2" strokeDasharray="4 4" />
      <clipPath id="hsr-zoom">
        <circle cx={BX} cy={BY} r={BW - 4} />
      </clipPath>
      <motion.circle cx={BX} cy={BY} r={BW} fill="#FFFFFF" strokeWidth="4" initial={false}
        animate={{ stroke: power ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <g clipPath="url(#hsr-zoom)">
        <path d={`M${BX - BW} ${BY - 22}H${BX + BW}`} stroke={WIRE} strokeWidth="6" />
        {/* Marks on the wire slide left, so the bar seems to slide right along it. */}
        <motion.path d={`M${BX - BW} ${BY - 22}H${BX + BW}`} stroke="#9AA7B8" strokeWidth="2" strokeDasharray="6 18"
          initial={{ strokeDashoffset: 0 }}
          animate={power && !still ? { strokeDashoffset: [0, 24] } : { strokeDashoffset: 0 }}
          transition={power && !still ? loop(0.3) : { duration: 0 }} />
        <motion.ellipse cx={BX} cy={BY - 18} rx={26} ry={8} fill="#FFE9A8"
          initial={{ opacity: 0 }}
          animate={power && !still ? { opacity: [0.3, 0.9, 0.3] } : { opacity: power ? 0.7 : 0 }}
          transition={power && !still ? { duration: 1.2, repeat: Infinity } : fade} />
        <rect x={BX - 36} y={BY - 18} width={72} height={8} rx={3} fill="#3B4A5C" />
        <rect x={BX - 30} y={BY - 19} width={60} height={3} fill="#9AA7B8" />
        <path d={`M${BX - 10} ${BY - 10}L${BX + 18} ${BY + 22}L${BX - 6} ${BY + 60}`} fill="none" stroke={power ? HIGHLIGHT : INK}
          strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Power runs down the arm into the train. */}
        {power && [0, 1, 2].map((i) => (
          <motion.circle key={i} r={4} fill="#F6C543"
            initial={{ cx: BX - 10, cy: BY - 10, opacity: still ? 1 : 0 }}
            animate={still
              ? { cx: BX + 18, cy: BY + 22, opacity: 1 }
              : { cx: [BX - 10, BX + 18, BX - 6], cy: [BY - 10, BY + 22, BY + 60], opacity: [1, 1, 0] }}
            transition={still ? fade : loop(1.2, i * 0.4)} />
        ))}
      </g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
