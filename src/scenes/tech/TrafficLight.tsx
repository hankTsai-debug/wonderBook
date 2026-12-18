import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A crossroads seen from above on the left, a walk signal on the right. A big road runs across and a
// small road runs up and down. One light faces the big road, one faces the small road, and wires
// join both to a controller box with a clock face. A sensor sits in the small road before its stop
// line. `timer` turns the clock hand and the two lights take turns. `sensor` drives a car onto the
// sensor, sends dots along the wire to the controller, and the small road's light turns green.
// `walk` lights the walk signal: the button calls with a cuckoo, the green walking person comes on
// with a countdown, flashes near the end, and then the red standing person comes back.
// With reduced motion everything stays still at one clear moment.

type Lamp = 'red' | 'yellow' | 'green'
const LAMPS: Lamp[] = ['red', 'yellow', 'green']
const ON: Record<Lamp, string> = { red: '#E0412F', yellow: '#F2B630', green: '#3BC15A' }
const OFF = '#4A515C'
const HIGHLIGHT = '#E8A33A'
const ROAD = '#6E7682'
const LABELS: Record<string, string> = {
  timer: '計時器到了就換燈 The timer changes the lights',
  sensor: '感應器發現車子，換綠燈 The sensor finds a car',
  walk: '小綠人亮了才過馬路 Cross on the green walker',
}
// `timer`: the big road and the small road take turns. Each step lasts one tick (one second).
const TURNS: [Lamp, Lamp][] = [
  ['green', 'red'], ['green', 'red'], ['green', 'red'], ['yellow', 'red'],
  ['red', 'green'], ['red', 'green'], ['red', 'green'], ['red', 'yellow'],
]
// `sensor`: the car comes (0), stops on the sensor (1), the sensor lights (2), dots run to the
// controller (2–3), the big road goes yellow (3), the small road goes green (4–5), the car drives on (6).
const SENSOR_LOOP = 8
// `walk`: the countdown runs from 10 to 1; the green walker flashes from 4. Then 2 ticks of red.
const WALK_LOOP = 12
const CAR = { x: 193, stop: 254, start: 330, gone: -70 }
// The sensor wire runs down from the sensor, along the bottom and up into the controller.
const WIRE = { x: [210, 210, 340, 340], y: [302, 352, 352, 344] }

function SignalHead({ x, y, lamp, glow }: { x: number; y: number; lamp: Lamp; glow?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={28} height={76} rx={7} fill="#2B2F36"
        stroke={glow ? HIGHLIGHT : 'none'} strokeWidth={4} />
      {LAMPS.map((l, i) => (
        <motion.circle key={l} cx={x + 14} cy={y + 14 + i * 24} r={9} initial={false}
          animate={{ fill: lamp === l ? ON[l] : OFF }} transition={{ duration: 0.2 }} />
      ))}
    </g>
  )
}

