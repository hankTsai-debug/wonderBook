import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../../physics/Label.tsx'
import type { SceneProps } from '../../types.ts'

// A beam bridge across a valley with a river: a long row of beams on five piers.
// `pier`: the piers rise one by one and a beam drops onto each pair, left to right; a marker shows
// "about 80 m" between two piers. The piers glow.
// `girder`: the beams glow, and a panel shows one beam cut open: its shape changes from a flat plank to
// an I-beam and then a hollow box girder, with steel bars glowing in the concrete.
// `viaduct`: the view pulls back to a long viaduct across fields, with four small stations on top
// (Changhua, Yunlin, Chiayi, Tainan); a high-speed train glides along and slows to a stop.
// On the deeper fact (大 only): an earthquake. The ground and the viaduct shake, the train slows and stops
// safely, and the span that crosses a fault (a crack in the rock) glows while the ground slips.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  pier: '一段樑大約跨 80 公尺 One beam spans about 80 m',
  girder: 'I 字形樑和箱型樑 I-beams and box girders',
  viaduct: '高鐵高架橋 約 157 公里 A 157 km rail viaduct',
}
const DEEPER_LABEL = '地震時列車安全停下 Trains stop safely in quakes'
const DEEPER_ARIA = '地震時的高鐵高架橋：地面在搖，列車慢慢安全停下；高架橋跨過一條斷層，地面錯動了，橋也不會垮 The high-speed rail viaduct in an earthquake: the ground shakes and the train slows to a safe stop; where the viaduct crosses a fault, it is built to survive the ground slipping'
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const STEEL = '#9AA7B8'
const STEEL_EDGE = '#6B7785'
const CONCRETE = '#B9B3A8'
const DECK = 170
const PIERS = [120, 220, 320, 420, 520]
const SPANS: [number, number][] = [[40, 120], [120, 220], [220, 320], [320, 420], [420, 520], [520, 600]]
const WATER = 326
const BUILD = 10

/** The height of the valley floor at x: flat at the top, sloping down to the river. */
function groundY(x: number) {
  if (x <= 70 || x >= 570) return DECK + 14
  if (x < 320) return DECK + 14 + (x - 70) * 190 / 170
  return DECK + 14 + (570 - x) * 190 / 170
}

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

