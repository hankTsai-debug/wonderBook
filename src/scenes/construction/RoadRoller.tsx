import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A road roller drives left to right on a new road. It has a big steel drum at the front and one at
// the back, a yellow body, and a driver in a hard hat and vest under the canopy. Ahead of the front
// drum lie loose grey stones; behind it the road is smooth and dark.
// `drum` lights both drums and shows the weight, "1–18 公噸 t". The stones slide under the drum.
// `shake` cuts the front drum open: an off-centre weight spins inside, wavy lines show the shaking,
// and a zoom circle shows loose stones jiggling into a tighter fit.
// `air` opens a zoom circle on the new asphalt with white air bubbles. A drum rolls over and the
// bubbles squeeze out. A card says what the air costs: above 7% air, each 1% more takes about a year
// off the road's life (no other numbers: the text and its source give only this one).
// On the deeper fact (大 only, focus `drum`) a bubble zooms in on the front drum: a water spray bar
// sprays the drum, and a scraper bar scrapes off bits of asphalt that stick. Only the bar, the scraper
// and the zoom ring glow.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  drum: '重重的滾筒把路壓平 A heavy drum presses it flat',
  shake: '滾筒一邊滾一邊抖 The drum shakes as it rolls',
  air: '壓掉空氣，路更耐用 Less air, longer-lasting road',
}
const DEEPER_LABEL = '噴水又刮掉，柏油不黏 Spray and scrape: no sticking'
// The deeper bubble: a close-up of the front drum's top, centred at ZC with radius ZR.
const ZC = { x: 440, y: 230 }
const ZR = 140
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const SAFETY = '#F2B705'
const ASPHALT = '#3B3F45'
const STONE = '#9AA0A8'
const GROUND = 336
const FRONT = { x: 452, y: 292 }
const BACK = { x: 196, y: 292 }
const R = 44
// Loose stones in the zoom circle: where they start, and where they settle.
const LOOSE = [[92, 84], [142, 70], [176, 104], [86, 140], [128, 124], [170, 150], [116, 170]]
const PACKED = [[104, 108], [132, 100], [158, 112], [100, 136], [128, 130], [156, 140], [128, 158]]
const BUBBLES = [[70, 96], [104, 132], [138, 90], [160, 140], [186, 110], [92, 160]]

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

