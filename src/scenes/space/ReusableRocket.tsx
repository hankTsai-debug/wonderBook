import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Rockets that come back, by the sea at dusk. `landing` brings a Falcon 9 first stage down onto a
// drone ship: grid fins out at the top, an engine burn to slow down, and four legs opening just before
// it touches. `reuse` shows the landed booster, sooty from many flights, with a flight counter, and the
// two fairing halves floating down under parachutes to a boat (the deeper fact, 大 only, where only they glow). `catch` shows the
// much bigger Super Heavy booster sliding sideways to its tower, where two "chopstick" arms close on
// it. Things move unless the device asks for reduced motion.

const LABELS: Record<string, string> = {
  landing: '打開腳，站著降落 Legs out, landing upright',
  reuse: '同一支火箭飛了 30 次以上 One booster, 30+ flights',
  catch: '筷子手臂接住火箭 Chopstick arms catch the booster',
}
const DEEPER_LABEL = '整流罩也撿回來再用 Fairings come back too'

const GLOW = '#FFB020'

/** A Falcon 9 first stage standing on its base at (0,0): 34 wide, 230 tall. Legs `late` open just
 * before touchdown, in step with the 6-second landing loop. */
function Booster({ legs, fins, sooty, glow, still }: { legs: boolean | 'late'; fins: boolean; sooty: boolean; glow: boolean; still: boolean }) {
  return (
    <g>
      <rect x="-17" y="-230" width="34" height="222" rx="5" fill={sooty ? '#D7D3CE' : '#F4F4F2'} stroke={glow ? GLOW : '#8A8F99'} strokeWidth={glow ? 5 : 2} />
      {sooty && <rect x="-17" y="-140" width="34" height="132" fill="#5A5048" opacity="0.45" />}
      <rect x="-17" y="-60" width="34" height="10" fill="#2E3440" />
      {/* Grid fins near the top. */}
      {fins && [-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 24} -214)`}>
          <rect x="-7" y="-7" width="14" height="14" fill="none" stroke="#4A4F59" strokeWidth="2" />
          <path d="M-7,0 H7 M0,-7 V7" stroke="#4A4F59" strokeWidth="2" />
        </g>
      ))}
      {/* Engines at the base, and the four landing legs (two show from the side). */}
      <rect x="-12" y="-8" width="24" height="8" fill="#4A4F59" />
      {[-1, 1].map((s) => (
        <motion.line key={s} x1={s * 15} y1="-40" stroke="#2E3440" strokeWidth="5" strokeLinecap="round"
          initial={{ x2: s * 17, y2: -6 }}
          animate={legs === 'late' && !still ? { x2: [s * 17, s * 17, s * 44, s * 44], y2: [-6, -6, 4, 4] } : legs ? { x2: s * 44, y2: 4 } : { x2: s * 17, y2: -6 }}
          transition={legs === 'late' && !still ? { duration: 6, repeat: Infinity, times: [0, 0.6, 0.72, 1] } : { duration: 0.5 }} />
      ))}
    </g>
  )
}

export default function ReusableRocket({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const landing = focus === 'landing'
  const reuse = focus === 'reuse'
  const catching = focus === 'catch'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="飛回來降落的火箭 Rockets that fly back and land">
      <defs>
        <linearGradient id="rr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24305E" />
          <stop offset="0.7" stopColor="#F2A65A" />
          <stop offset="1" stopColor="#FFD7A0" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#rr-sky)" />
      {/* The sea, and a strip of land with the launch tower on the left. */}
      <rect y="320" width="640" height="100" fill="#2F6F9F" />
      <path d="M0,320 L170,320 L150,340 L0,340 Z" fill="#B9A27E" />

      {/* The tower with its two chopstick arms. */}
      <g transform="translate(70 320)">
        <rect x="-16" y="-300" width="32" height="300" fill="#5A5F6A" />
        {[...Array(10)].map((_, i) => (
          <path key={i} d={`M-16,${-30 * i} L16,${-30 * i - 30} M16,${-30 * i} L-16,${-30 * i - 30}`} stroke="#3B3F48" strokeWidth="2" />
        ))}
        {[-1, 1].map((s) => (
          <motion.rect key={s} x="16" y={-246 + s * 22} width="110" height="10" rx="3" fill={catching ? '#9AA0AC' : '#7C828E'}
            stroke={catching ? GLOW : 'none'} strokeWidth="4"
            style={{ transformBox: 'fill-box', transformOrigin: '0% 50%' }}
            initial={{ rotate: catching && !still ? s * -18 : 0 }} animate={catching && !still ? { rotate: [s * -18, s * -18, 0, 0] } : { rotate: 0 }}
            transition={catching && !still ? { duration: 6, repeat: Infinity, times: [0, 0.55, 0.7, 1] } : { duration: 0.4 }} />
        ))}
      </g>

      {/* The drone ship at sea. */}
      <g transform="translate(450 322)">
        <rect x="-110" y="-6" width="220" height="20" rx="4" fill="#3B3F48" />
        <rect x="-100" y="-10" width="200" height="6" fill="#C9CDD4" />
        <circle cx="0" cy="-7" r="14" fill="none" stroke="#F4F4F2" strokeWidth="2" />
      </g>

      {/* landing: the booster comes down to the ship, burns its engine, and opens its legs. */}
      {landing && (
        <motion.g initial={{ y: still ? 0 : -260 }} animate={still ? { y: 0 } : { y: [-260, -60, 0, 0] }}
          transition={still ? { duration: 0 } : { duration: 6, repeat: Infinity, times: [0, 0.55, 0.8, 1], ease: 'easeOut' }}>
          <g transform="translate(450 312)">
            {!still && (
              <motion.path d="M-10,0 L0,46 L10,0 Z" fill="#FF8A3D"
                initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }}
                transition={{ duration: 6, repeat: Infinity, times: [0, 0.4, 0.75, 0.8, 1] }} />
            )}
            <Booster legs="late" fins sooty={false} glow still={still} />
          </g>
          <text x="500" y="110" fill="#FFFFFF" fontSize="15">格子翅膀 Grid fins</text>
          <path d="M496,106 L478,100" stroke="#FFFFFF" strokeWidth="2" />
        </motion.g>
      )}

      {/* reuse: the landed, sooty booster with its flight count, and the fairing halves on parachutes. */}
      {reuse && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <g transform="translate(450 312)">
            <Booster legs fins sooty glow={!deeper} still={still} />
          </g>
          <rect x="496" y="120" width="124" height="58" rx="12" fill="#FFF8EE" stroke="#2E3440" strokeWidth="3" />
          <text x="558" y="144" textAnchor="middle" fill="#2E3440" fontSize="14">飛了 Flights</text>
          <text x="558" y="170" textAnchor="middle" fill="#2A1A00" fontSize="22" fontWeight="900">30+</text>
          {/* The fairings and their boat belong to the deeper fact, so they show only then (大 Big). */}
          {deeper && (<>
          {[-1, 1].map((s) => (
            <motion.g key={s} initial={{ y: still ? 120 : -40 }} animate={still ? { y: 120 } : { y: [-40, 210] }}
              transition={still ? { duration: 0 } : { duration: 7, repeat: Infinity, delay: s > 0 ? 1 : 0, ease: 'linear' }}>
              <g transform={`translate(${290 + s * 40} 40)`}>
                <path d="M-22,0 Q0,-26 22,0 Z" fill="#FFFFFF" stroke="#C9CDD4" strokeWidth="2" />
                <path d="M-20,0 L-6,30 M20,0 L6,30" stroke="#C9CDD4" strokeWidth="1.5" />
                <path d={s < 0 ? 'M-6,30 Q-14,52 -6,66 L6,66 L6,30 Z' : 'M6,30 Q14,52 6,66 L-6,66 L-6,30 Z'} fill="#F4F4F2" stroke={GLOW} strokeWidth="3" />
              </g>
            </motion.g>
          ))}
          <text x="290" y="304" textAnchor="middle" fill="#FFFFFF" fontSize="15">整流罩 Fairing</text>
          {/* The boat that picks the fairing halves out of the sea. */}
          <path d="M250,330 L330,330 L320,344 L260,344 Z" fill="#E86A3A" />
          <rect x="278" y="318" width="24" height="12" fill="#F4F4F2" />
          </>)}
        </motion.g>
      )}

      {/* catch: Super Heavy, much bigger and with no legs, slides sideways into the chopstick arms. */}
      {catching && (
        <motion.g initial={{ x: still ? 0 : 230, y: still ? 0 : -120 }}
          animate={still ? { x: 0, y: 0 } : { x: [230, 230, 0, 0], y: [-120, 0, 0, 0] }}
          transition={still ? { duration: 0 } : { duration: 6, repeat: Infinity, times: [0, 0.35, 0.55, 1], ease: 'easeInOut' }}>
          <g transform="translate(185 0)">
            <rect x="-26" y="30" width="52" height="250" rx="6" fill="#C9CDD4" stroke={GLOW} strokeWidth="5" />
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${s * 34} 52)`}>
                <rect x="-8" y="-8" width="16" height="16" fill="none" stroke="#4A4F59" strokeWidth="2" />
                <path d="M-8,0 H8 M0,-8 V8" stroke="#4A4F59" strokeWidth="2" />
              </g>
            ))}
            <rect x="-22" y="276" width="44" height="10" fill="#4A4F59" />
            <text x="34" y="24" fill="#FFFFFF" fontSize="15">超重型推進器 Super Heavy</text>
          </g>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
