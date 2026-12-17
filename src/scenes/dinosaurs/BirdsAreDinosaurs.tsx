import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A big two-legged dinosaur, a small feathered dinosaur and a pigeon in a row. `family` draws a
// line that joins the big dinosaur to the pigeon, `feathers` fluffs up the small dinosaur's
// feathers, and `smaller` shows arrows from big to small to bird.

export default function BirdsAreDinosaurs({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const move = still ? { duration: 0 } : { type: 'spring' as const, stiffness: 120, damping: 14 }
  const family = focus === 'family'
  const feathers = focus === 'feathers'
  const smaller = focus === 'smaller'
  const pulse = (i: number) =>
    smaller && !still
      ? { animate: { scale: [1, 1.1, 1] }, transition: { duration: 0.8, delay: i * 0.6, repeat: Infinity, repeatDelay: 1.2 } }
      : { animate: { scale: 1 }, transition: { duration: 0 } }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="大恐龍、有羽毛的小恐龍和鴿子 A big dinosaur, a small feathered dinosaur and a pigeon">
      <rect width="640" height="420" fill="#CFE9F7" />
      <path d="M0 300c120-30 260-30 380-10s180 10 260-10v140H0z" fill="#B5D98F" />
      <rect y="340" width="640" height="80" fill="#8DBE5E" />
      {/* the big theropod */}
      <motion.g {...pulse(0)}>
        <path d="M30 230c40 0 70 4 90 10l-6 30c-30-10-60-22-84-40z" fill="#6A6FC2" />
        <ellipse cx="140" cy="258" rx="62" ry="38" fill="#6A6FC2" />
        <path d="M180 240c10-20 16-34 22-46l26 20c-8 14-20 26-36 36z" fill="#6A6FC2" />
        <path d="M196 190c10-14 50-14 64-2c6 6 4 16-4 18l-50 6c-12-2-16-14-10-22z" fill="#6A6FC2" />
        <circle cx="222" cy="190" r="5" fill="#1C1C3A" />
        <circle cx="224" cy="188" r="1.6" fill="#FFFFFF" />
        <path d="M120 284v52h20v-52zM152 284v52h20v-52z" fill="#565BAA" />
        <path d="M190 252l12 8" stroke="#565BAA" strokeWidth="6" strokeLinecap="round" />
      </motion.g>
      {/* the small feathered dinosaur */}
      <motion.g animate={feathers && !still ? { y: [0, -10, 0] } : { y: 0 }}
        transition={feathers && !still ? { duration: 0.9, repeat: Infinity, repeatDelay: 0.6 } : { duration: 0 }}>
        <motion.g {...pulse(1)}>
          <motion.g animate={{ opacity: feathers ? 1 : 0.35, scale: feathers ? 1.2 : 1 }} transition={move}>
            <path d="M268 296l-30-14l6 12l-16 0l14 10l-12 6z" fill="#3FA0A0" />
            <path d="M330 300l16 20l-22-4z" fill="#3FA0A0" />
            <path d="M312 270l-6-16l12 8l2-14l8 14z" fill="#E94F64" />
          </motion.g>
          <path d="M260 298c20-4 34-6 50-4l-4 18c-18-2-32-6-46-14z" fill="#E0803A" />
          <ellipse cx="320" cy="300" rx="30" ry="20" fill="#E0803A" />
          <path d="M338 290c6-10 10-18 14-24l14 10c-6 8-12 14-20 20z" fill="#E0803A" />
          <path d="M350 264c6-8 28-8 36 0c4 4 2 10-4 10l-28 2c-6-2-8-8-4-12z" fill="#E0803A" />
          <circle cx="364" cy="266" r="3.5" fill="#2B1A0C" />
          <path d="M312 318v22h8v-22zM326 318v22h8v-22z" fill="#B8632A" />
        </motion.g>
      </motion.g>
      {/* the pigeon */}
      <motion.g {...pulse(2)}>
        <path d="M470 312l-34 8l34 6z" fill="#5E6B80" />
        <ellipse cx="510" cy="312" rx="40" ry="24" fill="#8C9BB0" />
        <path d="M486 306c10 10 30 14 44 8c-10 14-34 14-44-8z" fill="#6F7E95" />
        <motion.g animate={still ? { x: 0 } : { x: [0, 6, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}>
          <path d="M532 300c2-14 6-24 12-30l16 6c-2 10-6 18-12 26z" fill="#4E9C7A" />
          <circle cx="556" cy="270" r="14" fill="#8C9BB0" />
          <path d="M568 268l14 4l-14 4z" fill="#3A3A3A" />
          <circle cx="558" cy="266" r="3" fill="#E9702A" />
        </motion.g>
        <path d="M502 334v8M518 334v8" stroke="#E36A7A" strokeWidth="4" strokeLinecap="round" />
      </motion.g>
      {family && (
        <motion.path d="M228 172C300 60 460 60 554 248" stroke="#2B5A8A" strokeWidth="6" strokeDasharray="10 12" strokeLinecap="round" fill="none"
          initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: still ? 0 : 1.2 }} />
      )}
      {smaller && [[246, 250], [392, 300]].map(([x, y]) => (
        <motion.path key={x} d={`M${x} ${y}h30m-10-10l10 10l-10 10`} stroke="#2B5A8A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}
      {family && <text x="320" y="40" textAnchor="middle" className="label dark">親戚 Relatives</text>}
      {feathers && <text x="320" y="40" textAnchor="middle" className="label dark">羽毛 Feathers</text>}
      {smaller && <text x="320" y="40" textAnchor="middle" className="label dark">越變越小 Getting smaller</text>}
    </svg>
  )
}