/** The deeper fact: the viaduct in an earthquake. The train stops safely; the span over a fault glows. */
function Quake({ still }: { still: boolean }) {
  const fade = { duration: still ? 0 : 0.5 }
  const deck = 196
  const fault = 440
  // An 8-second story: the shaking starts, the train slows and stops, then the shaking dies down.
  const story = (times: number[]): Transition => ({ duration: 8, repeat: Infinity, times, ease: 'easeInOut' })
  const shake = still ? { x: 0 } : { x: [0, 0, -5, 5, -5, 5, -4, 4, -2, 0, 0] }
  const shakeT = still ? fade : story([0, 0.1, 0.16, 0.22, 0.28, 0.34, 0.4, 0.46, 0.52, 0.58, 1])
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
      <rect width="640" height="420" fill="#E0E7EF" />
      <motion.g initial={{ x: 0 }} animate={shake} transition={shakeT}>
        <path d="M-10 150Q80 110 170 140T360 130T540 136T650 128V230H-10Z" fill="#A9C7A0" />
        <rect x={-10} y={230} width="660" height={144} fill="#9ED07E" />
        {[250, 280, 315, 352].map((y) => <path key={y} d={`M-10 ${y}H650`} stroke="#86BC66" strokeWidth="3" />)}
        {/* The fault: a crack in the ground. The two sides slip past each other. */}
        <path d={`M${fault - 6} 232L${fault + 6} 262L${fault - 2} 292L${fault + 10} 330L${fault + 2} 374`} fill="none" stroke="#7A5A3A" strokeWidth="4" strokeLinejoin="round" />
        {[[fault - 26, 300, 1], [fault + 34, 300, -1]].map(([x, y, d]) => (
          <motion.path key={x} d={`M${x} ${y - 14 * d}V${y + 14 * d}M${x - 6} ${y + 6 * d}L${x} ${y + 14 * d}L${x + 6} ${y + 6 * d}`} fill="none" stroke="#7A5A3A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            initial={{ opacity: still ? 1 : 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }}
            transition={still ? fade : story([0, 0.14, 0.2, 0.52, 0.6])} />
        ))}
        <Name x={fault + 56} y={336} zh="斷層" en="Fault" anchor="start" fill="#5A3E22" />
        {Array.from({ length: 27 }, (_, i) => (
          <rect key={i} x={6 + i * 24} y={204} width={6} height={30} fill={CONCRETE} />
        ))}
        <rect x={0} y={deck} width={640} height={9} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
        {/* The span that crosses the fault. */}
        <rect x={fault - 54} y={deck} width={108} height={9} fill={STEEL} stroke={HIGHLIGHT} strokeWidth="4" />
        <Name x={fault} y={162} zh="跨過斷層的橋段" en="The span over the fault" />
        {/* The train slows and stops before the fault. */}
        <motion.g initial={{ x: still ? -80 : -440 }} animate={still ? { x: -80 } : { x: [-440, -440, -80, -80, 700] }}
          transition={still ? fade : { duration: 8, repeat: Infinity, times: [0, 0.08, 0.5, 0.86, 1], ease: ['easeOut', 'easeOut', 'linear', 'easeIn'] }}>
          <path d="M240 194V184Q240 180 246 180H346Q362 180 372 194Z" fill="#FFFFFF" stroke={STEEL_EDGE} strokeWidth="1.5" />
          <rect x={240} y={188} width={124} height={3} fill="#E8782A" />
          {[252, 270, 288, 306, 324].map((x) => <rect key={x} x={x} y={182} width={10} height={4} fill="#3C5A78" />)}
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: still ? 1 : 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }}
        transition={still ? fade : story([0, 0.48, 0.52, 0.84, 0.88])}>
        <Name x={226} y={150} zh="安全停下" en="Stopped safely" />
      </motion.g>
      {/* The quake sign: a shaking line, like on a seismograph. */}
      <rect x={24} y={24} width={190} height={62} rx={14} fill="#FFF8EE" stroke={INK} strokeWidth="3" />
      <text x={119} y={46} textAnchor="middle" fill={INK} fontSize="14" fontWeight="800">地震 Earthquake</text>
      <motion.path d="M40 66H66L72 56L78 76L84 52L90 80L96 58L102 72L108 62L114 68H198" fill="none" stroke="#D2694F" strokeWidth="2.5" strokeLinejoin="round"
        initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [0.2, 0.2, 1, 1, 0.2, 0.2] }}
        transition={still ? fade : story([0, 0.1, 0.14, 0.52, 0.6, 1])} />
    </motion.g>
  )
}

