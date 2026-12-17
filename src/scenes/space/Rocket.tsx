import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// One rocket in three places. `push` stands it on a launch pad: gas goes down, a big arrow pushes it
// up, and a balloon beside it does the same. `oxygen` flies it in dark space, cut open to show its
// oxygen tank and fuel tank, and lets the empty bottom stage fall away. `satellite` opens its nose
// above Earth so a satellite floats out, with a dot for Taiwan. No flames: the gas is white puffs.

const EARTH = { x: 320, y: 980, r: 700 }
const LAND = [[-40, 15], [10, 10], [70, 18], [130, 12], [190, 16], [250, 11], [310, 14]]
const STARS = [[40, 40], [600, 60], [90, 200], [560, 220], [250, 30], [470, 120], [520, 320], [60, 330]]
const TAIWAN = { x: 440, y: 304 }
// Where the rocket stands for each fact. Its own drawing starts at the nose tip (0, 0).
const PLACE: Record<string, { x: number; y: number }> = {
  push: { x: 320, y: 72 },
  oxygen: { x: 230, y: 64 },
  satellite: { x: 150, y: 90 },
}
const LABELS: Record<string, string> = {
  push: '氣體往下，火箭往上 Gas down, rocket up',
  oxygen: '火箭自己帶氧氣 A rocket brings its own oxygen',
  satellite: '火箭把衛星送上太空 Rockets carry satellites',
}

