import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The road cut open like a cake. On top: a house on the sidewalk, the road with manhole covers. Below
// the road, on the left, pipes and cables lie in layers: power, phone, water, gas and a big sewer. A
// small pipe joins the house to the water pipe. A manhole shaft with a ladder goes down to the sewer.
// On the right, a common utility tunnel is seen end-on: racks of cables and a water pipe, a lamp and a
// worker with a helmet and a torch.
// `pipes` makes water, gas and power flow along the pipes and names them. `tunnel` lights the tunnel
// and the worker walks, checking the racks with the torch. `manhole` lights the sewer cover, a worker
// climbs the ladder, and a bubble shows Taipei's new cover with bumps, a fish, a tree and a bird.
// With reduced motion everything stays still at its end position.

const LABELS: Record<string, string> = {
  pipes: '馬路下的管線 Pipes under the road',
  tunnel: '工人走進共同管道 Workers walk in the tunnel',
  manhole: '人孔蓋是地下的門 A door to below',
}
const HIGHLIGHT = '#E8A33A'
const ROAD_TOP = 150
const ROAD_BOTTOM = 168
// The buried pipes, top to bottom. Each one starts at the left edge and is cut at `end`.
const PIPES = [
  { y: 188, w: 6, color: '#D2342B', flow: '#FFB3A8', zh: '電力', en: 'Power', end: 310 },
  { y: 212, w: 6, color: '#F08A24', flow: '#FFD9AE', zh: '電信', en: 'Phone', end: 310 },
  { y: 244, w: 18, color: '#2F7FD0', flow: '#BFE3FF', zh: '自來水', en: 'Water', end: 310 },
  { y: 280, w: 12, color: '#D9AE00', flow: '#FFF1A8', zh: '瓦斯', en: 'Gas', end: 310 },
  { y: 326, w: 32, color: '#7A6E62', flow: '#B9AE9F', zh: '下水道', en: 'Sewer', end: 380 },
]
// The manhole shaft above the sewer, and its cover on the road.
const SHAFT = { x: 318, w: 28 }
const SHAFT_MID = SHAFT.x + SHAFT.w / 2
// The tunnel, seen end-on.
const TUNNEL = { x: 400, y: 202, w: 220, h: 150 }
const TUNNEL_FLOOR = TUNNEL.y + TUNNEL.h - 12
// The zoomed-in new cover in the sky.
const BUBBLE = { x: 548, y: 74, r: 56 }
const BUMPS = Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2)

// A small worker with a yellow helmet, standing with the feet at (0, 0).
function Worker({ torch = false }: { torch?: boolean }) {
  return (
    <g>
      <rect x={-7} y={-18} width={5} height={18} rx={2} fill="#33475B" />
      <rect x={2} y={-18} width={5} height={18} rx={2} fill="#33475B" />
      <rect x={-9} y={-38} width={18} height={22} rx={5} fill="#F08A24" />
      <rect x={-9} y={-30} width={18} height={3} fill="#FFF3B0" />
      <circle cx={0} cy={-45} r={7} fill="#F2C9A0" />
      <path d="M-9 -46a9 8 0 0 1 18 0z" fill="#FFD23F" />
      <rect x={-10} y={-47} width={20} height={3} rx={1.5} fill="#E5B800" />
      {torch && <rect x={-20} y={-32} width={12} height={6} rx={2} fill="#5B6573" />}
    </g>
  )
}

