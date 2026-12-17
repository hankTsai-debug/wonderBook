import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// Three cards. `iron` pulls an iron nail up to a magnet while a wooden block stays put, `poles`
// pushes two north poles apart, and `compass` swings a compass needle round to north. With reduced
// motion every part sits in its final place.

const RED = '#E0463A'
const BLUE = '#2F6FD6'
const CARDS: Record<string, number> = { iron: 20, poles: 225, compass: 430 }
const LABELS: Record<string, string> = {
  iron: '鐵會被吸住 Iron is pulled',
  poles: '同極互相推開 Same poles push apart',
  compass: '指南針指向北方 A compass points north',
}

function Bar({ x, y, left, right }: { x: number; y: number; left: 'N' | 'S'; right: 'N' | 'S' }) {
  return (
    <g>
      <rect x={x} y={y} width={35} height={36} fill={left === 'N' ? RED : BLUE} rx={4} />
      <rect x={x + 35} y={y} width={35} height={36} fill={right === 'N' ? RED : BLUE} rx={4} />
      <text x={x + 17.5} y={y + 25} textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">{left}</text>
      <text x={x + 52.5} y={y + 25} textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">{right}</text>
    </g>
  )
}

export default function Magnets({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const snap = still ? { duration: 0 } : { type: 'spring' as const, stiffness: 160, damping: 12 }
  const iron = focus === 'iron'
  const poles = focus === 'poles'
  const compass = focus === 'compass'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="磁鐵、鐵釘、兩塊磁鐵和指南針 A magnet, an iron nail, two magnets and a compass">
      <rect width="640" height="420" fill="#FCEFD6" />
      {Object.entries(CARDS).map(([key, x]) => (
        <motion.rect key={key} x={x} y={30} width={190} height={330} rx={22} fill="#FFFFFF"
          stroke="#E8A33A" animate={{ strokeWidth: focus === key ? 6 : 0, opacity: focus === key ? 1 : 0.7 }}
          transition={{ duration: still ? 0 : 0.5 }} />
      ))}

      {/* Card 1: a magnet pulls an iron nail, not a wooden block. */}
      <Bar x={45} y={70} left="N" right="S" />
      <motion.g animate={{ y: iron ? -118 : 0 }} transition={iron ? snap : { duration: still ? 0 : 0.5 }}>
        <rect x={60} y={226} width={24} height={8} rx={3} fill="#6B7785" />
        <rect x={67} y={232} width={10} height={58} fill="#8C98A6" />
        <path d="M67 290h10l-5 14z" fill="#8C98A6" />
      </motion.g>
      <g>
        <rect x={118} y={248} width={64} height={52} rx={6} fill="#C98A4B" />
        <path d="M124 262h52M124 276h44M124 290h50" stroke="#A86F37" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Card 2: two north poles push apart; a north and a south pole stay together. */}
      <motion.g animate={{ x: poles ? -14 : 0 }} transition={poles ? snap : { duration: still ? 0 : 0.5 }}>
        <Bar x={245} y={130} left="S" right="N" />
      </motion.g>
      <motion.g animate={{ x: poles ? 14 : 0 }} transition={poles ? snap : { duration: still ? 0 : 0.5 }}>
        <Bar x={325} y={130} left="N" right="S" />
      </motion.g>
      {poles && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.4 }}
          stroke="#E8A33A" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M300 196l-26 0m8-8l-8 8l8 8" />
          <path d="M340 196l26 0m-8-8l8 8l-8 8" />
        </motion.g>
      )}
      <Bar x={250} y={250} left="S" right="N" />
      <Bar x={320} y={250} left="S" right="N" />

      {/* Card 3: a compass needle swings round to north. */}
      <circle cx={525} cy={195} r={76} fill="#F4F1EA" stroke="#9A5B00" strokeWidth="6" />
      <text x={525} y={143} textAnchor="middle" fill="#9A5B00" fontSize="20" fontWeight="900">N</text>
      <motion.g
        animate={compass && !still ? { rotate: [70, -25, 10, 0] } : { rotate: 0 }}
        transition={compass && !still ? { duration: 2, ease: 'easeOut' } : { duration: 0 }}>
        <path d="M525 135l12 60h-24z" fill={RED} />
        <path d="M525 255l12-60h-24z" fill="#9AA3AD" />
        <circle cx={525} cy={195} r={7} fill="#4A2F00" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