export default function TrafficLight({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const timer = focus === 'timer'
  const sensor = focus === 'sensor'
  const walk = focus === 'walk'
  const fade = { duration: still ? 0 : 0.5 }

  // One tick a second while a fact is shown. The count starts again when the fact changes.
  const [clock, setClock] = useState({ focus, tick: 0 })
  useEffect(() => {
    if (still) return
    const id = setInterval(() => setClock((c) => ({ focus, tick: c.focus === focus ? c.tick + 1 : 1 })), 1000)
    return () => clearInterval(id)
  }, [focus, still])
  const tick = clock.focus === focus ? clock.tick : 0

  // Sensor step and walk step; with reduced motion each shows its clearest moment.
  const s = still ? 5 : tick % SENSOR_LOOP
  const w = still ? 3 : tick % WALK_LOOP
  const [big, small]: [Lamp, Lamp] = timer
    ? TURNS[still ? 0 : tick % TURNS.length]
    : sensor
      ? s >= 4 ? ['red', 'green'] : s === 3 ? ['yellow', 'red'] : ['green', 'red']
      : ['red', 'green']

  // The car: below the sensor, then on it, then gone up the road. It jumps back without moving.
  const carY = !sensor ? CAR.stop : s === 0 ? CAR.start : s >= 6 ? CAR.gone : CAR.stop
  const carMove = still || (sensor && s === 0) ? { duration: 0 } : { duration: 1, ease: 'easeOut' as const }
  const sensorLit = sensor && s >= 2 && s <= 5

  // The walk signal: green with a countdown, flashing at the end, then red.
  const walking = walk && w < 10
  const count = walking ? 10 - w : null
  const flashing = walking && !still && count !== null && count <= 4

  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="從上面看的十字路口：大路和小路、兩組紅綠燈、有時鐘的控制器、小路上的感應器和車子，旁邊是有倒數和按鈕的行人號誌 A crossroads seen from above: a big road and a small road, two traffic lights, a controller with a clock, a sensor and a car on the small road, and a walk signal with a countdown and a button">
      <defs>
        <clipPath id="traffic-light-ground">
          <rect width="420" height="374" />
        </clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect x={0} width={420} height={374} fill="#BFD9A8" />
      <rect y={364} width="640" height="10" fill="#B8C2CE" />

      {/* The roads. The big road runs across; the small road runs up and down. */}
      <rect x={0} y={150} width={420} height={80} fill={ROAD} />
      <rect x={180} y={0} width={60} height={374} fill={ROAD} />
      <path d="M0 190H170M250 190H420" stroke="#F4F4F4" strokeWidth="3" strokeDasharray="14 12" />
      {/* A zebra crossing on the big road, and the small road's stop line. */}
      {[156, 170, 184, 198, 212].map((y) => (
        <rect key={y} x={262} y={y} width={30} height={8} fill="#F4F4F4" />
      ))}
      <rect x={180} y={238} width={60} height={5} fill="#F4F4F4" />
      <text x={80} y={180} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">大路 Big road</text>
      <text x={210} y={24} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">小路</text>
      <text x={210} y={40} textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">Small road</text>

      {/* The sensor in the small road. It glows when it finds the car. */}
      <motion.rect x={188} y={252} width={44} height={50} rx={4} fill="none" strokeWidth={4}
        strokeDasharray="6 4" initial={false}
        animate={{ stroke: sensorLit ? HIGHLIGHT : sensor ? '#F4D58A' : '#AEB5BF' }} transition={fade} />
      <text x={174} y={276} textAnchor="end" fontSize="13" fontWeight="800" fill="#33475B">感應器</text>
      <text x={174} y={292} textAnchor="end" fontSize="12" fontWeight="800" fill="#33475B">Sensor</text>

      {/* Wires: from the controller up to both lights, and from the sensor to the controller. */}
      <path d="M330 262V112H148M314 300H284" fill="none" stroke="#5B6573" strokeWidth="3" strokeDasharray="5 4" />
      <motion.path d={`M${WIRE.x[0]} ${WIRE.y[0]}V${WIRE.y[1]}H${WIRE.x[2]}V${WIRE.y[3]}`} fill="none"
        strokeWidth="3" strokeDasharray="5 4" initial={false}
        animate={{ stroke: sensor ? HIGHLIGHT : '#5B6573' }} transition={fade} />
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} r={6} fill={HIGHLIGHT} stroke="#FFFFFF" strokeWidth={2} initial={false}
          animate={sensor && !still && s >= 2 && s <= 3
            ? { cx: WIRE.x, cy: WIRE.y, opacity: [0, 1, 1, 0] }
            : { cx: WIRE.x[0], cy: WIRE.y[0] + 12 + 16 * i, opacity: sensor && still ? 1 : 0 }}
          transition={sensor && !still && s >= 2 && s <= 3
            ? { duration: 1.2, delay: i * 0.3, times: [0, 0.3, 0.8, 1] }
            : { duration: 0 }} />
      ))}

      {/* The car on the small road, seen from above. */}
      <g clipPath="url(#traffic-light-ground)">
        <motion.g initial={false} animate={{ y: carY }} transition={carMove}>
          <rect x={CAR.x} y={0} width={34} height={50} rx={8} fill="#2F6FD6" />
          <rect x={CAR.x + 5} y={8} width={24} height={12} rx={3} fill="#CFE8F7" />
          <rect x={CAR.x + 5} y={32} width={24} height={10} rx={3} fill="#CFE8F7" />
        </motion.g>
      </g>

      {/* The two lights: one for the big road, one for the small road. */}
      <SignalHead x={120} y={70} lamp={big} />
      <text x={134} y={62} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">大路的燈</text>
      <SignalHead x={256} y={262} lamp={small} />
      <text x={270} y={256} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">小路的燈</text>

      {/* The controller box with its clock face. The hand turns in `timer`. */}
      <rect x={300} y={262} width={74} height={82} rx={8} fill="#8C99AA"
        stroke={timer ? HIGHLIGHT : '#5B6573'} strokeWidth={timer ? 5 : 3} />
      <circle cx={337} cy={296} r={22} fill="#FFFFFF" stroke="#33475B" strokeWidth="3" />
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x={336} y={277} width={2} height={5} fill="#33475B" transform={`rotate(${a} 337 296)`} />
      ))}
      {/* The see-through circle centres the group on the clock, so it turns about the middle. */}
      <motion.g initial={false} animate={{ rotate: timer && !still ? tick * 45 : 0 }}
        transition={{ duration: still ? 0 : 0.4 }}>
        <circle cx={337} cy={296} r={18} fill="none" />
        <path d="M337 296V280" stroke="#D2342B" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      <circle cx={337} cy={296} r={3} fill="#33475B" />
      <text x={337} y={334} textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">計時器</text>
      <text x={337} y={362} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">控制器 Controller</text>

      {/* The walk signal on the right: the red standing person on top, the green walker below. */}
      <text x={520} y={28} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">行人號誌 Walk signal</text>
      <rect x={515} y={190} width={10} height={174} fill="#5B6573" />
      <rect x={482} y={40} width={76} height={152} rx={8} fill="#2B2F36"
        stroke={walk ? HIGHLIGHT : 'none'} strokeWidth={4} />
      {/* Standing person. */}
      <motion.g initial={false} animate={{ opacity: walking ? 0.25 : 1 }} transition={fade}>
        <circle cx={520} cy={56} r={7} fill={ON.red} />
        <rect x={512} y={65} width={16} height={26} rx={4} fill={ON.red} />
        <rect x={513} y={89} width={5} height={18} fill={ON.red} />
        <rect x={522} y={89} width={5} height={18} fill={ON.red} />
      </motion.g>
      {/* Walking person: the legs swing while it walks, and the whole figure flashes near the end. */}
      <motion.g initial={false}
        animate={flashing ? { opacity: [1, 0.2, 1] } : { opacity: walking ? 1 : 0.25 }}
        transition={flashing ? { duration: 0.6, repeat: Infinity } : fade}>
        <circle cx={522} cy={132} r={7} fill={ON.green} />
        <path d="M520 141l-3 20" stroke={ON.green} strokeWidth="9" strokeLinecap="round" />
        <path d={walking && !still && w % 2 ? 'M517 160l-10 18M517 160l9 18' : 'M517 160l-5 19M517 160l4 19'}
          stroke={ON.green} strokeWidth="6" strokeLinecap="round" />
        <path d="M519 146l-12 10M519 146l11 8" stroke={ON.green} strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      {/* Countdown beside the green walker. */}
      <rect x={564} y={118} width={52} height={62} rx={6} fill="#2B2F36" />
      <text x={590} y={161} textAnchor="middle" fontSize="32" fontWeight="900" fill={count !== null ? '#3BC15A' : '#4A515C'}>
        {count ?? '--'}
      </text>
      <text x={590} y={198} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">倒數 Seconds</text>

      {/* The push button on the pole, and the cuckoo call for people who cannot see. */}
      <rect x={502} y={226} width={36} height={52} rx={6} fill="#F2C230" stroke="#9A7A10" strokeWidth="2" />
      <motion.circle cx={520} cy={258} r={10} initial={false}
        animate={{ fill: walk && (still || w < 2) ? HIGHLIGHT : '#FFFFFF' }} transition={fade} />
      <path d="M512 236h4l5-4v12l-5-4h-4z" fill="#33475B" />
      <text x={546} y={248} fontSize="13" fontWeight="800" fill="#33475B">按鈕</text>
      <text x={546} y={264} fontSize="12" fontWeight="800" fill="#33475B">Button</text>
      {[14, 26, 38].map((r, i) => (
        <motion.path key={r} d={`M${498} ${250 - r}A${r} ${r} 0 0 0 ${498} ${250 + r}`} fill="none"
          stroke={HIGHLIGHT} strokeWidth="4" strokeLinecap="round" initial={false}
          animate={walk && !still && walking ? { opacity: [0, 1, 0] } : { opacity: walk && walking ? 0.9 : 0 }}
          transition={walk && !still && walking ? { duration: 1.2, repeat: Infinity, delay: i * 0.3 } : fade} />
      ))}
      <motion.g initial={false} animate={{ opacity: walk && walking ? 1 : 0 }} transition={fade}>
        <text x={448} y={310} textAnchor="middle" fontSize="14" fontWeight="900" fill="#9A5B00">布穀～</text>
        <text x={448} y={326} textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A5B00">Cuckoo</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
