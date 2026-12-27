import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A tall thermos cut open, seen from the front, with a hot drink inside. It has an inner wall and an
// outer wall, joined only at the neck, with an empty gap (a vacuum) between them. `vacuum` lights the gap
// and sends red heat dots in the drink to the inner wall and back, with a magnifier: no air in the gap.
// `walls` lights both walls and the neck where they join; one heat dot slowly leaks out there only.
// `shiny` turns the walls mirror-silver with a shine sweep, and red infrared rays go out from the drink,
// hit the wall and bounce back in. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  vacuum: '中間是真空 A vacuum in between',
  walls: '兩層牆只在瓶口相連 The walls touch only at the top',
  shiny: '亮亮的牆把熱擋回去 Shiny walls bounce heat back',
}
const HIGHLIGHT = '#E8A33A'
const WARM = '#F07A24'
const HEAT = '#E0463A'
const METAL = '#8A96A6'
const SILVER = '#C9D3DE'
const DRINK = '#E9A15A'
// The outer and inner walls. They meet only at the neck (y 76).
const OUTER = 'M150 76V88Q110 94 110 132V310Q110 336 136 336H264Q290 336 290 310V132Q290 94 250 88V76Z'
const INNER = 'M162 76V98Q134 104 134 138V294Q134 314 154 314H246Q266 314 266 294V138Q266 104 238 98V76Z'
// Heat dots in the drink go to the inner wall and back.
const DOTS = [
  { y: 166, from: 186, to: 144 },
  { y: 196, from: 214, to: 256 },
  { y: 226, from: 184, to: 144 },
  { y: 256, from: 216, to: 256 },
]
// Infrared rays: out to a wall and back in.
const RAYS = ['M200 196L256 176L206 158', 'M200 236L144 216L194 198']

