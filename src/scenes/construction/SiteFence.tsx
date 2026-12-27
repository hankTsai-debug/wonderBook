import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A building site seen a little from above, with a fence all round it. The site is at the back: a
// hole with a ladder, a stack of pipes, a small digger and a worker in a hard hat and vest. In front:
// the front fence with a gate, then the sidewalk and the road.
// `fence` lights the fence: its panels slide in one by one until the site is closed, and yellow
// warning signs pop up on it.
// `gate` lights the gate and its sign 無關人員禁止進入 No entry. A truck comes along the road, a
// traffic guide with a flag waves it in, the gate opens, the truck goes in, and the gate shuts.
// `inside` is the end of the day (orange sky): the ladder is lifted out of the hole, a cover slides
// over the hole, and a padlock clicks onto the digger. On the sidewalk, OUTSIDE the fence, a child
// holds a grown-up's hand and watches through a clear window in the fence. No child is ever inside.
// The deeper fact (大 only, focus `fence`) is a close, straight-on view from the sidewalk: the fence is
// 2 metres tall, a ruler beside it shows 0, 1 and 2 m, and a grown-up on the sidewalk outside is
// shorter than the fence. Only the ruler glows.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  fence: '工地四周圍著圍籬 A fence goes all round',
  gate: '大門平常關著 The gate stays shut',
  inside: '工地有深坑和大機器 Deep holes, big machines',
}
const DEEPER_LABEL = '圍籬 2 公尺高，比大人高 2 m: taller than grown-ups'
// The deeper picture is drawn to scale: 90 px is 1 metre, and the fence stands on y = 336.
const M = 90
const STREET = 336
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const SAFETY = '#F2B705'
const PANEL = '#DDE3EA'
// The front fence runs from y 190 to y 240; the gate is from x 400 to x 500.
const FENCE_TOP = 190
const FENCE_BOTTOM = 240
const PANELS = [0, 50, 100, 150, 200, 250, 300, 350, 500, 550, 600].map((x) => ({ x, w: x === 600 ? 40 : 50 }))

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

/** A worker standing with feet at (x, y): hard hat and safety vest. `s` scales the figure. */
function Worker({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-7} y={-24} width={5} height={24} rx={2} fill={INK} />
      <rect x={2} y={-24} width={5} height={24} rx={2} fill={INK} />
      <rect x={-10} y={-50} width={20} height={28} rx={5} fill={SAFETY} />
      <rect x={-10} y={-38} width={20} height={4} fill="#FFFFFF" />
      <circle cx={0} cy={-58} r={8} fill="#F4C9A0" />
      <path d="M-10 -60Q0 -74 10 -60Z" fill={SAFETY} />
      <rect x={-12} y={-62} width={24} height={3} rx={1.5} fill={SAFETY} />
    </g>
  )
}

