import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A valley cut open from the side. On the left, a river runs down a green mountain into a lake held back
// by a dam. Below the dam, a pipe with a gate takes lake water to a small power plant, and from there the
// river runs on to a water plant and a little town on the right.
// `dam` makes the dam wall glow. `store` makes it rain, the river flow and the lake rise. `release` opens
// the gate: water runs through the pipe, the power plant lights up, and the river flows to the water
// plant and the town. With reduced motion everything stays still at its end position.

const LABELS: Record<string, string> = {
  dam: '水壩擋住河，變成大湖 A dam turns a river into a lake',
  store: '把雨水存起來慢慢用 Saving rain for later',
  release: '先發電，再送去做自來水 Power first, then tap water',
}
const HIGHLIGHT = '#E8A33A'
const WATER = '#4FA3D9'
const INK = '#33475B'
const GROUND = 330
// The lake's water level, as the top of the water: low, and full after the rain.
const LOW = 226
const FULL = 186
const RAIN = [58, 82, 106, 130]
const RIVER_IN = 'M92 92C100 130 128 150 150 196'
const PIPE = 'M300 312H392'
const RIVER_OUT = 'M444 340H640'
const INTAKE = 'M518 340V322'
const TO_TOWN = 'M556 316H574'
const TREES = [
  { x: 46, y: 104 },
  { x: 72, y: 128 },
  { x: 124, y: 132 },
  { x: 404, y: 196 },
  { x: 444, y: 210 },
]

