import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Three places where scientists look for life, side by side in a dark sky: Jupiter's icy moon Europa cut
// open (ice on top, a blue ocean under it, rock in the middle), Mars with a dry old lake bed in a crater and
// a little rover, and a far star with planets going round it, watched by a telescope.
// `europa` lights Europa, makes its ocean ripple and shows the three things life needs (water, chemicals,
// energy). With the deeper fact, Saturn's moon Enceladus comes in instead of Mars and the star, spraying
// its ocean into space while a spacecraft flies through the spray. `mars` fills the old lake with water
// for a moment (long ago) and drives the rover to it. `far-planets` turns the planets round their star and
// shows a friendly "still looking" bubble. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  europa: '生命需要水 Life needs water',
  mars: '火星以前有湖 Mars once had a lake',
  'far-planets': '還在找 Still looking',
}
const DEEPER_LABEL = '土衛二把海水噴上太空 Enceladus sprays its ocean'
const SKY = '#0E1638'
const ICE = '#EEF2F5'
const CRACK = '#B98A6A'
const OCEAN = '#2F7FD6'
const ROCK = '#8A6E5A'
const MARS = '#D2603D'
const LAKE = '#5BB4F0'
const TEXT = '#FFFFFF'
const SOFT = '#C9D6F2'
const STARS = [[30, 30], [210, 22], [430, 40], [612, 28], [600, 230], [24, 300], [300, 330], [460, 350], [160, 352]]
// Europa's middle, Mars's middle and the far star.
const EU = { x: 120, y: 190, r: 84 }
// The planets going round the far star: orbit radius, start angle, size, colour, seconds for one turn.
const ORBITERS = [
  { r: 64, a: 0, size: 10, c: '#4CB8A0', time: 9 },
  { r: 64, a: 2.4, size: 8, c: '#C98B5A', time: 9 },
  { r: 92, a: -1.57, size: 13, c: '#6FA8DC', time: 16 },
]
const MA = { x: 330, y: 200, r: 70 }
const ST = { x: 530, y: 170 }

function Name({ x, y, zh, en }: { x: number; y: number; zh: string; en: string }) {
  return (
    <>
      <text x={x} y={y} textAnchor="middle" fontSize="16" fontWeight="900" fill={TEXT}>{zh}</text>
      <text x={x} y={y + 17} textAnchor="middle" fontSize="13" fontWeight="800" fill={SOFT}>{en}</text>
    </>
  )
}

