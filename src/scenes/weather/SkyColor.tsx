import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// The sky over a child on a round Earth with its thin layer of air. `white-light` shines sunlight
// through a prism, which splits it into the rainbow's colours. `blue` follows a sunbeam into the air:
// at each bit of air the blue light bounces off in every direction, and red and yellow go on
// straight, so the whole sky looks blue. `sunset` turns the sky red and orange and puts the Sun on the
// horizon, where its light has to cross much more air than light from overhead. With reduced motion
// nothing flies out.

const RAINBOW = ['#E6261F', '#FF8A1F', '#FFD23F', '#4CB84C', '#2F8FDB', '#3B4FB8', '#8E4FC0']
/** Bits of air along the sunbeam, where blue light bounces off. */
const AIR = [[190, 128], [250, 160], [310, 192], [370, 224]]
const OUT = [0, 60, 120, 180, 240, 300]
/** The child stands on top of the round Earth. */
const KID = { x: 320, y: 318 }

export default function SkyColor({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const white = focus === 'white-light'
  const blue = focus === 'blue'
  const sunset = focus === 'sunset'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="陽光、藍色的天空和紅色的夕陽 Sunlight, a blue sky and a red sunset">
      <defs>
        <linearGradient id="sky-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3B3F8C" />
          <stop offset="0.5" stopColor="#E8603A" />
          <stop offset="0.8" stopColor="#FFB347" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="#4F9BE0" />
      <motion.rect width="640" height="420" fill="url(#sky-dusk)" animate={{ opacity: sunset ? 1 : 0 }} transition={{ duration: 0.8 }} />
      {/* The Sun: high in the sky by day, sinking behind the horizon at sunset. */}
      <motion.g animate={sunset ? { x: 512, y: 280 } : { x: 0, y: 0 }} transition={{ duration: 0.9, ease: 'easeInOut' }}>
        <circle cx="80" cy="70" r="54" fill={sunset ? '#FF7A2E' : '#FFE25A'} opacity="0.3" />
        <circle cx="80" cy="70" r="40" fill={sunset ? '#FF7A2E' : '#FFE25A'} />
      </motion.g>
      {/* The thin layer of air round the Earth, and the Earth itself. */}
      <circle cx="320" cy="1140" r="900" fill="#FFFFFF" opacity="0.16" />
      <circle cx="320" cy="1140" r="822" fill="#5E9A4A" />
      {/* A child looking up. */}
      <g>
        <circle cx={KID.x} cy={KID.y - 38} r="11" fill="#F2C39B" />
        <path d={`M${KID.x - 10} ${KID.y - 26}h20l4 22h-28z`} fill="#E8503A" />
        <path d={`M${KID.x - 6} ${KID.y - 4}v10M${KID.x + 6} ${KID.y - 4}v10`} stroke="#3A3F4A" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* white-light: a sunbeam through a prism splits into colours. */}
      <motion.g animate={{ opacity: white ? 1 : 0 }} transition={{ duration: 0.5 }}>
        <path d="M112 92L300 168" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <path d="M290 110l60 100h-120z" fill="#DDF3FF" stroke="#FFFFFF" strokeWidth="4" opacity="0.92" />
        {RAINBOW.map((c, i) => (
          <motion.path key={c} d={`M318 172L600 ${150 + i * 18}`} stroke={c} strokeWidth="9"
            initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: white ? 1 : 0 }} transition={{ duration: still ? 0 : 0.8, delay: still ? 0 : i * 0.06 }} />
        ))}
      </motion.g>
      {/* blue: blue light bounces off the bits of air in all directions; red and yellow go on. */}
      <motion.g animate={{ opacity: blue ? 1 : 0 }} transition={{ duration: 0.5 }}>
        <path d="M112 92L440 260" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.9" />
        <path d="M440 260L600 342" stroke="#FFF6D6" strokeWidth="8" strokeLinecap="round" opacity="0.9" />
        {AIR.map(([x, y], i) => (
          <g key={x}>
            {OUT.map((a) => (
              <motion.circle key={a} cx={x} cy={y} r="6" fill="#1F5FD0"
                animate={still || !blue ? { x: Math.cos((a * Math.PI) / 180) * 34, y: Math.sin((a * Math.PI) / 180) * 34, opacity: 0.9 }
                  : { x: [0, Math.cos((a * Math.PI) / 180) * 60], y: [0, Math.sin((a * Math.PI) / 180) * 60], opacity: [1, 0] }}
                transition={still || !blue ? { duration: 0 } : { duration: 1.4, delay: i * 0.3, repeat: Infinity, ease: 'easeOut' }} />
            ))}
            <circle cx={x} cy={y} r="7" fill="#FFFFFF" stroke="#3F5873" strokeWidth="2" />
          </g>
        ))}
      </motion.g>
      {/* sunset: from the horizon the light crosses much more air than from overhead. */}
      <motion.g animate={{ opacity: sunset ? 1 : 0 }} transition={{ duration: 0.6 }}>
        <path d={`M${KID.x} 236V${KID.y - 52}`} stroke="#FFFFFF" strokeWidth="6" strokeDasharray="10 8" strokeLinecap="round" />
        <path d={`M566 338L${KID.x + 18} ${KID.y - 36}`} stroke="#FFD08A" strokeWidth="8" strokeLinecap="round" />
        <text x="330" y="226" fontSize="15" fontWeight="800" fill="#FFFFFF">中午：空氣薄 Noon: little air</text>
      </motion.g>
      {white && <text x={320} y={400} textAnchor="middle" className="label">陽光有彩虹的顏色 Sunlight holds every colour</text>}
      {blue && <text x={320} y={400} textAnchor="middle" className="label">藍光被散射最多 Blue scatters most</text>}
      {sunset && <text x={320} y={400} textAnchor="middle" className="label">日落：穿過很多空氣 Sunset: through much more air</text>}
    </svg>
  )
}