function Name({ x, y, zh, en, fill = INK }: { x: number; y: number; zh: string; en: string; fill?: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

function Tree({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 2} y={y} width={4} height={8} fill="#7A5A3A" />
      <path d={`M${x} ${y - 18}L${x + 10} ${y + 2}H${x - 10}Z`} fill="#3D7A2E" />
    </g>
  )
}

function House({ x, color }: { x: number; color: string }) {
  return (
    <g>
      <rect x={x} y={GROUND - 22} width={26} height={22} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="2" />
      <path d={`M${x - 3} ${GROUND - 22}L${x + 13} ${GROUND - 36}L${x + 29} ${GROUND - 22}Z`} fill={color} />
      <rect x={x + 9} y={GROUND - 12} width={8} height={12} fill="#9AA7B8" />
    </g>
  )
}

export default function Reservoir({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const dam = focus === 'dam'
  const store = focus === 'store'
  const release = focus === 'release'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'linear' })
  // A dashed line that seems to flow along a path while `on`.
  const flow = (on: boolean) =>
    on && !still
      ? { animate: { strokeDashoffset: [0, -32], opacity: 1 }, transition: { strokeDashoffset: loop(0.8), opacity: fade } }
      : { animate: { strokeDashoffset: 0, opacity: on ? 1 : 0 }, transition: fade }
  // The lake rises slowly while it rains, then stays full.
  const level = store ? FULL : LOW
  const rise = store && !still ? { duration: 3, ease: 'easeOut' as const } : fade
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="山谷的剖面：下雨的雲、山上的河流進水壩後面的大湖，水壩下面的閘門和水管把水送到發電廠，河水再流到淨水場和小鎮 A valley cut open: a rain cloud, a river running down the mountain into a lake behind a dam, a gate and pipe under the dam taking water to a power plant, and the river flowing on to a water plant and a small town">
      <rect width="640" height="420" fill="#E0E7EF" />
      {/* The sun, for the dry months. */}
      <circle cx={596} cy={52} r={22} fill="#F6D06B" />

      {/* The far hill on the right, behind the power plant and the town. */}
      <path d="M340 160L420 186L500 170L640 214V330H340Z" fill="#A9C98F" />

      {/* The lake. The mountain and the dam are drawn over its edges. */}
      <motion.rect x={140} width={190} fill={WATER} initial={false}
        animate={{ y: level, height: GROUND - level }} transition={rise} />
      <motion.rect x={140} width={190} height={4} fill="#BFE6FF" initial={false}
        animate={{ y: level }} transition={rise} />

      {/* The ground and the mountain on the left. */}
      <rect y={GROUND} width="640" height="44" fill="#A98463" />
      <path d="M0 330V100L60 66L110 112L160 190L210 300L236 330Z" fill="#7FA36B" />
      {TREES.map((t) => (
        <Tree key={t.x} x={t.x} y={t.y} />
      ))}

      {/* The cloud and its rain. */}
      <motion.g initial={false} animate={{ fill: store ? '#7D8FA6' : '#FFFFFF' }} transition={fade}>
        <circle cx={76} cy={40} r={18} />
        <circle cx={100} cy={30} r={22} />
        <circle cx={124} cy={42} r={16} />
        <rect x={60} y={40} width={80} height={18} rx={9} />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: store ? 1 : 0 }} transition={fade}>
        {RAIN.map((x, i) => (
          <motion.line key={x} x1={x + 8} y1={66} x2={x + 4} y2={78} stroke={WATER} strokeWidth="3" strokeLinecap="round"
            initial={false}
            animate={store && !still ? { y: [0, 22], opacity: [1, 0] } : { y: 0, opacity: 1 }}
            transition={store && !still ? loop(0.9, i * 0.2) : fade} />
        ))}
      </motion.g>

      {/* The river running down into the lake. */}
      <path d={RIVER_IN} fill="none" stroke={WATER} strokeWidth="7" strokeLinecap="round" />
      <motion.path d={RIVER_IN} fill="none" stroke="#DDF1FF" strokeWidth="3" strokeDasharray="6 10" strokeLinecap="round"
        initial={false} {...flow(store)} />

      {/* The pipe from the bottom of the lake, through the dam, to the power plant. */}
      <path d={PIPE} fill="none" stroke="#7D8FA6" strokeWidth="10" />

      {/* The dam: a thick wall, wider at the bottom. */}
      <motion.path d="M318 150H340L376 330H312Z" strokeWidth="4" strokeLinejoin="round" initial={false}
        animate={{ fill: dam ? '#D3DAE3' : '#B8C2CE', stroke: dam ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <motion.path d="M318 150H340L376 330H312Z" fill="none" stroke={HIGHLIGHT} strokeWidth="8" strokeLinejoin="round"
        initial={false}
        animate={dam && !still ? { opacity: [0.2, 0.8, 0.2] } : { opacity: dam ? 0.6 : 0 }}
        transition={dam && !still ? { duration: 1.6, repeat: Infinity } : fade} />
      {/* Pipe drawn again over the dam, so it shows going through. */}
      <path d="M312 312H392" fill="none" stroke="#7D8FA6" strokeWidth="10" />
      <motion.path d={PIPE} fill="none" stroke="#BFE6FF" strokeWidth="3" strokeDasharray="6 10" initial={false} {...flow(release)} />
      {/* The gate at the mouth of the pipe: it slides up to let water in. */}
      <motion.rect x={298} width={10} height={22} rx={2} initial={false}
        animate={{ y: release ? 288 : 301, fill: release ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      <Name x={329} y={128} zh="水壩" en="Dam" />
      <Name x={235} y={290} zh="水庫" en="Reservoir" fill="#FFFFFF" />
      <Name x={303} y={352} zh="閘門" en="Gate" fill="#FFFFFF" />

      {/* The power plant with a lightning bolt. */}
      <rect x={392} y={290} width={52} height={40} rx={4} fill="#DCE2EA" stroke="#9AA7B8" strokeWidth="3" />
      <motion.path d="M422 296L410 313H419L414 326L428 308H419Z" initial={false}
        animate={{ fill: release ? '#F6D06B' : '#9AA7B8' }} transition={fade} />
      {release && !still && (
        <motion.circle cx={418} cy={311} r={18} fill="none" stroke="#F6D06B" strokeWidth="3"
          initial={{ opacity: 0.8, scale: 0.6 }} animate={{ opacity: 0, scale: 1.4 }} transition={loop(1.2)} />
      )}
      <Name x={418} y={258} zh="發電廠" en="Power plant" />

      {/* The river below the dam, running to the water plant and the town. */}
      <path d="M392 330V340H640" fill="none" stroke={WATER} strokeWidth="8" />
      <motion.path d={RIVER_OUT} fill="none" stroke="#DDF1FF" strokeWidth="3" strokeDasharray="6 10" initial={false} {...flow(release)} />

      {/* The water plant takes water from the river and sends it to the town. */}
      <path d={INTAKE} stroke="#7D8FA6" strokeWidth="6" />
      <motion.rect x={482} y={290} width={74} height={40} rx={4} strokeWidth="3" initial={false}
        animate={{ fill: release ? '#FBEBCF' : '#DCE2EA', stroke: release ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <rect x={492} y={302} width={24} height={14} rx={2} fill="#9FBFCF" />
      <rect x={522} y={302} width={24} height={14} rx={2} fill="#DDF1FF" />
      <Name x={519} y={258} zh="淨水場" en="Water plant" />
      <path d={TO_TOWN} stroke="#7D8FA6" strokeWidth="5" />
      <motion.path d={TO_TOWN} stroke="#BFE6FF" strokeWidth="2" strokeDasharray="4 6" initial={false} {...flow(release)} />
      <House x={576} color="#E0463A" />
      <House x={607} color="#2F6FD6" />
      <Name x={606} y={270} zh="小鎮" en="Town" />

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