export default function Thermos({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const vacuum = focus === 'vacuum'
  const walls = focus === 'walls'
  const shiny = focus === 'shiny'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const wallStroke = walls ? HIGHLIGHT : shiny ? SILVER : METAL
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="保溫瓶剖面：裡面有熱飲，內牆和外牆中間是真空，兩層牆只在瓶口相連，旁邊有放大圖和反射回去的紅外線 A thermos cut open: a hot drink inside, a vacuum between the inner and outer walls, the walls joined only at the neck, with a close-up and infrared rays bouncing back in">
      <defs>
        <clipPath id="th-inner"><path d={INNER} /></clipPath>
        <clipPath id="th-outer"><path d={OUTER} /></clipPath>
        <clipPath id="th-zoom"><circle cx={500} cy={190} r={86} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={336} width="640" height="38" fill="#C9B79C" />

      {/* The outer wall, with the vacuum gap inside it. */}
      <motion.path d={OUTER} strokeWidth="7" strokeLinejoin="round" initial={false}
        animate={{ fill: vacuum ? '#FFF1C9' : '#F4F7FA', stroke: wallStroke }} transition={fade} />
      {/* The inner wall, and the drink in it. */}
      <path d={INNER} fill="#FFF3E0" />
      <rect x={130} y={140} width={140} height={180} fill={DRINK} clipPath="url(#th-inner)" />
      <motion.path d={INNER} fill="none" strokeWidth="6" strokeLinejoin="round" initial={false}
        animate={{ stroke: wallStroke }} transition={fade} />
      {/* The neck, where the two walls join, and the cap. */}
      <motion.rect x={144} y={68} width={24} height={12} rx={3} initial={false}
        animate={{ fill: walls ? WARM : METAL }} transition={fade} />
      <motion.rect x={232} y={68} width={24} height={12} rx={3} initial={false}
        animate={{ fill: walls ? WARM : METAL }} transition={fade} />
      <rect x={140} y={34} width={120} height={36} rx={8} fill="#4A90D9" />
      <rect x={140} y={58} width={120} height={6} fill="#357ABD" />
      <text x={200} y={286} textAnchor="middle" fontSize="14" fontWeight="900" fill="#5A2E0A">熱飲</text>
      <text x={200} y={302} textAnchor="middle" fontSize="12" fontWeight="800" fill="#5A2E0A">Hot drink</text>
      {/* The vacuum's name, with a line to the gap. */}
      <path d="M86 222H120" stroke="#33475B" strokeWidth="2" />
      <text x={52} y={218} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">真空</text>
      <text x={52} y={236} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Vacuum</text>

      {/* Vacuum: heat dots hit the inner wall and bounce back; none go into the gap. */}
      <motion.g initial={false} animate={{ opacity: vacuum ? 1 : 0 }} transition={fade}>
        {DOTS.map((d, i) => (
          <motion.circle key={d.y} cy={d.y} r={6} fill={HEAT} initial={{ cx: d.from }}
            animate={vacuum && !still ? { cx: [d.from, d.to, d.from] } : { cx: (d.from + d.to) / 2 }}
            transition={vacuum && !still ? loop(1.8, i * 0.3) : fade} />
        ))}
        <path d="M284 200L414 190" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={500} cy={190} r={86} fill="#F4F7FA" />
        <g clipPath="url(#th-zoom)">
          <rect x={410} y={100} width={34} height={180} fill={DRINK} />
          <rect x={444} y={100} width={12} height={180} fill={METAL} />
          <rect x={548} y={100} width={12} height={180} fill={METAL} />
          <rect x={560} y={100} width={30} height={180} fill="#E0E7EF" />
        </g>
        <motion.circle cy={190} r={7} fill={HEAT} initial={{ cx: 424 }}
          animate={vacuum && !still ? { cx: [422, 436, 422] } : { cx: 434 }}
          transition={vacuum && !still ? loop(1.2) : fade} />
        <text x={502} y={186} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">沒有空氣</text>
        <text x={502} y={204} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">No air</text>
        <circle cx={500} cy={190} r={86} fill="none" stroke="#6B7787" strokeWidth="6" />
        <text x={500} y={302} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">熱很難穿過</text>
        <text x={500} y={318} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Heat can hardly cross</text>
      </motion.g>

      {/* Walls: the walls join only at the neck, and a little heat leaks out there. */}
      <motion.g initial={false} animate={{ opacity: walls ? 1 : 0 }} transition={fade}>
        {[156, 244].map((x, i) => (
          <motion.circle key={x} cx={x} cy={74} r={14} fill={WARM} initial={{ opacity: 0.5 }}
            animate={walls && !still ? { opacity: [0.15, 0.5, 0.15] } : { opacity: 0.4 }}
            transition={walls && !still ? loop(1.6, i * 0.3) : fade} />
        ))}
        <motion.circle r={6} fill={HEAT} initial={{ cx: 230, cy: 150, opacity: 0 }}
          animate={walls && !still
            ? { cx: [230, 238, 246, 276], cy: [150, 104, 76, 50], opacity: [0, 1, 1, 0] }
            : { cx: 246, cy: 76, opacity: 1 }}
          transition={walls && !still ? { duration: 4, repeat: Infinity, ease: 'easeInOut' } : fade} />
        <path d="M326 82H272m10-8l-10 8 10 8" stroke="#33475B" strokeWidth="3" fill="none" />
        <text x={334} y={78} fontSize="15" fontWeight="900" fill="#33475B">只在瓶口相連</text>
        <text x={334} y={96} fontSize="13" fontWeight="800" fill="#33475B">Joined only at the top</text>
        <path d="M326 226H300m10-8l-10 8 10 8" stroke="#33475B" strokeWidth="3" fill="none" />
        <text x={334} y={222} fontSize="15" fontWeight="900" fill="#33475B">其他地方都沒碰到</text>
        <text x={334} y={240} fontSize="13" fontWeight="800" fill="#33475B">They touch nowhere else</text>
      </motion.g>

      {/* Shiny: mirror walls with a shine sweep; infrared rays bounce back into the drink. */}
      <motion.g initial={false} animate={{ opacity: shiny ? 1 : 0 }} transition={fade}>
        <g clipPath="url(#th-outer)">
          <motion.rect x={100} y={0} width={200} height={26} fill="#FFFFFF" opacity={0.55} initial={{ y: 70 }}
            animate={shiny && !still ? { y: [70, 320] } : { y: 120 }}
            transition={shiny && !still ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 } : fade} />
        </g>
        {RAYS.map((d, i) => (
          <motion.path key={d} d={d} fill="none" stroke={HEAT} strokeWidth="4" strokeDasharray="8 6" strokeLinejoin="round"
            initial={{ strokeDashoffset: 0 }}
            animate={shiny && !still ? { strokeDashoffset: [0, -56] } : { strokeDashoffset: 0 }}
            transition={shiny && !still ? { duration: 1.2, delay: i * 0.3, repeat: Infinity, ease: 'linear' } : fade} />
        ))}
        <path d="M200 156L214 154L210 166Z" fill={HEAT} />
        <path d="M200 196L186 194L190 206Z" fill={HEAT} />
        <rect x={340} y={100} width={276} height={196} rx={14} fill="#FFFFFF" stroke={METAL} strokeWidth="3" />
        <text x={478} y={130} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">像鏡子一樣</text>
        <text x={478} y={148} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Like a mirror</text>
        {/* A small mirror with a ray bouncing off it. */}
        <rect x={548} y={168} width={14} height={80} rx={4} fill={SILVER} stroke={METAL} strokeWidth="2" />
        <path d="M552 176l6 10" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M396 186Q412 196 428 186T460 186T492 186T548 208" fill="none" stroke={HEAT} strokeWidth="4" strokeLinecap="round" />
        <path d="M548 208L470 238" fill="none" stroke={HEAT} strokeWidth="4" strokeDasharray="8 6" />
        <path d="M470 238l14-1-6 10z" fill={HEAT} />
        <text x={478} y={270} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">看不見的紅外線</text>
        <text x={478} y={286} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Invisible infrared</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
