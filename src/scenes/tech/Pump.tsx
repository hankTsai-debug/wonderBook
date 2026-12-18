import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// An apartment building cut open. Tap water comes in through a pipe under the ground and fills the
// ground tank on the first floor. A pump beside it pushes the water up a pipe to the water tank on the
// roof, and from there a pipe takes it down to a tap on every floor. A zoom bubble on the right shows
// the impeller spinning inside the pump.
// `spin` spins the impeller fast and flings drops out. `up` sends water up the pipe to the roof.
// `tank` lights the roof tank and lets water flow down to the taps. Every loop has a real `initial`
// value, so it starts from it and keeps looping. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  spin: '葉輪把水甩出去 The impeller flings water out',
  up: '馬達把水推上高樓 A pump pushes water up high',
  tank: '水從水塔流到每一層 Water flows down to every floor',
}
const HIGHLIGHT = '#E8A33A'
const WATER = '#4FA3D9'
const INK = '#33475B'
const PIPE_GREY = '#7D8FA6'
const GROUND = 330
// The top of each floor, from the 4th floor down to the 1st. The roof slab is at y = 90.
const FLOORS = [90, 150, 210, 270]
const MAIN = 'M0 352H206V300H218'
const RISER = 'M344 300V66H352'
const DOWN = 'M400 88V100H420V292'
// The bubble that shows the inside of the pump.
const BX = 540
const BY = 184
const BLADES = [0, 60, 120, 180, 240, 300]
// One curved blade, from the hub out to the rim, drawn pointing right; it is rotated for each blade.
const BLADE = 'M12 -3C26 -4 40 4 50 16'