/** One drum, with spokes that turn as it rolls. `open` cuts it open to show the spinning weight. */
function Drum({ c, open, lit, go }: { c: { x: number; y: number }; open: boolean; lit: boolean; go: boolean }) {
  return (
    <g>
      <circle cx={c.x} cy={c.y} r={R} fill="#8A96A3" stroke={lit ? HIGHLIGHT : '#4A5562'} strokeWidth={lit ? 6 : 3} />
      <circle cx={c.x} cy={c.y} r={R - 10} fill={open ? '#F4F6F8' : '#A7B1BC'} />
      <motion.g initial={{ rotate: 0 }} animate={go ? { rotate: [0, 360] } : { rotate: 0 }}
        transition={go ? { duration: open ? 0.6 : 3, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        style={{ transformBox: 'view-box', originX: `${c.x}px`, originY: `${c.y}px` }}>
        {open
          ? <circle cx={c.x + 16} cy={c.y} r={11} fill={HIGHLIGHT} stroke={INK} strokeWidth="2" />
          : <path d={`M${c.x - 26} ${c.y}H${c.x + 26}M${c.x} ${c.y - 26}V${c.y + 26}`} stroke="#4A5562" strokeWidth="4" />}
      </motion.g>
      <circle cx={c.x} cy={c.y} r={6} fill="#4A5562" />
    </g>
  )
}

export default function RoadRoller({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const drum = focus === 'drum' && !deeper
  const clean = focus === 'drum' && deeper
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const shake = focus === 'shake'
  const air = focus === 'air'
  const fade = { duration: still ? 0 : 0.5 }
  const go = !still
  const spin = (d: number): Transition => ({ duration: d, repeat: Infinity, ease: 'linear' })
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' })
  const lit = drum || shake
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="壓路機：黃色的壓路機前後各有一個大鋼滾筒，司機戴著安全帽坐在車頂棚下面；前面是鬆鬆的碎石，後面是壓平的黑色柏油路 A road roller: a yellow roller with a big steel drum at the front and the back, and a driver in a hard hat under the canopy; loose stones lie ahead, and smooth dark asphalt lies behind">
      <defs>
        <clipPath id="rr-ahead"><rect x={FRONT.x} y={300} width={640 - FRONT.x} height={40} /></clipPath>
        <clipPath id="rr-zoom"><circle cx={128} cy={120} r={84} /></clipPath>
        <clipPath id="rr-close"><rect x={404} y={14} width={224} height={176} rx={18} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      {!air && <circle cx={600} cy={40} r={20} fill="#F6D06B" />}
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#6E737A" />
      {/* Behind the front drum: smooth, dark road. Ahead: loose stones on the base. */}
      <rect y={GROUND - 12} width={FRONT.x} height={12} fill={ASPHALT} />
      <rect x={FRONT.x} y={GROUND - 6} width={640 - FRONT.x} height={6} fill="#8A8F96" />
      <g clipPath="url(#rr-ahead)">
        <motion.g initial={{ x: 0 }} animate={go ? { x: [0, -60] } : { x: 0 }} transition={go ? spin(1.8) : fade}>
          {Array.from({ length: 4 }, (_, i) => (
            <g key={i} fill={STONE}>
              {[[0, 324, 6], [14, 318, 5], [26, 326, 7], [40, 320, 5], [52, 325, 6]].map(([dx, y, r]) => (
                <circle key={dx} cx={FRONT.x + i * 60 + dx} cy={y} r={r} />
              ))}
            </g>
          ))}
        </motion.g>
      </g>

      {/* The roller. */}
      <motion.g initial={{ y: 0 }} animate={shake && go ? { y: [0, -2] } : { y: 0 }} transition={shake && go ? loop(0.08) : fade}>
        <Drum c={BACK} open={false} lit={lit} go={go} />
        <Drum c={FRONT} open={shake} lit={lit} go={go} />
        {/* Drum covers, the body and the canopy. */}
        <path d={`M${BACK.x - 52} ${BACK.y}A52 52 0 0 1 ${BACK.x + 52} ${BACK.y}`} fill="none" stroke={DARK_YELLOW} strokeWidth="8" />
        <path d={`M${FRONT.x - 52} ${FRONT.y}A52 52 0 0 1 ${FRONT.x + 52} ${FRONT.y}`} fill="none" stroke={DARK_YELLOW} strokeWidth="8" />
        <rect x={238} y={214} width={176} height={54} rx={8} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
        <path d="M272 214V138M380 214V138" stroke="#4A5562" strokeWidth="5" />
        <rect x={262} y={128} width={128} height={12} rx={4} fill={DARK_YELLOW} />
        {/* The driver: hard hat and vest. */}
        <rect x={314} y={186} width={22} height={28} rx={5} fill={SAFETY} />
        <rect x={314} y={198} width={22} height={4} fill="#FFFFFF" />
        <circle cx={325} cy={176} r={8} fill="#F4C9A0" />
        <path d="M315 174Q325 160 335 174Z" fill={SAFETY} />
        <rect x={313} y={172} width={24} height={3} rx={1.5} fill={SAFETY} />
        {drum && <text x={326} y={248} textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>1–18 公噸 t</text>}
      </motion.g>

      {/* `shake`: wavy lines round the front drum. */}
      {shake && [0, 1].map((i) => (
        <motion.path key={i} d={i === 0 ? `M${FRONT.x + 56} 262Q${FRONT.x + 64} 276 ${FRONT.x + 56} 290Q${FRONT.x + 48} 304 ${FRONT.x + 56} 318` : `M${FRONT.x + 70} 258Q${FRONT.x + 80} 276 ${FRONT.x + 70} 294Q${FRONT.x + 60} 312 ${FRONT.x + 70} 326`}
          fill="none" stroke={HIGHLIGHT} strokeWidth="4" strokeLinecap="round" initial={{ opacity: 0.3 }}
          animate={go ? { opacity: [0.3, 1] } : { opacity: 1 }} transition={go ? loop(0.4, i * 0.2) : fade} />
      ))}
      {shake && <Name x={FRONT.x + 44} y={194} zh="偏心重塊" en="Off-centre weight" />}
      {drum && <Name x={FRONT.x + 70} y={208} zh="鋼滾筒" en="Steel drum" />}

      {/* The zoom circle, for `shake` and `air`. */}
      {(shake || air) && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <circle cx={128} cy={120} r={84} fill={shake ? '#C9C2B5' : ASPHALT} />
          <g clipPath="url(#rr-zoom)">
            {shake && LOOSE.map(([x, y], i) => {
              const [px, py] = PACKED[i]
              return (
                <motion.circle key={i} r={15} fill={STONE} stroke="#6E7680" strokeWidth="2" initial={{ cx: x, cy: y }}
                  animate={go ? { cx: [x, x + 3, px - 2, px], cy: [y, y - 3, py + 2, py] } : { cx: px, cy: py }}
                  transition={go ? { duration: 3, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' } : fade} />
              )
            })}
            {air && (
              <g>
                {[[60, 120], [120, 76], [176, 132], [110, 168], [150, 96]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={14} fill="#5E646C" />)}
                {BUBBLES.map(([x, y]) => {
                  const f = (x - 44) / 200
                  return (
                    <motion.circle key={`${x}-${y}`} cx={x} cy={y} r={8} fill="#FFFFFF" initial={{ scale: still ? 0.3 : 1 }}
                      animate={go ? { scale: [1, 1, 0.3, 0.3] } : { scale: 0.3 }}
                      transition={go ? { duration: 4, repeat: Infinity, ease: 'easeInOut', times: [0, f, f + 0.12, 1] } : fade}
                      style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }} />
                  )
                })}
                {/* The drum rolls across the top of the zoom. */}
                <motion.circle cy={-70} r={120} fill="#8A96A3" stroke={HIGHLIGHT} strokeWidth="5" initial={{ cx: still ? 128 : -100 }}
                  animate={go ? { cx: [-100, 340] } : { cx: 128 }} transition={go ? { duration: 4, repeat: Infinity, ease: 'linear' } : fade} />
              </g>
            )}
          </g>
          <circle cx={128} cy={120} r={84} fill="none" stroke={HIGHLIGHT} strokeWidth="5" />
          <Name x={128} y={218} zh={shake ? '石子擠緊' : '空氣跑出來'} en={shake ? 'Stones pack tight' : 'Air squeezes out'} />
        </motion.g>
      )}

      {/* `air`: what extra air costs, as the text and its source say it: above 7%, each 1% more takes about a year off. */}
      {air && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x={448} y={24} width={176} height={112} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth="3" />
          <g textAnchor="middle" fontWeight="800" fill={INK}>
            <text x={536} y={44} fontSize="12">超過 7% 以後 Above 7% air</text>
            <text x={536} y={68} fontSize="16" fontWeight="900">空氣每多 1%</text>
            <text x={536} y={90} fontSize="16" fontWeight="900">馬路少用約 1 年</text>
            <text x={536} y={110} fontSize="12">Each 1% more air:</text>
            <text x={536} y={126} fontSize="12">about 1 year less</text>
          </g>
        </motion.g>
      )}

      {/* The deeper fact: a close-up of the front drum, its water spray bar and its scraper. */}
      {clean && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <circle cx={FRONT.x + 40} cy={FRONT.y - 22} r={24} fill="none" stroke={HIGHLIGHT} strokeWidth="4" />
          <path d={`M${FRONT.x + 26} ${FRONT.y - 42}L430 190M${FRONT.x + 62} ${FRONT.y - 34}L600 190`} stroke={HIGHLIGHT} strokeWidth="2" />
          <rect x={404} y={14} width={224} height={176} rx={18} fill="#E0E7EF" />
          <g clipPath="url(#rr-close)">
            <circle cx={ZC.x} cy={ZC.y} r={ZR} fill="#8A96A3" stroke="#4A5562" strokeWidth="4" />
            {/* Marks on the drum turn as it rolls. */}
            <motion.g initial={{ rotate: 0 }} animate={go ? { rotate: [0, 20] } : { rotate: 0 }}
              transition={go ? { duration: 0.9, repeat: Infinity, ease: 'linear' } : fade}
              style={{ transformBox: 'view-box', originX: `${ZC.x}px`, originY: `${ZC.y}px` }}>
              {Array.from({ length: 18 }, (_, i) => {
                const a = (i * 20 * Math.PI) / 180
                return <path key={i} d={`M${ZC.x + (ZR - 4) * Math.cos(a)} ${ZC.y + (ZR - 4) * Math.sin(a)}L${ZC.x + (ZR - 16) * Math.cos(a)} ${ZC.y + (ZR - 16) * Math.sin(a)}`} stroke="#6B7785" strokeWidth="3" />
              })}
            </motion.g>
            {/* The water spray bar above the drum, and its drops. */}
            <rect x={462} y={44} width={64} height={12} rx={6} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
            {[472, 494, 516].map((x, i) => (
              <motion.path key={x} d="M0 -6Q5 1 0 4Q-5 1 0 -6Z" fill="#5AA9E6"
                initial={{ x, y: still ? 80 : 62, opacity: 1 }}
                animate={go ? { x, y: [62, 96], opacity: [1, 0.3] } : { x, y: 80, opacity: 1 }}
                transition={go ? { duration: 0.8, delay: i * 0.25, repeat: Infinity, ease: 'easeIn' } : fade} />
            ))}
            {/* The scraper bar pressing on the drum, and asphalt bits dropping off it. */}
            <path d="M614 126L562 154" stroke={HIGHLIGHT} strokeWidth="10" strokeLinecap="round" />
            {[0, 0.6].map((d) => (
              <motion.circle key={d} r={4} fill={ASPHALT} initial={{ cx: still ? 576 : 566, cy: still ? 172 : 160 }}
                animate={go ? { cx: [566, 582], cy: [160, 192] } : { cx: 576, cy: 172 }}
                transition={go ? { duration: 1.2, delay: d, repeat: Infinity, ease: 'easeIn' } : fade} />
            ))}
          </g>
          <rect x={404} y={14} width={224} height={176} rx={18} fill="none" stroke={HIGHLIGHT} strokeWidth="4" />
          <Name x={536} y={36} zh="噴水管" en="Water bar" anchor="start" />
          <Name x={618} y={98} zh="刮板" en="Scraper" anchor="end" />
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
