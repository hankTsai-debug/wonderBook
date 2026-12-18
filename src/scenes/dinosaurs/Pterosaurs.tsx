import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A pterosaur flies over a long-necked dinosaur that eats plants. `not-dino` tags the two as
// different groups, `big` spreads the wings wide with an 11 m arrow and shows a standing
// Quetzalcoatlus next to a giraffe, and `first` flaps the skin wings and lights the long wing finger.

const LEFT_WING = 'M-15 2L-65 -18L-105 -10L-190 25Q-100 32-24 22z'
const RIGHT_WING = 'M15 2L65 -18L105 -10L190 25Q100 32 24 22z'

function Tag({ x, y, text }: { x: number; y: number; text: string }) {
  const w = [...text].reduce((n, ch) => n + (/[　-鿿]/.test(ch) ? 17 : 9.5), 24)
  return (
    <g>
      <rect x={x - w / 2} y={y - 21} width={w} height={30} rx={15} fill="#FFFFFF" opacity={0.92} />
      <text x={x} y={y} textAnchor="middle" className="label dark">{text}</text>
    </g>
  )
}

export default function Pterosaurs({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const notDino = focus === 'not-dino'
  const big = focus === 'big'
  const first = focus === 'first'
  const spring = still ? { duration: 0 } : { type: 'spring' as const, stiffness: 110, damping: 14 }
  const flap = first && !still
  const wing = (originX: number) => ({
    initial: false,
    animate: flap ? { scaleY: [1, 0.45, 1] } : { scaleY: 1 },
    transition: flap ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' as const } : { duration: 0 },
    style: { originX, originY: 0.35 },
  })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一隻翼龍飛過吃植物的恐龍上空 A pterosaur flying over a plant-eating dinosaur">
      <rect width="640" height="420" fill="#CFE9F7" />
      <path d="M0 300c120-30 260-30 380-10s180 10 260-10v140H0z" fill="#B5D98F" />
      <rect y="340" width="640" height="80" fill="#8DBE5E" />
      {/* the long-necked plant-eating dinosaur */}
      <motion.g initial={false} animate={{ scale: notDino && !still ? 1.06 : 1 }} transition={spring} style={{ originX: 0.5, originY: 1 }}>
        <path d="M20 312c30-4 50-10 70-12l4 20c-28 2-52 0-74-8z" fill="#7C9A4E" />
        <ellipse cx="120" cy="306" rx="54" ry="28" fill="#7C9A4E" />
        <path d="M150 292c14-20 22-40 28-56l18 6c-6 20-16 40-30 58z" fill="#7C9A4E" />
        <ellipse cx="190" cy="236" rx="16" ry="10" fill="#7C9A4E" />
        <circle cx="196" cy="233" r="2.6" fill="#22301A" />
        <path d="M86 326v22h16v-22zM134 326v22h16v-22z" fill="#64803E" />
        <path d="M204 240c10 2 16 6 18 12" stroke="#3E8A3A" strokeWidth="5" strokeLinecap="round" fill="none" />
      </motion.g>
      {/* a standing Quetzalcoatlus next to a giraffe, for size */}
      {big && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6, delay: still ? 0 : 0.4 }}>
          <path d="M556 300c4-30 10-60 18-80l12 2c-6 22-10 50-12 80z" fill="#E6B04A" />
          <path d="M570 222c4-8 18-10 26-4l-4 10c-8-2-16-2-22-6z" fill="#E6B04A" />
          <ellipse cx="548" cy="306" rx="34" ry="18" fill="#E6B04A" />
          <path d="M524 316v26h8v-26zM562 316v26h8v-26z" fill="#C98F30" />
          <circle cx="540" cy="302" r="5" fill="#B5782A" />
          <circle cx="560" cy="296" r="4" fill="#B5782A" />
          <path d="M452 340l8-46l10 0l-4 46zM486 340l2-40h8l-2 40z" fill="#6E7FA6" />
          <ellipse cx="478" cy="296" rx="22" ry="12" fill="#6E7FA6" />
          <path d="M490 290c6-24 10-48 14-64" stroke="#6E7FA6" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M498 226l12-14l4 8zM508 220l14 34l-8-34z" fill="#6E7FA6" />
          <circle cx="507" cy="222" r="8" fill="#6E7FA6" />        </motion.g>
      )}
      {/* the flying pterosaur */}
      <motion.g initial={false} animate={{ scale: big ? 1.3 : 1 }} transition={spring} style={{ x: 320, y: 150 }}>
        <motion.g {...wing(1)}>
          <path d={LEFT_WING} fill="#C9775A" />
          <path d="M-15 2L-65 -18L-105 -10" stroke="#8A4E36" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <motion.path d="M-105 -10L-190 25" strokeLinecap="round" fill="none" initial={false}
            animate={{ stroke: first ? '#FF8A00' : '#8A4E36', strokeWidth: first ? 8 : 5 }} transition={{ duration: still ? 0 : 0.4 }} />
        </motion.g>
        <motion.g {...wing(0)}>
          <path d={RIGHT_WING} fill="#C9775A" />
          <path d="M15 2L65 -18L105 -10" stroke="#8A4E36" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <motion.path d="M105 -10L190 25" strokeLinecap="round" fill="none" initial={false}
            animate={{ stroke: first ? '#FF8A00' : '#8A4E36', strokeWidth: first ? 8 : 5 }} transition={{ duration: still ? 0 : 0.4 }} />
        </motion.g>
        <path d="M-12 18l-8 18M6 18l-2 18" stroke="#8A4E36" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="0" cy="8" rx="30" ry="13" fill="#A85E44" />
        <path d="M16 2Q30 -20 40 -40" stroke="#A85E44" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M36 -50L2 -66L40 -38z" fill="#E36A4A" />
        <circle cx="42" cy="-46" r="10" fill="#A85E44" />
        <path d="M48 -52L104 -58L50 -40z" fill="#E6C27A" />
        <circle cx="44" cy="-48" r="2.6" fill="#2B1A0C" />
      </motion.g>
      {big && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6, delay: still ? 0 : 0.3 }}>
          <path d="M76 206H564M88 196l-12 10l12 10M552 196l12 10l-12 10" stroke="#2B5A8A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Tag x={320} y={238} text="約 11 公尺 About 11 m" />
        </motion.g>
      )}
      {notDino && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <Tag x={320} y={222} text="翼龍 Pterosaur" />
          <Tag x={124} y={384} text="恐龍 Dinosaur" />
        </motion.g>
      )}
      {notDino && <text x="320" y="40" textAnchor="middle" className="label dark">翼龍是爬行動物，不是恐龍 A reptile, not a dinosaur</text>}
      {big && <text x="320" y="40" textAnchor="middle" className="label dark">風神翼龍 Quetzalcoatlus</text>}
      {first && <text x="320" y="40" textAnchor="middle" className="label dark">皮膚翅膀和長手指 Skin wings, a long finger</text>}
    </svg>
  )
}