export default function AlienLife({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const europa = focus === 'europa'
  const mars = focus === 'mars'
  const far = focus === 'far-planets'
  const enceladus = europa && deeper
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const dim = (on: boolean) => (on ? 1 : 0.35)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="科學家找生命的地方：切開的木衛二（冰下面有海）、有乾掉的湖和探測車的火星、繞著遠方星星轉的行星和望遠鏡 Where scientists look for life: Europa cut open with an ocean under its ice, Mars with an old lake bed and a rover, and planets going round a far star, with a telescope">
      <defs>
        <clipPath id="al-europa"><circle cx={EU.x} cy={EU.y} r={EU.r} /></clipPath>
        <clipPath id="al-mars"><circle cx={MA.x} cy={MA.y} r={MA.r} /></clipPath>
        <clipPath id="al-crater"><ellipse cx={MA.x - 6} cy={MA.y + 6} rx={30} ry={20} /></clipPath>
      </defs>
      <rect width="640" height="420" fill={SKY} />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}

      {/* Europa, cut open: a quarter is taken out to show the ice, the ocean and the rock inside. */}
      <motion.g initial={false} animate={{ opacity: dim(europa) }} transition={fade}>
        <circle cx={EU.x} cy={EU.y} r={EU.r} fill={ICE} />
        <g clipPath="url(#al-europa)">
          {['M60 130Q100 150 140 120T200 140', 'M50 210Q90 190 120 220T190 200', 'M80 250Q120 236 160 262'].map((d) => (
            <path key={d} d={d} fill="none" stroke={CRACK} strokeWidth="3" strokeLinecap="round" />
          ))}
          {/* the cut: the top-right quarter */}
          <path d={`M${EU.x} ${EU.y}V${EU.y - EU.r}A${EU.r} ${EU.r} 0 0 1 ${EU.x + EU.r} ${EU.y}Z`} fill={ICE} />
          <path d={`M${EU.x} ${EU.y}V${EU.y - EU.r + 12}A${EU.r - 12} ${EU.r - 12} 0 0 1 ${EU.x + EU.r - 12} ${EU.y}Z`} fill={OCEAN} />
          <path d={`M${EU.x} ${EU.y}V${EU.y - 40}A40 40 0 0 1 ${EU.x + 40} ${EU.y}Z`} fill={ROCK} />
        </g>
        <path d={`M${EU.x} ${EU.y - EU.r}V${EU.y}H${EU.x + EU.r}`} fill="none" stroke="#7F98B0" strokeWidth="3" />
        <path d={`M${EU.x} ${EU.y - EU.r + 12}A${EU.r - 12} ${EU.r - 12} 0 0 1 ${EU.x + EU.r - 12} ${EU.y}`} fill="none" stroke="#7F98B0" strokeWidth="2" />
        {/* ripples in the ocean */}
        <motion.path d="M136 150Q144 144 152 150T168 150" fill="none" stroke="#9FD3FF" strokeWidth="3" strokeLinecap="round"
          initial={{ x: 0 }} animate={europa && !still ? { x: [0, 8, 0] } : { x: 0 }} transition={europa && !still ? loop(1.8) : fade} />
        <motion.path d="M160 172Q168 167 176 172" fill="none" stroke="#9FD3FF" strokeWidth="3" strokeLinecap="round"
          initial={{ x: 0 }} animate={europa && !still ? { x: [0, -6, 0] } : { x: 0 }} transition={europa && !still ? loop(2.2, 0.4) : fade} />
        <Name x={EU.x} y={EU.y + EU.r + 24} zh="木衛二" en="Europa" />
      </motion.g>
      {/* Europa's inside, named when it is lit. */}
      <motion.g initial={false} animate={{ opacity: europa ? 1 : 0 }} transition={fade}>
        <path d="M230 100L160 112" stroke={SOFT} strokeWidth="2" />
        <text x={234} y={92} fontSize="14" fontWeight="900" fill={TEXT}>冰</text>
        <text x={234} y={108} fontSize="12" fontWeight="800" fill={SOFT}>Ice</text>
        <path d="M230 146L176 158" stroke={SOFT} strokeWidth="2" />
        <text x={234} y={136} fontSize="14" fontWeight="900" fill={TEXT}>鹹鹹的海</text>
        <text x={234} y={152} fontSize="12" fontWeight="800" fill={SOFT}>Salty ocean</text>
      </motion.g>

      {/* What life needs: water, chemicals and energy. */}
      <motion.g initial={false} animate={{ opacity: europa && !enceladus ? 1 : 0 }} transition={fade}>
        <rect x={20} y={14} width={250} height={56} rx={14} fill="#FFFFFF" opacity={0.12} />
        <path d="M44 24Q34 40 34 46A10 10 0 0 0 54 46Q54 40 44 24Z" fill={LAKE} />
        <text x={44} y={66} textAnchor="middle" fontSize="11" fontWeight="900" fill={TEXT}>水 Water</text>
        <g>
          <circle cx={128} cy={40} r={7} fill="#FFB400" />
          <circle cx={114} cy={34} r={5} fill="#7FD18B" />
          <circle cx={142} cy={34} r={5} fill="#FF8A7A" />
          <path d="M114 34L128 40L142 34" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        </g>
        <text x={128} y={66} textAnchor="middle" fontSize="11" fontWeight="900" fill={TEXT}>化學元素 Chemicals</text>
        <motion.path d="M226 22L214 42H226L218 58L236 36H224L232 22Z" fill="#FFD23F"
          initial={{ opacity: 1 }} animate={europa && !enceladus && !still ? { opacity: [1, 0.5, 1] } : { opacity: 1 }}
          transition={europa && !enceladus && !still ? loop(1.4) : fade} />
        <text x={226} y={66} textAnchor="middle" fontSize="11" fontWeight="900" fill={TEXT}>能量 Energy</text>
      </motion.g>

      {/* Mars and the far star step aside for Enceladus on the deeper fact. */}
      <motion.g initial={false} animate={{ opacity: enceladus ? 0 : 1 }} transition={fade}>
        {/* Mars, with an old lake bed in a crater and a small rover */}
        <motion.g initial={false} animate={{ opacity: dim(mars) }} transition={fade}>
          <circle cx={MA.x} cy={MA.y} r={MA.r} fill={MARS} />
          <g clipPath="url(#al-mars)">
            <ellipse cx={MA.x + 30} cy={MA.y - 36} rx={26} ry={10} fill="#B44A2E" />
            <ellipse cx={MA.x - 40} cy={MA.y + 40} rx={20} ry={8} fill="#B44A2E" />
            <rect x={MA.x - 80} y={MA.y - MA.r} width={160} height={10} fill="#FFFFFF" opacity={0.8} />
          </g>
          {/* the crater, and a river bed running into it */}
          <path d={`M${MA.x - 60} ${MA.y - 30}Q${MA.x - 40} ${MA.y - 10} ${MA.x - 30} ${MA.y}`} fill="none" stroke="#9C3B26" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx={MA.x - 6} cy={MA.y + 6} rx={30} ry={20} fill="#A8452B" stroke="#8A3420" strokeWidth="4" />
          {/* water long ago: it fills the crater and the river, then dries up again */}
          <g clipPath="url(#al-crater)">
            <motion.rect x={MA.x - 40} width={70} height={50} fill={LAKE} initial={{ y: MA.y + 30, opacity: 0 }}
              animate={mars && !still ? { y: [MA.y + 30, MA.y - 16, MA.y - 16, MA.y + 30], opacity: [0, 0.9, 0.9, 0] } : { y: MA.y - 16, opacity: mars ? 0.9 : 0 }}
              transition={mars && !still ? { duration: 5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.3, 0.7, 1] } : fade} />
          </g>
          <motion.path d={`M${MA.x - 60} ${MA.y - 30}Q${MA.x - 40} ${MA.y - 10} ${MA.x - 30} ${MA.y}`} fill="none" stroke={LAKE} strokeWidth="4" strokeLinecap="round"
            initial={{ opacity: 0 }} animate={mars && !still ? { opacity: [0, 0.9, 0.9, 0] } : { opacity: mars ? 0.9 : 0 }}
            transition={mars && !still ? { duration: 5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.3, 0.7, 1] } : fade} />
          {/* the rover, on the crater's rim */}
          <motion.g initial={{ x: 0 }} animate={mars && !still ? { x: [0, -10, 0] } : { x: 0 }} transition={mars && !still ? loop(3) : fade}>
            <rect x={MA.x + 22} y={MA.y + 28} width={22} height={10} rx={2} fill="#F2F4F7" />
            <rect x={MA.x + 38} y={MA.y + 18} width={3} height={10} fill="#F2F4F7" />
            <rect x={MA.x + 35} y={MA.y + 14} width={9} height={6} rx={1} fill="#F2F4F7" />
            {[25, 33, 41].map((x) => <circle key={x} cx={MA.x + x} cy={MA.y + 40} r={3} fill="#33475B" />)}
          </motion.g>
          <Name x={MA.x} y={MA.y + MA.r + 24} zh="火星" en="Mars" />
        </motion.g>
        <motion.g initial={false} animate={{ opacity: mars ? 1 : 0 }} transition={fade}>
          <path d={`M${MA.x - 40} ${MA.y - 96}L${MA.x - 10} ${MA.y - 20}`} stroke={SOFT} strokeWidth="2" />
          <text x={MA.x - 40} y={MA.y - 118} textAnchor="middle" fontSize="14" fontWeight="900" fill={TEXT}>很久以前的湖</text>
          <text x={MA.x - 40} y={MA.y - 102} textAnchor="middle" fontSize="12" fontWeight="800" fill={SOFT}>A lake long ago</text>
        </motion.g>

        {/* a far star with planets going round it, and a telescope watching */}
        <motion.g initial={false} animate={{ opacity: dim(far) }} transition={fade}>
          <circle cx={ST.x} cy={ST.y} r={64} fill="none" stroke="#6F84B8" strokeWidth="2" opacity={0.5} />
          <circle cx={ST.x} cy={ST.y} r={92} fill="none" stroke="#6F84B8" strokeWidth="2" opacity={0.5} />
          <circle cx={ST.x} cy={ST.y} r={30} fill="#FFB400" opacity={0.3} />
          <circle cx={ST.x} cy={ST.y} r={20} fill="#FFD23F" />
          {ORBITERS.map((o, i) => {
            const path = Array.from({ length: 13 }, (_, k) => o.a + (k / 12) * Math.PI * 2)
            const at = (a: number) => [ST.x + Math.cos(a) * o.r, ST.y + Math.sin(a) * o.r]
            const [x0, y0] = at(o.a)
            return (
              <motion.circle key={i} r={o.size} fill={o.c} initial={{ cx: x0, cy: y0 }}
                animate={far && !still ? { cx: path.map((a) => at(a)[0]), cy: path.map((a) => at(a)[1]) } : { cx: x0, cy: y0 }}
                transition={far && !still ? { duration: o.time, repeat: Infinity, ease: 'linear' } : fade} />
            )
          })}
          {/* the telescope, bottom left of the star */}
          <g transform="rotate(-30 452 318)">
            <rect x={420} y={308} width={64} height={20} rx={4} fill="#DDE3E8" />
            <rect x={482} y={304} width={10} height={28} rx={2} fill="#9AA5B1" />
          </g>
          <path d="M450 330L440 356M456 330L466 356" stroke="#9AA5B1" strokeWidth="4" />
          <Name x={ST.x + 24} y={300} zh="別的星星" en="Other stars" />
        </motion.g>
        <motion.g initial={false} animate={{ opacity: far ? 1 : 0 }} transition={fade}>
          <rect x={430} y={14} width={196} height={50} rx={16} fill="#FFFFFF" />
          <path d="M520 62L530 76L540 62Z" fill="#FFFFFF" />
          <text x={528} y={36} textAnchor="middle" fontSize="15" fontWeight="900" fill="#2457C5">有生命嗎？還在找！</text>
          <text x={528} y={54} textAnchor="middle" fontSize="12" fontWeight="800" fill="#2457C5">Life? Still looking!</text>
        </motion.g>
      </motion.g>

      {/* The deeper fact: Saturn's moon Enceladus sprays its ocean into space, and a spacecraft flies through. */}
      <motion.g initial={false} animate={{ opacity: enceladus ? 1 : 0 }} transition={fade}>
        <circle cx={430} cy={150} r={62} fill={ICE} />
        {[388, 412, 436, 460].map((x) => <path key={x} d={`M${x} 200L${x + 6} 206`} stroke="#7FB8E6" strokeWidth="4" strokeLinecap="round" />)}
        {[0, 1, 2, 3].map((i) => (
          <motion.path key={i} d={`M${394 + i * 22} 206Q${390 + i * 22} 260 ${380 + i * 26} 320`} fill="none" stroke="#DDF0FF" strokeWidth="8"
            strokeLinecap="round" strokeDasharray="4 12" initial={{ strokeDashoffset: 0, opacity: 0.8 }}
            animate={enceladus && !still ? { strokeDashoffset: [0, -64] } : { strokeDashoffset: 0 }}
            transition={enceladus && !still ? { duration: 1.2, delay: i * 0.2, repeat: Infinity, ease: 'linear' } : fade} />
        ))}
        {/* a spacecraft passing through the spray */}
        <motion.g initial={{ x: 0 }} animate={enceladus && !still ? { x: [0, -150] } : { x: -70 }}
          transition={enceladus && !still ? { duration: 6, repeat: Infinity, ease: 'linear' } : fade}>
          <rect x={570} y={272} width={20} height={14} rx={2} fill="#F2C14E" />
          <rect x={546} y={276} width={22} height={6} fill="#2457C5" />
          <rect x={592} y={276} width={22} height={6} fill="#2457C5" />
          <circle cx={580} cy={268} r={6} fill="#DDE3E8" />
        </motion.g>
        <text x={540} y={110} textAnchor="middle" fontSize="16" fontWeight="900" fill={TEXT}>土衛二</text>
        <text x={540} y={127} textAnchor="middle" fontSize="13" fontWeight="800" fill={SOFT}>Enceladus</text>
        <text x={540} y={160} textAnchor="middle" fontSize="14" fontWeight="900" fill={TEXT}>噴出來的海水</text>
        <text x={540} y={176} textAnchor="middle" fontSize="12" fontWeight="800" fill={SOFT}>Ocean spray</text>
      </motion.g>

      {enceladus ? <Label text={DEEPER_LABEL} /> : LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
