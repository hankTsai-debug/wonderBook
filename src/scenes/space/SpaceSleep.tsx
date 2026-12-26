import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Bedtime on the space station. A sleep station (a small room the size of a phone booth) stands on
// the left with an astronaut asleep in a sleeping bag tied to its wall; a second sleeping bag is tied
// to the ceiling. `bag` makes the straps glow and shows that there is no up or down, `room` lights the
// small room's lamp, laptop and air vent (with air blowing past the face), and `sunrise` makes the Sun
// rise again and again in the window while the astronaut wears an eye mask. The sleepers breathe and
// the Zs float unless the device asks for reduced motion.

const LABELS: Record<string, string> = {
  bag: '睡袋綁在牆上 A sleeping bag tied to the wall',
  room: '小小的睡覺房間 A tiny bedroom',
  sunrise: '每 90 分鐘一次日出 A sunrise every 90 minutes',
}

/** A sleeping bag with a face, standing up (its head at the top), centred on 0,0. */
function Bag({ mask, glow }: { mask: boolean; glow: boolean }) {
  return (
    <g>
      <rect x="-34" y="-96" width="68" height="196" rx="30" fill="#3D7A2E" />
      <rect x="-26" y="-40" width="52" height="132" rx="22" fill="#4E9A3B" />
      <circle cx="0" cy="-62" r="24" fill="#F2C9A0" />
      <path d="M-24,-66 Q-22,-90 0,-90 Q22,-90 24,-66 Q14,-78 0,-78 Q-14,-78 -24,-66 Z" fill="#5A3A20" />
      {mask ? (
        <rect x="-22" y="-70" width="44" height="13" rx="6" fill="#5B4BB0" />
      ) : (
        <>
          <path d="M-12,-62 q5,4 10,0" stroke="#2A1A00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M3,-62 q5,4 10,0" stroke="#2A1A00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      )}
      <path d="M-6,-48 q6,4 12,0" stroke="#2A1A00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Straps tie the bag to the wall behind it. */}
      {[-20, 40].map((y) => (
        <rect key={y} x="-42" y={y} width="84" height="10" rx="4" fill={glow ? '#FFB020' : '#8A93A8'} />
      ))}
    </g>
  )
}

export default function SpaceSleep({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const }
  const bag = focus === 'bag'
  const room = focus === 'room'
  const sunrise = focus === 'sunrise'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太空站裡睡在睡袋裡的太空人 An astronaut asleep in a sleeping bag on the space station">
      {/* The module: a rounded room with wall panels. */}
      <rect width="640" height="420" fill="#AEB8C8" />
      <rect x="16" y="16" width="608" height="352" rx="40" fill="#DDE3EC" />
      {[330, 440].map((x) => <line key={x} x1={x} y1="16" x2={x} y2="368" stroke="#C7CFDB" strokeWidth="3" />)}

      {/* The sleep station: a small room with a lamp, a laptop and an air vent. */}
      <rect x="40" y="40" width="210" height="312" rx="16" fill="#C9D2E0" stroke={room ? '#FFB020' : '#9AA4B5'} strokeWidth={room ? 7 : 4} />
      <rect x="54" y="54" width="182" height="284" rx="10" fill="#E9EDF3" />
      <motion.circle cx="80" cy="80" r="12" animate={{ fill: room ? '#FFE08A' : '#B5BDCB' }} transition={{ duration: 0.5 }} />
      <rect x="180" y="250" width="44" height="30" rx="4" fill="#3F4A5E" />
      <rect x="184" y="254" width="36" height="20" rx="2" fill={room ? '#7FC8FF' : '#5F6B80'} />
      <rect x="180" y="68" width="44" height="26" rx="4" fill="#9AA4B5" />
      {[74, 80, 86].map((y) => <line key={y} x1="184" y1={y} x2="220" y2={y} stroke="#6C7A99" strokeWidth="2" />)}
      {room && (
        <g>
          {/* Air from the vent blows past the sleeper's face, so breathed-out air does not stay there. */}
          {[0, 1, 2].map((i) => (
            <motion.path key={i} d={`M176,${86 + i * 10} q-20,10 -40,4`} stroke="#2F7FD8" strokeWidth="4" fill="none" strokeLinecap="round"
              animate={still ? { opacity: 0.9 } : { opacity: [0, 1, 0], x: [6, -10, -24] }} transition={loop(1.6, i * 0.3)} />
          ))}
          <text x="145" y="330" textAnchor="middle" fill="#3F4A5E" fontSize="15">電話亭大小 Phone-booth size</text>
        </g>
      )}

      <g transform="translate(140 196)">
        <motion.g animate={still ? { scale: 1 } : { scale: [1, 1.03, 1] }} transition={loop(3.2)}>
          <Bag mask={sunrise} glow={bag} />
        </motion.g>
      </g>
      {!still && [0, 1, 2].map((i) => (
        <motion.text key={i} x="182" y="120" fill="#5B4BB0" fontSize={18 + i * 4} fontWeight="900"
          animate={{ opacity: [0, 1, 0], x: [0, 14, 28], y: [0, -20, -40] }} transition={loop(3, i * 1)}>Z</motion.text>
      ))}

      {/* A second sleeper, tied to the ceiling: in space, that is just as comfy. */}
      <g transform="translate(560 96) rotate(90)">
        <g transform="scale(0.55)"><Bag mask={false} glow={bag} /></g>
      </g>
      {bag && (
        <g>
          <circle cx="385" cy="110" r="46" fill="#FFFFFF" stroke="#5B4BB0" strokeWidth="4" />
          <path d="M385,80 L385,140 M373,92 L385,80 L397,92 M373,128 L385,140 L397,128" stroke="#5B4BB0" strokeWidth="5" fill="none" strokeLinecap="round" />
          <line x1="349" y1="146" x2="421" y2="74" stroke="#D93A2B" strokeWidth="6" strokeLinecap="round" />
          <text x="385" y="176" textAnchor="middle" fill="#3F4A5E" fontSize="15">沒有上下 No up or down</text>
        </g>
      )}

      {/* The window: in a sunrise, the Sun comes up over Earth again and again. */}
      <circle cx="520" cy="260" r="70" fill="#0B1233" stroke="#9AA4B5" strokeWidth="10" />
      <clipPath id="sleep-window"><circle cx="520" cy="260" r="64" /></clipPath>
      <g clipPath="url(#sleep-window)">
        <motion.circle cx="520" r="22" fill="#FFB020"
          initial={{ cy: 330 }}
          animate={sunrise ? (still ? { cy: 262 } : { cy: [330, 250, 330] }) : { cy: 330 }}
          transition={sunrise && !still ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }} />
        <ellipse cx="520" cy="350" rx="110" ry="60" fill="#2F7FD8" />
        <ellipse cx="490" cy="300" rx="22" ry="7" fill="#4DB36A" />
      </g>
      {sunrise && <text x="520" y="356" textAnchor="middle" fill="#3F4A5E" fontSize="15">一天 16 次 16 a day</text>}

      {label && <Label text={label} />}
    </svg>
  )
}