function Name({ x, y, zh, en, fill = INK }: { x: number; y: number; zh: string; en: string; fill?: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function Pump({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const spin = focus === 'spin'
  const up = focus === 'up'
  const tank = focus === 'tank'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'linear' })
  // A dashed line that seems to flow along a path while `on`.
  const flow = (on: boolean) =>
    on && !still
      ? {
          initial: { strokeDashoffset: 0, opacity: 0 },
          animate: { strokeDashoffset: [0, -32], opacity: 1 },
          transition: { strokeDashoffset: loop(0.8), opacity: fade },
        }
      : { initial: false as const, animate: { strokeDashoffset: 0, opacity: on ? 1 : 0 }, transition: fade }
  // The impeller turns fast for `spin`, slower for `up`, and rests for `tank`.
  const turn = spin ? 0.9 : up ? 2.4 : 0
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="公寓大樓剖面：地下的自來水管接到1樓的蓄水池，旁邊的抽水馬達把水沿著水管推上屋頂的水塔，水再往下流到每一層的水龍頭，旁邊放大的泡泡裡有會轉的葉輪 An apartment building cut open: a water main under the ground fills a ground tank on the first floor, a pump beside it pushes the water up a pipe to the roof tank, and the water flows down to a tap on every floor, with a zoom bubble showing the spinning impeller">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={60} cy={56} r={22} fill="#F6D06B" />

      {/* The ground, cut open so the water main shows. */}
      <rect y={GROUND} width="640" height="44" fill="#A98463" />
      <rect y={GROUND - 4} width="640" height="6" fill="#8CCB6A" />
      <path d={MAIN} fill="none" stroke={PIPE_GREY} strokeWidth="8" />
      <motion.path d={MAIN} fill="none" stroke="#DDF1FF" strokeWidth="3" strokeDasharray="6 10" {...flow(up || tank)} />
      <Name x={96} y={308} zh="自來水管" en="Water main" />

      {/* The building, cut open: walls, floor slabs and floor numbers. */}
      <rect x={206} y={FLOORS[0]} width={228} height={GROUND - FLOORS[0]} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="3" />
      {FLOORS.map((y, i) => (
        <g key={y}>
          <rect x={206} y={y - 3} width={228} height={6} fill="#C9C2B5" />
          {i < 3 && (
            <text x={226} y={y + 24} fontSize="13" fontWeight="800" fill="#9AA7B8">{`${4 - i}F`}</text>
          )}
        </g>
      ))}

      {/* The ground tank on the first floor. */}
      <motion.rect x={218} y={286} width={82} height={42} rx={4} strokeWidth="3" initial={false}
        animate={{ fill: WATER, stroke: tank ? HIGHLIGHT : '#5E7A94' }} transition={fade} />
      <rect x={221} y={290} width={76} height={4} fill="#BFE6FF" />
      <Name x={259} y={305} zh="蓄水池" en="Ground tank" fill="#FFFFFF" />

      {/* The pump, and the short pipe from the tank to it. */}
      <path d="M300 318H314" stroke={PIPE_GREY} strokeWidth="6" />
      <motion.rect x={312} y={300} width={46} height={28} rx={6} strokeWidth="3" initial={false}
        animate={{ fill: spin ? '#FBEBCF' : '#DCE2EA', stroke: spin || up ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      <circle cx={334} cy={314} r={9} fill="#9AA7B8" stroke="#6B7785" strokeWidth="2" />
      <Name x={300} y={258} zh="抽水馬達" en="Pump" />

      {/* The pipe up to the roof tank. It glows while the water goes up. */}
      <motion.path d={RISER} fill="none" stroke={HIGHLIGHT} strokeWidth="14" initial={false}
        animate={{ opacity: up ? 0.7 : 0 }} transition={fade} />
      <path d={RISER} fill="none" stroke={PIPE_GREY} strokeWidth="7" />
      <motion.path d={RISER} fill="none" stroke="#DDF1FF" strokeWidth="3" strokeDasharray="6 10" {...flow(up)} />
      {/* Arrows that climb beside the pipe. */}
      {up && [0, 1, 2].map((i) => (
        <motion.path key={i} d={`M354 ${236 - i * 60}l8 -8l8 8`} fill="none" stroke={HIGHLIGHT} strokeWidth="3"
          strokeLinecap="round" strokeLinejoin="round"
          initial={{ y: 0, opacity: still ? 1 : 0 }}
          animate={still ? { y: 0, opacity: 1 } : { y: [6, -14], opacity: [0, 1, 0] }}
          transition={still ? fade : loop(1.2, i * 0.4)} />
      ))}

      {/* The roof tank. */}
      <motion.rect x={352} y={44} width={60} height={44} rx={6} strokeWidth="3" initial={false}
        animate={{ fill: tank ? '#BFE6FF' : '#DCE2EA', stroke: tank ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      <motion.rect x={352} y={44} width={60} height={44} rx={6} fill="none" stroke={HIGHLIGHT} strokeWidth="8"
        initial={{ opacity: 0 }}
        animate={tank && !still ? { opacity: [0.2, 0.8, 0.2] } : { opacity: tank ? 0.6 : 0 }}
        transition={tank && !still ? { duration: 1.6, repeat: Infinity } : fade} />
      <Name x={382} y={22} zh="水塔" en="Roof tank" />

      {/* The pipe down from the roof tank, with a tap on every floor. */}
      <path d={DOWN} fill="none" stroke={PIPE_GREY} strokeWidth="6" />
      <motion.path d={DOWN} fill="none" stroke="#DDF1FF" strokeWidth="2.5" strokeDasharray="5 8" {...flow(tank)} />
      {FLOORS.map((top, i) => {
        const y = top + 22
        return (
          <g key={top}>
            <path d={`M420 ${y}H402V${y + 6}`} fill="none" stroke={PIPE_GREY} strokeWidth="4" />
            <path d={`M390 ${y + 24}h24l-4 10h-16Z`} fill="#FFFFFF" stroke="#9AA7B8" strokeWidth="2" />
            {tank && (
              <motion.circle cx={402} cy={y + 12} r={3} fill={WATER}
                initial={{ y: 0, opacity: still ? 1 : 0 }}
                animate={still ? { y: 4, opacity: 1 } : { y: [0, 10], opacity: [1, 0] }}
                transition={still ? fade : loop(0.8, i * 0.2)} />
            )}
          </g>
        )
      })}
      <Name x={373} y={118} zh="水龍頭" en="Taps" />

      {/* The zoom bubble: the inside of the pump. */}
      <path d={`M352 300L${BX - 60} ${BY + 50}M356 326L${BX - 40} ${BY + 74}`} stroke="#9AA7B8" strokeWidth="2" strokeDasharray="4 4" />
      <motion.circle cx={BX} cy={BY} r={78} fill="#FFFFFF" strokeWidth="4" initial={false}
        animate={{ stroke: spin ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      {/* The case, with the outlet pipe at its top. */}
      <rect x={BX + 30} y={BY - 76} width={22} height={30} fill="#9AA7B8" />
      <circle cx={BX} cy={BY} r={60} fill="#DCE2EA" stroke="#6B7785" strokeWidth="3" />
      <circle cx={BX} cy={BY} r={54} fill="#BFE6FF" />
      {/* Drops flung out from the middle while the impeller spins fast. */}
      {spin && BLADES.map((a, i) => {
        const r = (a + 30) * (Math.PI / 180)
        return (
          <motion.circle key={a} r={4} fill={WATER}
            initial={{ cx: BX + Math.cos(r) * 16, cy: BY + Math.sin(r) * 16, opacity: still ? 1 : 0 }}
            animate={still
              ? { cx: BX + Math.cos(r) * 44, cy: BY + Math.sin(r) * 44, opacity: 1 }
              : { cx: [BX + Math.cos(r) * 16, BX + Math.cos(r) * 52], cy: [BY + Math.sin(r) * 16, BY + Math.sin(r) * 52], opacity: [1, 0] }}
            transition={still ? fade : loop(0.7, i * 0.1)} />
        )
      })}
      <g transform={`translate(${BX} ${BY})`}>
        <motion.g key={focus} initial={{ rotate: 0 }}
          animate={turn && !still ? { rotate: 360 } : { rotate: 0 }}
          transition={turn && !still ? loop(turn) : { duration: 0 }}>
          {BLADES.map((a) => (
            <path key={a} d={BLADE} transform={`rotate(${a})`} fill="none" stroke={spin ? '#C77A12' : INK} strokeWidth="6" strokeLinecap="round" />
          ))}
          <circle r={14} fill={spin ? HIGHLIGHT : '#6B7785'} />
          <circle r={5} fill="#FFFFFF" />
        </motion.g>
      </g>
      <Name x={BX} y={286} zh="葉輪" en="Impeller" />

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