export default function Rocket({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const push = focus === 'push'
  const oxygen = focus === 'oxygen'
  const satellite = focus === 'satellite'
  const ease = { duration: still ? 0 : 0.8 }
  const bob = (on: boolean, size: number) => ({
    animate: on && !still ? { y: [0, -size, 0] } : { y: 0 },
    transition: on && !still ? { duration: 2, repeat: Infinity, ease: 'easeInOut' as const } : ease,
  })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="發射台上的火箭、太空裡的火箭和衛星 A rocket on a launch pad, in space, and letting out a satellite">
      <motion.rect width="640" height="420" initial={false}
        animate={{ fill: push ? '#9FD3F5' : '#0B1233' }} transition={ease} />
      <motion.g initial={false} animate={{ opacity: push ? 0 : 1 }} transition={ease}>
        {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}
      </motion.g>

      {/* Earth, seen from space, with a dot for Taiwan. No borders. */}
      <motion.g initial={false} animate={{ opacity: satellite ? 1 : 0, y: satellite ? 0 : 80 }} transition={ease}>
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r + 14} fill="#7FC8FF" opacity="0.35" />
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} fill="#2F7FD8" />
        {LAND.map(([deg, size]) => {
          const a = ((deg - 90) * Math.PI) / 180
          return <ellipse key={deg} cx={EARTH.x + Math.cos(a) * (EARTH.r - 60)} cy={EARTH.y + Math.sin(a) * (EARTH.r - 60)}
            rx={size * 4} ry={size * 2} fill="#4DB36A" />
        })}
        <circle cx={TAIWAN.x} cy={TAIWAN.y} r="8" fill="#4DB36A" stroke="#FFE08A" strokeWidth="4" />
        <text x={TAIWAN.x + 16} y={TAIWAN.y + 26} fontSize="17" fontWeight="900" fill="#FFFFFF">台灣 Taiwan</text>
      </motion.g>

      {/* The launch pad and the ground. */}
      <motion.g initial={false} animate={{ opacity: push ? 1 : 0, y: push ? 0 : 60 }} transition={ease}>
        <rect y="356" width="640" height="64" fill="#6FB35A" />
        <rect x="236" y="344" width="168" height="14" rx="4" fill="#8A93A8" />
      </motion.g>

      {/* The balloon: air goes out of the bottom, so it goes up. */}
      {push && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={ease}>
          <motion.g {...bob(true, 14)}>
            <ellipse cx="120" cy="184" rx="40" ry="50" fill="#E8503A" />
            <ellipse cx="106" cy="166" rx="9" ry="16" fill="#FFFFFF" opacity="0.35" />
            <path d="M112 232h16l-8 10z" fill="#C23A28" />
          </motion.g>
          {[[120, 262, 9], [110, 282, 7], [130, 298, 6]].map(([x, y, r], i) => (
            <motion.circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" initial={false}
              animate={still ? { opacity: 0.9 } : { opacity: [0, 0.9, 0], y: [0, 14] }}
              transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity, delay: i * 0.3 }} />
          ))}
          <path d="M58 240V150" stroke="#2457C5" strokeWidth="6" strokeLinecap="round" />
          <path d="M46 162l12-16l12 16" stroke="#2457C5" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="120" y="334" textAnchor="middle" fontSize="17" fontWeight="900" fill="#4a2f00">氣球 Balloon</text>
        </motion.g>
      )}

      {/* Gas pushed down out of the rocket, and the push it gives back. */}
      {push && (
        <g>
          {[[270, 352, 20], [370, 352, 20], [242, 370, 16], [398, 370, 16], [320, 366, 24]].map(([x, y, r], i) => (
            <motion.circle key={i} cx={x} cy={y} r={r} fill="#F2F4F7" initial={false}
              animate={still ? { scale: 1 } : { scale: [0.8, 1.15, 0.8] }}
              transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity, delay: i * 0.2 }} />
          ))}
          {[296, 320, 344].map((x, i) => (
            <motion.g key={x} initial={false}
              animate={still ? { y: 0 } : { y: [0, 10, 0] }}
              transition={still ? { duration: 0 } : { duration: 1, repeat: Infinity, delay: i * 0.15 }}>
              <path d={`M${x} 352V388`} stroke="#2457C5" strokeWidth="5" strokeLinecap="round" />
              <path d={`M${x - 8} 380l8 10l8-10`} stroke="#2457C5" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>
          ))}
          <text x="420" y="406" fontSize="17" fontWeight="900" fill="#FFFFFF">氣體 Gas</text>
          <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ ...ease, delay: still ? 0 : 0.3 }}>
            <path d="M440 300V130" stroke="#FFB020" strokeWidth="12" strokeLinecap="round" />
            <path d="M418 154l22-30l22 30z" fill="#FFB020" stroke="#FFB020" strokeWidth="6" strokeLinejoin="round" />
            <text x="464" y="220" fontSize="17" fontWeight="900" fill="#4a2f00">往上推 Push up</text>
          </motion.g>
        </g>
      )}

      {/* The rocket. */}
      <motion.g initial={false} animate={PLACE[focus] ?? PLACE.push} transition={ease}>
        <motion.g {...bob(push || oxygen, 8)}>
          {/* The bottom stage, with fins. In space it falls away once it is empty. */}
          <motion.g initial={false}
            animate={oxygen ? { x: -24, y: 66, rotate: -14, opacity: 0.55 } : satellite ? { x: 0, y: 160, rotate: 0, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
            transition={oxygen && !still ? { duration: 1.4, delay: 0.6 } : ease}>
            <path d="M-32 220L-58 262L-32 254z" fill="#E8503A" />
            <path d="M32 220L58 262L32 254z" fill="#E8503A" />
            <rect x="-32" y="172" width="64" height="88" fill="#F4F6FA" stroke="#B8C0CE" strokeWidth="2" />
            <path d="M-18 260h36l6 12h-48z" fill="#6C7A99" />
            <rect x="-32" y="200" width="64" height="10" fill="#2457C5" />
          </motion.g>
          {oxygen && (
            <motion.text x="44" y="300" fontSize="17" fontWeight="900" fill="#FFFFFF"
              initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6, delay: still ? 0 : 1.6 }}>
              空的一節 Empty stage
            </motion.text>
          )}
          {/* The top stage. */}
          <path d="M-16 170h32l4 8h-40z" fill="#6C7A99" />
          <rect x="-32" y="70" width="64" height="102" fill="#FFFFFF" stroke="#B8C0CE" strokeWidth="2" />
          <circle cx="0" cy="96" r="10" fill="#7FC8FF" stroke="#B8C0CE" strokeWidth="3" />
          {/* Cut open to show the two tanks. */}
          <motion.g initial={false} animate={{ opacity: oxygen ? 1 : 0 }} transition={ease}>
            <rect x="-28" y="74" width="56" height="94" fill="#3A4566" />
            <rect x="-22" y="80" width="44" height="38" rx="12" fill="#7FC8FF" />
            <rect x="-22" y="124" width="44" height="38" rx="12" fill="#F5C542" />
            <path d="M28 99H64M28 143H64" stroke="#FFFFFF" strokeWidth="2" />
            {oxygen && (
              <g fontSize="17" fontWeight="900" fill="#FFFFFF">
                <text x="70" y="105">氧氣 Oxygen</text>
                <text x="70" y="149">燃料 Fuel</text>
              </g>
            )}
          </motion.g>
          {/* The nose. Its two halves open to let the satellite out. */}
          <motion.path d="M0 0C-14 18-32 44-32 70H0z" fill="#E8503A" initial={false}
            style={{ originX: 0, originY: 1 }}
            animate={{ rotate: satellite ? -35 : 0 }} transition={{ ...ease, delay: satellite && !still ? 0.6 : 0 }} />
          <motion.path d="M0 0C14 18 32 44 32 70H0z" fill="#C23A28" initial={false}
            style={{ originX: 1, originY: 1 }}
            animate={{ rotate: satellite ? 35 : 0 }} transition={{ ...ease, delay: satellite && !still ? 0.6 : 0 }} />
        </motion.g>
      </motion.g>

      {/* The satellite floats out of the open nose. */}
      {satellite && (
        <motion.g initial={still ? { x: 0, y: 0, opacity: 1 } : { x: -220, y: 10, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: still ? 0 : 1.6, delay: still ? 0 : 1 }}>
          <motion.g {...bob(true, 8)}>
            <line x1="370" y1="140" x2="370" y2="118" stroke="#C9CED8" strokeWidth="3" />
            <circle cx="370" cy="116" r="5" fill="#C9CED8" />
            <rect x="314" y="148" width="40" height="22" rx="2" fill="#2B4C8C" stroke="#8A93A8" strokeWidth="2" />
            <rect x="386" y="148" width="40" height="22" rx="2" fill="#2B4C8C" stroke="#8A93A8" strokeWidth="2" />
            <rect x="354" y="140" width="32" height="38" rx="4" fill="#F5C542" stroke="#C99A1E" strokeWidth="2" />
            <text x="370" y="208" textAnchor="middle" fontSize="16" fontWeight="900" fill="#FFFFFF">衛星 Satellite</text>
          </motion.g>
        </motion.g>
      )}

      {LABELS[focus] && (
        <text x="320" y="40" textAnchor="middle" className={push ? 'label dark' : 'label'}>{LABELS[focus]}</text>
      )}
    </svg>
  )
}
