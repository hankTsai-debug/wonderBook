import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Washing up on the space station. An astronaut floats in front of the hygiene corner, with a foot
// hold on the floor and a wall of bags: a water bag with a straw, toothpaste, shampoo and a towel.
// `teeth` floats a ball of water from the straw while the toothbrush scrubs, beside a sink that is
// crossed out; `hair` puts foam on the head and a towel on top, while loose hairs drift away;
// `shower` crosses out a shower head and moves a wet cloth up and down the arm. The water ball
// wobbles and things move unless the device asks for reduced motion.

const LABELS: Record<string, string> = {
  teeth: '刷完牙，把牙膏吞下去 Swallow the toothpaste',
  hair: '不用沖水的洗髮精 Shampoo with no rinsing',
  shower: '沒有淋浴，用濕毛巾擦 No shower: a wet cloth',
}

/** A round "no" sign: a red ring with a slash, centred on 0,0. */
function No() {
  return (
    <g>
      <circle r="46" fill="none" stroke="#D93A2B" strokeWidth="8" />
      <line x1="-32" y1="32" x2="32" y2="-32" stroke="#D93A2B" strokeWidth="8" strokeLinecap="round" />
    </g>
  )
}

export default function SpaceClean({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const }
  const teeth = focus === 'teeth'
  const hair = focus === 'hair'
  const shower = focus === 'shower'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太空站裡刷牙、洗頭、擦身體的太空人 An astronaut brushing teeth, washing hair and washing with a cloth on the space station">
      {/* The module: a rounded room with wall panels. */}
      <rect width="640" height="420" fill="#AEB8C8" />
      <rect x="16" y="16" width="608" height="352" rx="40" fill="#DDE3EC" />
      {[180, 460].map((x) => <line key={x} x1={x} y1="16" x2={x} y2="368" stroke="#C7CFDB" strokeWidth="3" />)}

      {/* The hygiene corner: a wall panel with a water bag, toothpaste, shampoo and a towel. */}
      <rect x="470" y="50" width="130" height="250" rx="14" fill="#C9D2E0" stroke="#9AA4B5" strokeWidth="4" />
      <rect x="490" y="66" width="40" height="58" rx="10" fill="#BFE3FF" stroke="#2F7FD8" strokeWidth="3" />
      <text x="510" y="100" textAnchor="middle" fill="#2F7FD8" fontSize="13" fontWeight="900">水</text>
      <rect x="546" y="72" width="38" height="14" rx="5" fill="#FFFFFF" stroke="#5F6B80" strokeWidth="2" />
      <rect x="546" y="94" width="38" height="14" rx="5" fill="#4DB36A" />
      <rect x="490" y="140" width="34" height="56" rx="8" fill={hair ? '#FFB020' : '#9B7FD8'} />
      <text x="507" y="214" textAnchor="middle" fill="#3F4A5E" fontSize="12">洗髮精</text>
      <rect x="540" y="136" width="46" height="74" rx="6" fill={shower ? '#FFB020' : '#7FC8FF'} />
      <text x="563" y="228" textAnchor="middle" fill="#3F4A5E" fontSize="12">毛巾</text>
      <path d="M490,250 L580,250" stroke="#8A93A8" strokeWidth="8" strokeLinecap="round" />

      {/* The astronaut, feet in a foot hold on the floor. */}
      <path d="M248,346 q32,-26 64,0" stroke="#8A93A8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="252" y="290" width="22" height="62" rx="10" fill="#3F5873" />
      <rect x="286" y="290" width="22" height="62" rx="10" fill="#3F5873" />
      <rect x="240" y="186" width="80" height="116" rx="26" fill="#2457C5" />
      {/* The left arm hangs; the right arm reaches up to the face. */}
      <path d="M246,206 Q210,240 222,286" stroke="#2457C5" strokeWidth="22" strokeLinecap="round" fill="none" />
      <circle cx="222" cy="290" r="12" fill="#F2C9A0" />
      <path d="M314,206 Q360,200 352,160" stroke="#2457C5" strokeWidth="22" strokeLinecap="round" fill="none" />
      <circle cx="350" cy="152" r="12" fill="#F2C9A0" />
      <circle cx="280" cy="138" r="42" fill="#F2C9A0" />
      {/* Hair that floats up a little: there is no down to fall to. */}
      <path d="M240,130 Q236,86 280,88 Q326,86 320,130 Q306,104 280,104 Q254,104 240,130 Z" fill="#5A3A20" />
      <circle cx="266" cy="136" r="4" fill="#2A1A00" />
      <circle cx="296" cy="136" r="4" fill="#2A1A00" />

      {teeth && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* A sink, crossed out: water would float out of it. */}
          <g transform="translate(100 110)">
            <path d="M-34,-6 L34,-6 L24,22 L-24,22 Z" fill="#F2F5F8" stroke="#8A93A8" strokeWidth="4" />
            <path d="M0,-6 L0,-26 L16,-26" stroke="#8A93A8" strokeWidth="5" fill="none" />
            <No />
          </g>
          <text x="100" y="184" textAnchor="middle" fill="#3F4A5E" fontSize="15">沒有洗手臺 No sink</text>
          {/* The straw from the water bag, and a ball of water that wobbles in the air. */}
          <path d="M490,110 Q440,120 420,104" stroke="#2F7FD8" strokeWidth="4" fill="none" />
          <motion.ellipse cx="398" cy="100" fill="#7FC8FF" stroke="#2F7FD8" strokeWidth="3" opacity="0.9"
            initial={{ rx: 18, ry: 18 }} animate={still ? { rx: 18, ry: 18 } : { rx: [18, 21, 16, 18], ry: [18, 15, 20, 18] }} transition={loop(1.6)} />
          <circle cx="392" cy="94" r="4" fill="#FFFFFF" opacity="0.8" />
          <text x="398" y="66" textAnchor="middle" fill="#3F4A5E" fontSize="15">水球 Water ball</text>
          {/* The toothbrush scrubs at the mouth. */}
          <motion.g initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -8, 0, -8, 0] }} transition={loop(1)}>
            <rect x="290" y="160" width="62" height="8" rx="4" fill="#4DB36A" />
            <rect x="284" y="154" width="14" height="10" rx="3" fill="#FFFFFF" stroke="#8A93A8" strokeWidth="2" />
          </motion.g>
          {/* Toothpaste foam, swallowed. */}
          <circle cx="276" cy="164" r="5" fill="#FFFFFF" stroke="#C7CFDB" strokeWidth="2" />
        </motion.g>
      )}
      {!teeth && <path d="M268,158 q12,8 24,0" stroke="#2A1A00" strokeWidth="3" fill="none" strokeLinecap="round" />}

      {hair && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Shampoo foam on the head, under a towel. */}
          {[[252, 98], [272, 88], [294, 90], [312, 102], [282, 80]].map(([x, y], i) => (
            <motion.circle key={i} cx={x} cy={y} fill="#FFFFFF" stroke="#C7CFDB" strokeWidth="2"
              initial={{ r: 9 }} animate={still ? { r: 9 } : { r: [8, 11, 8] }} transition={loop(1.4, i * 0.2)} />
          ))}
          <path d="M236,108 Q240,64 282,64 Q326,64 328,108 L318,100 Q300,78 282,78 Q262,78 246,100 Z" fill="#7FC8FF" stroke="#2F7FD8" strokeWidth="3" />
          {/* Loose hairs drift off towards the nose and the eyes of whoever is near. */}
          {[0, 1, 2].map((i) => (
            <motion.path key={i} d="M0,0 q6,-6 12,0 q6,6 12,0" stroke="#5A3A20" strokeWidth="2.5" fill="none" strokeLinecap="round"
              initial={{ x: 330, y: 90 + i * 16, opacity: 1 }}
              animate={still ? { x: 380 + i * 20, y: 70 + i * 24, opacity: 1 } : { x: [330, 420 + i * 10], y: [90 + i * 16, 60 + i * 30], opacity: [1, 1, 0] }}
              transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, delay: i * 0.9, ease: 'linear' }} />
          ))}
          <text x="100" y="110" textAnchor="middle" fill="#3F4A5E" fontSize="15">不用沖水</text>
          <text x="100" y="132" textAnchor="middle" fill="#3F4A5E" fontSize="15">No rinsing</text>
          <text x="410" y="200" textAnchor="middle" fill="#3F4A5E" fontSize="15">頭髮會飄走</text>
          <text x="410" y="220" textAnchor="middle" fill="#3F4A5E" fontSize="15">Hairs float off</text>
        </motion.g>
      )}

      {shower && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* A shower head, crossed out: water does not fall in space. */}
          <g transform="translate(100 110)">
            <path d="M-20,-30 L-20,-14 L-34,0 L34,0 L20,-14 L20,-30" fill="#C9CED8" stroke="#8A93A8" strokeWidth="4" />
            {[-20, 0, 20].map((x) => <line key={x} x1={x} y1="8" x2={x} y2="24" stroke="#7FC8FF" strokeWidth="4" strokeLinecap="round" />)}
            <No />
          </g>
          <text x="100" y="184" textAnchor="middle" fill="#3F4A5E" fontSize="15">沒有淋浴 No shower</text>
          {/* A wet cloth wipes up and down the left arm. */}
          <motion.g initial={{ y: 0 }} animate={still ? { y: 0 } : { y: [0, 50, 0] }} transition={loop(1.8)}>
            <rect x="196" y="214" width="34" height="26" rx="5" fill="#7FC8FF" stroke="#2F7FD8" strokeWidth="3" />
            <circle cx="234" cy="246" r="4" fill="#7FC8FF" />
          </motion.g>
          <text x="400" y="230" textAnchor="middle" fill="#3F4A5E" fontSize="15">免沖的清潔液</text>
          <text x="400" y="250" textAnchor="middle" fill="#3F4A5E" fontSize="15">No-rinse soap</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