export default function UtilityPipes({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const pipes = focus === 'pipes'
  const tunnel = focus === 'tunnel'
  const manhole = focus === 'manhole'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number): Transition => ({ duration, repeat: Infinity, ease: 'linear' })
  const back = (duration: number): Transition => ({ duration, repeat: Infinity, ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="馬路像蛋糕一樣切開：下面一層層的電力、電信、自來水、瓦斯管和大下水道，有梯子的人孔通到下水道，右邊是放著管線架、有燈和戴安全帽工人的共同管道，天上放大了畫著魚、樹、鳥的新人孔蓋 A road cut open like a cake: layers of power and phone cables, water and gas pipes and a big sewer, a manhole with a ladder down to the sewer, a utility tunnel with racks of pipes, a lamp and a worker in a helmet, and a new manhole cover with a fish, a tree and a bird shown up close">
      <rect width="640" height="420" fill="#E0E7EF" />

      {/* A house on the sidewalk. Its small water pipe goes down to the big water pipe. */}
      <path d="M22 96l42-34 42 34z" fill="#C8553D" />
      <rect x={30} y={96} width={68} height={54} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="2" />
      <rect x={42} y={106} width={18} height={16} rx={2} fill="#BFE6FF" />
      <rect x={70} y={116} width={16} height={34} rx={2} fill="#A86F37" />

      {/* The earth below the road, cut open. */}
      <rect y={ROAD_BOTTOM} width="640" height={374 - ROAD_BOTTOM} fill="#A98463" />
      <rect x={0} y={ROAD_TOP} width={120} height={ROAD_BOTTOM - ROAD_TOP} fill="#C9C2B5" />
      <rect x={120} y={ROAD_TOP} width={520} height={ROAD_BOTTOM - ROAD_TOP} fill="#4A4F57" />
      {[150, 220, 400, 470, 560].map((x) => (
        <rect key={x} x={x} y={157} width={32} height={3} fill="#FFFFFF" />
      ))}
      <motion.path d="M52 150V244" stroke="#2F7FD0" strokeWidth="6" fill="none" initial={false}
        animate={{ opacity: pipes ? 1 : 0.7 }} transition={fade} />

      {/* The buried pipes. A glow under each one lights up for `pipes`; a dashed line flows along it. */}
      {PIPES.map((p) => (
        <g key={p.y}>
          <motion.path d={`M0 ${p.y}H${p.end}`} stroke={HIGHLIGHT} strokeWidth={p.w + 8} fill="none" initial={false}
            animate={{ opacity: pipes ? 0.9 : 0 }} transition={fade} />
          <path d={`M0 ${p.y}H${p.end}`} stroke={p.color} strokeWidth={p.w} fill="none" />
          <ellipse cx={p.end} cy={p.y} rx={Math.max(2, p.w / 4)} ry={p.w / 2} fill={p.flow} stroke={p.color} strokeWidth="2" />
          <motion.path d={`M0 ${p.y}H${p.end - 4}`} stroke={p.flow} strokeWidth={Math.max(2, p.w / 3)} fill="none"
            strokeDasharray="10 14" initial={false}
            animate={pipes && !still ? { strokeDashoffset: [0, -48], opacity: 1 } : { strokeDashoffset: 0, opacity: pipes ? 1 : 0 }}
            transition={pipes && !still ? { strokeDashoffset: loop(1.2), opacity: fade } : fade} />
        </g>
      ))}
      {/* Pipe names: above the thin pipes, inside the sewer. */}
      <motion.g initial={false} animate={{ opacity: pipes ? 1 : 0 }} transition={fade}
        fontSize="12" fontWeight="800" textAnchor="middle">
        {PIPES.map((p) => (
          <text key={p.y} x={210} y={p.w > 20 ? p.y + 5 : p.y - p.w / 2 - 4} fill={p.w > 20 ? '#FFFFFF' : '#2B1B0E'}>
            {p.zh} {p.en}
          </text>
        ))}
        <text x={108} y={140} textAnchor="start" fill="#33475B">接到家裡 To homes</text>
      </motion.g>

      {/* The manhole shaft down to the sewer, with a ladder. */}
      <rect x={SHAFT.x} y={ROAD_TOP} width={SHAFT.w} height={312 - ROAD_TOP} fill="#6E5640" />
      <motion.g initial={false} animate={{ stroke: manhole ? HIGHLIGHT : '#C9D3DE' }} transition={fade} strokeWidth="3">
        <path d={`M${SHAFT.x + 6} ${ROAD_BOTTOM}V308M${SHAFT.x + SHAFT.w - 6} ${ROAD_BOTTOM}V308`} />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${SHAFT.x + 6} ${178 + i * 14}H${SHAFT.x + SHAFT.w - 6}`} />
        ))}
      </motion.g>
      {/* A worker climbs down the ladder and back up for `manhole`. */}
      <motion.g initial={false}
        animate={manhole && !still ? { opacity: 1, y: [0, 70, 70, 0, 0] } : { opacity: manhole ? 1 : 0, y: manhole ? 70 : 0 }}
        transition={manhole && !still ? { opacity: fade, y: { duration: 6, times: [0, 0.4, 0.55, 0.95, 1], repeat: Infinity, ease: 'easeInOut' } } : fade}>
        <g transform={`translate(${SHAFT_MID} 232) scale(0.8)`}><Worker /></g>
      </motion.g>

      {/* Manhole covers on the road. The one over the shaft is the sewer cover. */}
      {[200, 470].map((x) => (
        <rect key={x} x={x - 16} y={ROAD_TOP - 2} width={32} height={6} rx={2} fill="#2F3338" />
      ))}
      <motion.rect x={SHAFT_MID - 18} y={ROAD_TOP - 3} width={36} height={7} rx={2} initial={false}
        animate={manhole && !still ? { fill: [HIGHLIGHT, '#FFD98A', HIGHLIGHT] } : { fill: manhole ? HIGHLIGHT : '#2F3338' }}
        transition={manhole && !still ? back(1.6) : fade} />
      <motion.text x={SHAFT_MID} y={ROAD_TOP - 10} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B"
        initial={false} animate={{ opacity: manhole ? 1 : 0 }} transition={fade}>污水 Sewer</motion.text>

      {/* The common utility tunnel, end-on. */}
      <text x={TUNNEL.x + TUNNEL.w / 2} y={192} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">共同管道 Utility tunnel</text>
      <motion.rect x={TUNNEL.x} y={TUNNEL.y} width={TUNNEL.w} height={TUNNEL.h} rx={10} fill="#8F969F" strokeWidth="8"
        initial={false} animate={{ stroke: tunnel ? HIGHLIGHT : '#C2C7CD', fill: tunnel ? '#D9DEE4' : '#8F969F' }} transition={fade} />
      <rect x={TUNNEL.x + 4} y={TUNNEL_FLOOR} width={TUNNEL.w - 8} height={8} fill="#6B7785" />
      {/* Left rack of cables. */}
      <rect x={TUNNEL.x + 14} y={TUNNEL.y + 14} width={4} height={TUNNEL_FLOOR - TUNNEL.y - 14} fill="#5B6573" />
      {[244, 276, 308].map((y, row) => (
        <g key={y}>
          <rect x={TUNNEL.x + 14} y={y} width={46} height={4} fill="#5B6573" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={TUNNEL.x + 28 + i * 13} cy={y - 6} r={6}
              fill={row === 0 ? '#D2342B' : row === 1 ? '#F08A24' : '#33475B'} />
          ))}
        </g>
      ))}
      {/* Right side: a big water pipe on a stand, and a tray of phone cables. */}
      <rect x={TUNNEL.x + TUNNEL.w - 18} y={TUNNEL.y + 14} width={4} height={TUNNEL_FLOOR - TUNNEL.y - 14} fill="#5B6573" />
      <rect x={TUNNEL.x + TUNNEL.w - 62} y={248} width={48} height={4} fill="#5B6573" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={TUNNEL.x + TUNNEL.w - 50 + i * 13} cy={242} r={6} fill="#F08A24" />
      ))}
      <rect x={TUNNEL.x + TUNNEL.w - 50} y={318} width={24} height={TUNNEL_FLOOR - 318} fill="#5B6573" />
      <circle cx={TUNNEL.x + TUNNEL.w - 38} cy={300} r={22} fill="#2F7FD0" stroke="#1F5C99" strokeWidth="3" />
      <circle cx={TUNNEL.x + TUNNEL.w - 38} cy={300} r={12} fill="#BFE3FF" />
      {/* The lamp. */}
      <rect x={TUNNEL.x + TUNNEL.w / 2 - 14} y={TUNNEL.y + 6} width={28} height={8} rx={3} fill="#5B6573" />
      <motion.circle cx={TUNNEL.x + TUNNEL.w / 2} cy={TUNNEL.y + 18} r={9} initial={false}
        animate={{ fill: tunnel ? '#FFF3B0' : '#B8C2CE', opacity: 1 }} transition={fade} />
      {/* The worker walks along the tunnel and shines the torch at the cables. */}
      <motion.g initial={false}
        animate={tunnel && !still ? { x: [0, 26, 26, 0, 0] } : { x: 0 }}
        transition={tunnel && !still ? { duration: 5, times: [0, 0.4, 0.55, 0.95, 1], repeat: Infinity, ease: 'easeInOut' } : fade}>
        <motion.path d={`M${TUNNEL.x + 90} ${TUNNEL_FLOOR - 30}L${TUNNEL.x + 56} ${TUNNEL_FLOOR - 70}L${TUNNEL.x + 56} ${TUNNEL_FLOOR - 20}z`}
          fill="#FFF3B0" initial={false} animate={{ opacity: tunnel ? 0.8 : 0 }} transition={fade} />
        <g transform={`translate(${TUNNEL.x + 104} ${TUNNEL_FLOOR})`}><Worker torch /></g>
      </motion.g>

      {/* Manhole: Taipei's new sewer cover, up close in the sky. */}
      <motion.g initial={false} animate={{ opacity: manhole ? 1 : 0 }} transition={fade}>
        <path d={`M${SHAFT_MID + 20} ${ROAD_TOP - 6}L${BUBBLE.x - 40} ${BUBBLE.y + 40}`} stroke="#5B6573" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx={BUBBLE.x} cy={BUBBLE.y} r={BUBBLE.r + 4} fill="#FFFFFF" />
        <circle cx={BUBBLE.x} cy={BUBBLE.y} r={BUBBLE.r - 2} fill="#4A4F57" stroke="#2F3338" strokeWidth="4" />
        {BUMPS.map((a) => (
          <circle key={a} cx={BUBBLE.x + Math.cos(a) * 44} cy={BUBBLE.y + Math.sin(a) * 44} r={2.5} fill="#8F969F" />
        ))}
        {/* A tree, a bird and a fish. */}
        <path d={`M${BUBBLE.x - 18} ${BUBBLE.y + 4}l12 -30l12 30z`} fill="#6FBF5A" />
        <rect x={BUBBLE.x - 8} y={BUBBLE.y + 4} width={4} height={8} fill="#A86F37" />
        <path d={`M${BUBBLE.x + 8} ${BUBBLE.y - 22}q6 -7 12 0q6 -7 12 0`} stroke="#FFFFFF" strokeWidth="3" fill="none" />
        <ellipse cx={BUBBLE.x + 2} cy={BUBBLE.y + 24} rx={14} ry={7} fill="#4FA3D9" />
        <path d={`M${BUBBLE.x + 14} ${BUBBLE.y + 24}l10 -7v14z`} fill="#4FA3D9" />
        <circle cx={BUBBLE.x - 6} cy={BUBBLE.y + 22} r={1.5} fill="#FFFFFF" />
        <text x={BUBBLE.x - BUBBLE.r - 50} y={40} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">新人孔蓋</text>
        <text x={BUBBLE.x - BUBBLE.r - 50} y={56} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">New cover</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