/** A yellow warning triangle centred at (x, y). */
function Warning({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y - 15}L${x + 16} ${y + 13}H${x - 16}Z`} fill={SAFETY} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <text x={x} y={y + 9} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>!</text>
    </g>
  )
}

/** The deeper fact: the fence seen from the sidewalk, a 2 m ruler, and a grown-up outside. */
function TallFence({ still }: { still: boolean }) {
  const top = STREET - 2 * M
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="工地圍籬有兩公尺高：從人行道看過去，圍籬旁邊有一把量尺，標著0、1、2公尺；人行道上的大人比圍籬矮，圍籬後面露出正在蓋的大樓 A site fence 2 metres tall: seen from the sidewalk, a ruler beside the fence marks 0, 1 and 2 metres; a grown-up on the sidewalk is shorter than the fence, and a building going up shows behind it">
      <rect width="640" height="420" fill="#E0E7EF" />
      {/* The building going up, behind the fence. */}
      <rect x={470} y={40} width={130} height={140} fill="#C9C2B5" stroke="#9AA7B8" strokeWidth="2" />
      {[70, 100, 130].map((y) => <path key={y} d={`M470 ${y}H600`} stroke="#9AA7B8" strokeWidth="2" />)}
      {/* The fence panels, with a green top band and warning signs. */}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={i * 80 + 1} y={top} width={78} height={2 * M} fill={PANEL} stroke="#9AA7B8" strokeWidth="1.5" />
          <rect x={i * 80 + 1} y={top} width={78} height={14} fill="#5E9C6A" />
        </g>
      ))}
      <Warning x={80} y={240} />
      <Warning x={580} y={240} />
      {/* The sidewalk. */}
      <rect y={STREET} width="640" height={374 - STREET} fill="#C9C2B5" />
      <rect y={STREET} width="640" height="4" fill="#9AA0A8" />

      {/* The ruler: 0, 1 and 2 metres. */}
      <motion.g initial={{ opacity: 0.6 }} animate={still ? { opacity: 1 } : { opacity: [0.6, 1, 0.6] }}
        transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x={240} y={top} width={26} height={2 * M} fill="#FFF3D6" stroke={HIGHLIGHT} strokeWidth="5" />
      </motion.g>
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M240 ${STREET - i * (M / 4)}H${i % 4 === 0 ? 266 : 252}`} stroke={INK} strokeWidth={i % 4 === 0 ? 3 : 2} />
      ))}
      <text x={232} y={STREET - 2} textAnchor="end" fontSize="16" fontWeight="900" fill={INK}>0</text>
      <text x={232} y={STREET - M + 6} textAnchor="end" fontSize="16" fontWeight="900" fill={INK}>1 m</text>
      <text x={232} y={top + 6} textAnchor="end" fontSize="16" fontWeight="900" fill={INK}>2 m</text>
      {/* A line at the top of the fence, out to the ruler. */}
      <path d={`M266 ${top}H420`} stroke={INK} strokeWidth="2" strokeDasharray="6 6" />

      {/* A grown-up on the sidewalk, outside the fence, shorter than it. */}
      <g>
        <rect x={358} y={268} width={12} height={68} rx={5} fill={INK} />
        <rect x={374} y={268} width={12} height={68} rx={5} fill={INK} />
        <rect x={350} y={204} width={44} height={70} rx={12} fill="#5AA9E6" />
        <path d="M352 214L340 266M392 214L404 266" stroke="#F4C9A0" strokeWidth="9" strokeLinecap="round" />
        <circle cx={372} cy={190} r={14} fill="#F4C9A0" />
        <path d="M358 186Q372 166 386 186Z" fill="#6E4A2A" />
      </g>
      <Name x={414} y={250} zh="大人" en="Grown-up" anchor="start" />
      <Label text={DEEPER_LABEL} />
    </svg>
  )
}