export default function BeamBridge({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const viaduct = focus === 'viaduct'
  const girder = focus === 'girder'
  const pier = !viaduct && !girder
  const building = pier && !still
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // In `pier` each part appears at time t of the build loop (0 to 1), and all fade out at the end.
  const build = (t: number, from: number) => building
    ? { animate: { y: [from, from, 0, 0, 0], opacity: [0, 0, 1, 1, 0] }, transition: { duration: BUILD, repeat: Infinity, times: [0, t, t + 0.05, 0.92, 1], ease: 'easeOut' } as Transition }
    : { animate: { y: 0, opacity: 1 }, transition: fade }
  const pierAt = (i: number) => 0.04 + i * 0.13
  const beamAt = (j: number) => 0.105 + j * 0.13
  // The three cross-section shapes take turns in `girder`; with reduced motion only the box shows.
  const shape = (n: number) => girder && !still
    ? { animate: { opacity: [0, 0, 1, 1, 0, 0] }, transition: { duration: 9, repeat: Infinity, times: [0, n / 3, n / 3 + 0.03, n / 3 + 0.3, n / 3 + 0.33, 1] } as Transition }
    : { animate: { opacity: n === 2 ? 1 : 0 }, transition: fade }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label={deeper ? DEEPER_ARIA : "樑橋：河谷上一排橋墩，撐著一段接一段的樑，兩個橋墩之間大約80公尺；樑切開來是I字形或空心的箱型樑；高鐵的彰化高雄高架橋，穿過田野，上面有四個車站 A beam bridge: a row of piers across a valley holds up one beam after another, about 80 m between two piers; a beam cut open is an I-shape or a hollow box girder; the high-speed rail viaduct from Changhua to Kaohsiung crosses the fields, with four stations on top"}>
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={584} cy={50} r={22} fill="#F6D06B" />

      {/* The valley, the river and the beam bridge. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: viaduct ? 0 : 1 }} transition={fade}>
        <rect x={190} y={WATER} width={260} height={374 - WATER} fill="#6FB6E6" />
        {/* The piers stand behind the ground, so they seem to rise out of it. */}
        {PIERS.map((x, i) => {
          const bottom = x === 320 ? 374 : groundY(x) + 6
          return (
            <motion.g key={x} initial={{ y: 0, opacity: 1 }} {...build(pierAt(i), bottom - DECK)}>
              <rect x={x - 9} y={DECK + 14} width={18} height={bottom - DECK - 14} fill={CONCRETE}
                stroke={pier ? HIGHLIGHT : '#8E887E'} strokeWidth={pier ? 4 : 1.5} />
              <rect x={x - 15} y={DECK + 14} width={30} height={7} fill="#A39C90" />
            </motion.g>
          )
        })}
        <path d={`M0 ${DECK + 14}H70L240 374H0Z`} fill="#8CCB6A" />
        <path d={`M640 ${DECK + 14}H570L400 374H640Z`} fill="#8CCB6A" />
        <path d={`M0 ${DECK + 22}H70L232 374H0Z`} fill="#B08A64" opacity="0.5" />
        <path d={`M640 ${DECK + 22}H570L408 374H640Z`} fill="#B08A64" opacity="0.5" />
        <rect x={190} y={WATER} width={260} height={374 - WATER} fill="#6FB6E6" opacity="0.55" />
        <clipPath id="bb-river"><path d={`M197 ${WATER}H443L400 374H240Z`} /></clipPath>
        <g clipPath="url(#bb-river)">
          <motion.path d={`M150 ${WATER + 16}q30 -6 60 0t60 0t60 0t60 0t60 0t60 0`} fill="none" stroke="#BFE6FF" strokeWidth="3"
            initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -60] }} transition={still ? fade : { duration: 4, repeat: Infinity, ease: 'linear' }} />
        </g>

        {/* The beams, one span each. */}
        {SPANS.map(([a, b], j) => (
          <motion.rect key={a} x={a + 1} y={DECK} width={b - a - 2} height={14} fill={STEEL}
            stroke={girder ? HIGHLIGHT : STEEL_EDGE} strokeWidth={girder ? 4 : 2}
            initial={{ y: 0, opacity: 1 }} {...build(beamAt(j), -40)} />
        ))}

        {/* pier: the span marker and the name. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: pier ? 1 : 0 }} transition={fade}>
          <motion.g initial={{ opacity: 1 }} {...build(beamAt(2), 0)}>
            <path d={`M224 ${DECK - 14}H316M224 ${DECK - 20}V${DECK - 8}M316 ${DECK - 20}V${DECK - 8}`} stroke={INK} strokeWidth="2.5" />
            <Name x={270} y={DECK - 44} zh="約 80 公尺" en="About 80 m" />
          </motion.g>
          <Name x={110} y={286} zh="橋墩" en="Piers" fill="#FFFFFF" />
        </motion.g>

        {/* girder: one beam cut open, in a panel below it. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: girder ? 1 : 0 }} transition={fade}>
          <path d={`M270 ${DECK - 8}V${DECK + 22}`} stroke={INK} strokeWidth="2.5" strokeDasharray="5 4" />
          <rect x={170} y={DECK + 26} width={300} height={172} rx={14} fill="#FFF8EE" stroke={INK} strokeWidth="2.5" />
          <Name x={320} y={DECK + 48} zh="樑的斷面" en="Inside a beam" />
          {/* A flat plank. */}
          <motion.g initial={{ opacity: 0 }} {...shape(0)}>
            <rect x={250} y={286} width={140} height={22} fill={CONCRETE} stroke="#8E887E" strokeWidth="2" />
            <Name x={320} y={332} zh="平板" en="Plank" />
          </motion.g>
          {/* An I-beam of steel. */}
          <motion.g initial={{ opacity: 0 }} {...shape(1)}>
            <path d="M250 246H390V260H328V302H390V316H250V302H312V260H250Z" fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
            <Name x={320} y={338} zh="I 字形鋼樑" en="Steel I-beam" />
          </motion.g>
          {/* A hollow box girder of concrete, with steel bars inside. */}
          <motion.g initial={{ opacity: 0 }} {...shape(2)}>
            <path d="M236 246H404V258H390V316H250V258H236Z" fill={CONCRETE} stroke="#8E887E" strokeWidth="2" />
            <rect x={270} y={264} width={100} height={38} fill="#FFF8EE" stroke="#8E887E" strokeWidth="2" />
            {[[244, 252], [396, 252], [258, 270], [258, 296], [382, 270], [382, 296], [280, 309], [320, 309], [360, 309], [300, 252], [340, 252]].map(([x, y]) => (
              <motion.circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill={HIGHLIGHT}
                initial={{ opacity: 1 }} animate={girder && !still ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
                transition={girder && !still ? loop(1.4) : fade} />
            ))}
            <Name x={320} y={338} zh="箱型樑（空心）" en="Hollow box girder" />
          </motion.g>
        </motion.g>
      </motion.g>

      {/* viaduct: a long viaduct across the fields, with four stations and a train. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: viaduct ? 1 : 0 }} transition={fade}>
        <path d="M0 150Q80 110 170 140T360 130T540 136T640 128V230H0Z" fill="#A9C7A0" />
        <rect y={230} width="640" height={144} fill="#9ED07E" />
        {[250, 280, 315, 352].map((y) => <path key={y} d={`M0 ${y}H640`} stroke="#86BC66" strokeWidth="3" />)}
        {Array.from({ length: 27 }, (_, i) => (
          <rect key={i} x={6 + i * 24} y={204} width={6} height={30} fill={CONCRETE} />
        ))}
        <rect x={0} y={196} width={640} height={9} fill={STEEL} stroke={viaduct ? HIGHLIGHT : STEEL_EDGE} strokeWidth={viaduct ? 4 : 2} />
        {/* The train slows and stops, then comes again. */}
        <motion.g initial={{ x: still ? 0 : -420 }} animate={viaduct && !still ? { x: [-420, 180] } : { x: 0 }}
          transition={viaduct && !still ? { duration: 6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeOut' } : fade}>
          <path d="M240 194V184Q240 180 246 180H346Q362 180 372 194Z" fill="#FFFFFF" stroke={STEEL_EDGE} strokeWidth="1.5" />
          <rect x={240} y={188} width={124} height={3} fill="#E8782A" />
          {[252, 270, 288, 306, 324].map((x) => <rect key={x} x={x} y={182} width={10} height={4} fill="#3C5A78" />)}
        </motion.g>
        {/* Station roofs over the track. */}
        {[['彰化', 'Changhua', 110], ['雲林', 'Yunlin', 250], ['嘉義', 'Chiayi', 390], ['臺南', 'Tainan', 530]].map(([zh, en, x]) => (
          <g key={en}>
            <rect x={Number(x) - 30} y={170} width={60} height={6} rx={2} fill="#5B7FA6" />
            <rect x={Number(x) - 28} y={176} width={4} height={20} fill="#5B7FA6" />
            <rect x={Number(x) + 24} y={176} width={4} height={20} fill="#5B7FA6" />
            <Name x={Number(x)} y={146} zh={String(zh)} en={String(en)} />
          </g>
        ))}
        <Name x={320} y={274} zh="高架橋" en="Viaduct" />
        <rect x={24} y={24} width={250} height={62} rx={14} fill="#FFF8EE" stroke={INK} strokeWidth="3" />
        <text x={149} y={50} textAnchor="middle" fill={INK} fontSize="14" fontWeight="800">彰化到高雄 Changhua–Kaohsiung</text>
        <text x={149} y={76} textAnchor="middle" fill="#2A1A00" fontSize="20" fontWeight="900">約 157 公里 km</text>
      </motion.g>

      {deeper && <Quake still={still} />}

      {label && <Label text={label} />}
    </svg>
  )
}