export default function SiteFence({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  if (focus === 'fence' && deeper) return <TallFence still={still} />
  const fence = focus === 'fence'
  const gate = focus === 'gate'
  const inside = focus === 'inside'
  const fade = { duration: still ? 0 : 0.5 }
  const go = !still
  // `fence`: one 8-second cycle. Panels slide in one by one, then the signs pop up.
  const panelT = (i: number): Transition => ({ duration: 8, repeat: Infinity, ease: 'easeOut', times: [0, 0.04 + i * 0.05, 0.09 + i * 0.05, 0.94, 1] })
  // `gate`: one 9-second cycle. Truck arrives, gate opens, truck goes in, gate shuts.
  const gateTimes = [0, 0.3, 0.4, 0.6, 0.7, 0.9, 1]
  const gateT: Transition = { duration: 9, repeat: Infinity, ease: 'easeInOut', times: gateTimes }
  // `inside`: one 8-second cycle. Ladder out, cover on, padlock on.
  const shutT: Transition = { duration: 8, repeat: Infinity, ease: 'easeInOut', times: [0, 0.08, 0.25, 0.32, 0.52, 0.6, 0.66, 0.7, 0.95, 1] }
  const panelsMove = fence && go
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="工地圍籬：圍籬圍住整個工地，裡面有坑洞、梯子、一堆管子、一台小挖土機和戴安全帽的工人；前面的圍籬有大門，門上寫著無關人員禁止進入；外面是人行道和馬路，一個小朋友牽著大人的手，在圍籬外面從透明窗往裡看 A site fence: a fence goes all round a building site with a hole, a ladder, a stack of pipes, a small digger and a worker in a hard hat; the front fence has a gate with a No entry sign; outside are the sidewalk and the road, where a child holds a grown-up's hand and looks in through a clear window in the fence">
      <motion.rect width="640" height="40" initial={false} animate={{ fill: inside ? '#F3C89B' : '#E0E7EF' }} transition={fade} />
      {/* The site, behind the fence. */}
      <motion.rect y={40} width="640" height={FENCE_TOP - 40} initial={false} animate={{ fill: inside ? '#9C7A58' : '#B08A64' }} transition={fade} />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 40 + 1} y={30} width={38} height={14} fill={PANEL} />)}
      {/* The building going up, at the back right. */}
      <rect x={530} y={60} width={92} height={100} fill="#C9C2B5" stroke="#9AA7B8" strokeWidth="2" />
      {[80, 110, 140].map((y) => <path key={y} d={`M530 ${y}H622`} stroke="#9AA7B8" strokeWidth="2" />)}
      {/* The hole and its ladder. */}
      <ellipse cx={180} cy={130} rx={52} ry={18} fill="#4A3626" />
      <motion.g initial={{ y: 0, opacity: 1 }}
        animate={inside && go ? { y: [0, 0, -40, -40, -40, -40, -40, -40, -40, 0], opacity: [1, 1, 0, 0, 0, 0, 0, 0, 0, 1] } : { y: inside ? -40 : 0, opacity: inside ? 0 : 1 }}
        transition={inside && go ? shutT : fade}>
        <path d="M194 134L204 72M214 136L224 74M196 122L216 124M198 108L218 110M200 94L220 96M202 82L222 84" stroke="#6B7785" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      {inside && (
        <motion.rect x={124} y={116} width={112} height={28} rx={3} fill="#9A6A3C" stroke="#6E4A2A" strokeWidth="2"
          initial={{ x: still ? 0 : -120 }} animate={go ? { x: [-120, -120, -120, -120, 0, 0, 0, 0, 0, -120] } : { x: 0 }}
          transition={go ? shutT : fade} />
      )}
      {/* A stack of pipes with blocks so they cannot roll. */}
      {[[300, 172], [320, 172], [340, 172], [310, 156], [330, 156]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={10} fill="#9AA7B8" stroke="#6B7785" strokeWidth="2" />
      ))}
      <path d="M282 184L288 170L292 184ZM348 184L352 170L358 184Z" fill="#6E4A2A" />
      {/* The small digger. */}
      <rect x={410} y={150} width={90} height={22} rx={11} fill="#4A5562" />
      <rect x={420} y={118} width={60} height={32} rx={5} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
      <rect x={428} y={96} width={30} height={24} rx={4} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
      <path d="M434 102H452V114H434Z" fill="#9CC8E8" />
      <path d="M478 124L510 92L524 126" fill="none" stroke={YELLOW} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M516 124L534 128L528 144L514 138Z" fill="#4A5562" />
      {inside && (
        <motion.g initial={{ scale: still ? 1 : 0 }}
          animate={go ? { scale: [0, 0, 0, 0, 0, 0, 1.3, 1, 1, 0] } : { scale: 1 }} transition={go ? shutT : fade}
          style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}>
          <path d="M438 134V128A6 6 0 0 1 450 128V134" fill="none" stroke={INK} strokeWidth="3" />
          <rect x={434} y={133} width={20} height={16} rx={3} fill={HIGHLIGHT} stroke={INK} strokeWidth="2" />
        </motion.g>
      )}
      <Worker x={262} y={178} s={0.8} />

      {/* The road and the sidewalk, outside the fence. */}
      <rect y={FENCE_BOTTOM} width="640" height={30} fill="#C9C2B5" />
      <rect y={FENCE_BOTTOM + 30} width="640" height={374 - FENCE_BOTTOM - 30} fill="#8A8F96" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 84 + 10} y={352} width={44} height={6} rx={3} fill="#F4F1E8" />)}

      {/* `gate`: the truck comes along the road and turns in through the gate. */}
      {gate && (
        <motion.g initial={{ x: still ? 0 : 130, y: 0, opacity: still ? 1 : 0, scale: 1 }}
          animate={go ? { x: [130, 0, 0, 0, 0, 0, 130], y: [0, 0, 0, -122, -122, -122, 0], opacity: [0, 1, 1, 1, 1, 0, 0], scale: [1, 1, 1, 0.8, 0.8, 0.8, 1] } : { x: 0, y: 0, opacity: 1, scale: 1 }}
          transition={go ? gateT : fade} style={{ transformBox: 'view-box', originX: '450px', originY: '336px' }}>
          <rect x={400} y={286} width={70} height={38} rx={4} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
          <rect x={470} y={294} width={34} height={30} rx={5} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
          <path d="M478 300H498V312H478Z" fill="#9CC8E8" />
          <circle cx={420} cy={326} r={10} fill="#2F3843" />
          <circle cx={488} cy={326} r={10} fill="#2F3843" />
        </motion.g>
      )}

      {/* The gate: two leaves that slide behind the fence panels. */}
      {[{ x: 400, dx: -50 }, { x: 450, dx: 50 }].map((leaf) => (
        <motion.rect key={leaf.x} x={leaf.x} y={FENCE_TOP} width={50} height={FENCE_BOTTOM - FENCE_TOP} fill="#B9C6D3" stroke={gate ? HIGHLIGHT : '#7D8FA6'} strokeWidth={gate ? 4 : 2}
          initial={{ x: 0 }} animate={gate && go ? { x: [0, 0, leaf.dx, leaf.dx, 0, 0, 0] } : { x: 0 }} transition={gate && go ? gateT : fade} />
      ))}
      <motion.g initial={{ opacity: 1 }} animate={gate && go ? { opacity: [1, 1, 0, 0, 1, 1, 1] } : { opacity: 1 }} transition={gate && go ? gateT : fade}>
        <rect x={404} y={196} width={92} height={38} rx={4} fill="#FFFFFF" stroke="#C0392B" strokeWidth="3" />
        <text x={450} y={212} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#C0392B">無關人員禁止進入</text>
        <text x={450} y={227} textAnchor="middle" fontSize="11" fontWeight="900" fill="#C0392B">No entry</text>
      </motion.g>

      {/* The front fence panels. */}
      {PANELS.map((p, i) => (
        <motion.g key={p.x} initial={{ y: panelsMove ? -30 : 0, opacity: panelsMove ? 0 : 1 }}
          animate={panelsMove ? { y: [-30, -30, 0, 0, 0], opacity: [0, 0, 1, 1, 0] } : { y: 0, opacity: 1 }}
          transition={panelsMove ? panelT(i) : fade}>
          <rect x={p.x + 1} y={FENCE_TOP} width={p.w - 2} height={FENCE_BOTTOM - FENCE_TOP} fill={PANEL} stroke={fence ? HIGHLIGHT : '#9AA7B8'} strokeWidth={fence ? 3 : 1.5} />
          <rect x={p.x + 1} y={FENCE_TOP} width={p.w - 2} height={8} fill="#5E9C6A" />
        </motion.g>
      ))}
      {/* `inside`: a clear window in the fence. */}
      {inside && (
        <g>
          <rect x={62} y={202} width={100} height={30} rx={4} fill="#CFE6F5" opacity={0.75} stroke="#7D8FA6" strokeWidth="2" />
          <path d="M80 206L72 228M110 206L98 228" stroke="#FFFFFF" strokeWidth="3" opacity={0.8} />
        </g>
      )}
      {/* `fence`: warning signs pop up. */}
      {[60, 210, 335, 575].map((x, i) => (
        <motion.g key={x} initial={{ scale: panelsMove ? 0 : 1 }}
          animate={panelsMove ? { scale: [0, 0, 1.25, 1, 1, 0] } : { scale: 1 }}
          transition={panelsMove ? { duration: 8, repeat: Infinity, times: [0, 0.62 + i * 0.03, 0.68 + i * 0.03, 0.72 + i * 0.03, 0.94, 1] } : fade}
          style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}>
          {!(inside && x === 60) && !(gate && x === 335) && <Warning x={x} y={216} />}
        </motion.g>
      ))}

      {fence && <Name x={160} y={290} zh="圍籬" en="Fence" fill="#FFFFFF" />}
      {gate && (
        <g>
          <Worker x={372} y={266} />
          <motion.g initial={{ rotate: -20 }} animate={go ? { rotate: [-20, 20] } : { rotate: 0 }}
            transition={go ? { duration: 0.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' } : fade}
            style={{ transformBox: 'view-box', originX: '382px', originY: '226px' }}>
            <path d="M382 226V196" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M382 196H404V210H382Z" fill="#C0392B" />
          </motion.g>
          <Name x={300} y={253} zh="交通引導員" en="Traffic guide" />
        </g>
      )}
      {inside && (
        <g>
          <Name x={120} y={86} zh="坑洞" en="Hole" anchor="end" />
          <Name x={470} y={66} zh="鎖好" en="Locked" />
          {/* The grown-up and the child, on the sidewalk outside the fence. */}
          <rect x={136} y={244} width={6} height={24} rx={2} fill={INK} />
          <rect x={146} y={244} width={6} height={24} rx={2} fill={INK} />
          <rect x={132} y={210} width={24} height={36} rx={6} fill="#5AA9E6" />
          <circle cx={144} cy={200} r={10} fill="#F4C9A0" />
          <path d="M134 196Q144 182 154 196Z" fill="#6E4A2A" />
          <path d="M134 222L118 240" stroke="#F4C9A0" strokeWidth="5" strokeLinecap="round" />
          <rect x={104} y={252} width={5} height={16} rx={2} fill={INK} />
          <rect x={112} y={252} width={5} height={16} rx={2} fill={INK} />
          <rect x={100} y={230} width={20} height={24} rx={6} fill="#D2694F" />
          <circle cx={110} cy={222} r={9} fill="#F4C9A0" />
          <path d="M101 219Q110 208 119 219Z" fill="#3B2A1E" />
          <path d="M118 240L122 236" stroke="#F4C9A0" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
