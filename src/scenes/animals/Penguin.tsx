import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// An emperor penguin father on the Antarctic ice, the sea beyond. `home` makes him waddle while
// the ice glows, `egg` puts the egg on his feet in a snowy wind, and `chicks` brings a crèche of
// chicks while the ice breaks up and the sea comes closer.

const STARS = [[40, 40], [120, 90], [260, 30], [420, 70], [520, 30], [600, 100], [330, 110]]
const WIND = [[60, 150], [90, 230], [40, 300], [300, 180], [260, 260]]
const CHICKS = [360, 410, 460]

export default function Penguin({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = focus === 'home' ? '南極的冰 Antarctic ice' : focus === 'egg' ? '蛋 Egg' : focus === 'chicks' ? '小企鵝 Chicks' : null
  const chicks = focus === 'chicks'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="南極冰上的皇帝企鵝 An emperor penguin on the Antarctic ice">
      <rect width="640" height="420" fill="#1D3A6B" />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#FFFFFF" opacity="0.7" />)}
      <rect y="300" width="640" height="120" fill="#2C6FA8" />
      <motion.path d="M0 300h560l-20 120H0z" fill="#E4F2FB" initial={false}
        animate={{ x: chicks ? -40 : 0, fill: focus === 'home' ? '#FFFFFF' : '#E4F2FB' }} transition={{ duration: 0.8 }} />
      <path d="M0 340h500" stroke="#C3DCEE" strokeWidth="3" />
      {chicks && (
        <motion.path d="M470 300l-14 30l12 20l-10 40M500 300l10 40l-14 30" stroke="#7FA6C4" strokeWidth="4" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: still ? 0 : 1 }} />
      )}
      <motion.g initial={false}
        animate={focus === 'home' && !still ? { rotate: [-4, 4, -4] } : { rotate: 0 }}
        transition={focus === 'home' && !still ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
        style={{ originX: 0.5, originY: 1 }}>
        <ellipse cx="160" cy="306" rx="20" ry="7" fill="#F2A23A" />
        <ellipse cx="200" cy="306" rx="20" ry="7" fill="#F2A23A" />
        <ellipse cx="175" cy="210" rx="58" ry="96" fill="#1B1F2A" />
        <ellipse cx="188" cy="222" rx="40" ry="80" fill="#FFFFFF" />
        <ellipse cx="200" cy="160" rx="16" ry="12" fill="#FFD36B" opacity="0.8" />
        <ellipse cx="128" cy="220" rx="16" ry="54" fill="#1B1F2A" transform="rotate(12 128 220)" />
        <circle cx="180" cy="118" r="36" fill="#1B1F2A" />
        <path d="M200 132c12-4 20-16 4-24" fill="#F2A23A" />
        <path d="M208 114l34 10l-34 4z" fill="#3A3F4D" />
        <path d="M212 122l26 3" stroke="#F2A23A" strokeWidth="3" />
        <circle cx="196" cy="108" r="4" fill="#FFFFFF" />
        <motion.g initial={false} animate={{ opacity: focus === 'egg' ? 1 : 0, scale: focus === 'egg' ? 1.2 : 0.6 }}
          transition={{ type: 'spring', stiffness: 160, damping: 12 }}>
          <ellipse cx="182" cy="288" rx="15" ry="18" fill="#F4EBD0" stroke="#C9BE97" strokeWidth="2" />
          <path d="M150 276c20 10 50 10 66 0" stroke="#D7E2EA" strokeWidth="6" strokeLinecap="round" fill="none" />
        </motion.g>
      </motion.g>
      {focus === 'egg' && WIND.map(([x, y], i) => (
        <motion.path key={i} d={`M${x} ${y}h50`} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7"
          initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, 260], opacity: [0, 0.8, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity, delay: i * 0.3, ease: 'linear' }} />
      ))}
      {CHICKS.map((x, i) => (
        <motion.g key={x} initial={false} animate={{ opacity: chicks ? 1 : 0, y: chicks ? 0 : 30 }}
          transition={{ duration: 0.5, delay: still ? 0 : i * 0.15 }}>
          <motion.g animate={chicks && !still ? { y: [0, -4, 0] } : { y: 0 }}
            transition={chicks && !still ? { duration: 1, repeat: Infinity, delay: i * 0.3 } : { duration: 0 }}>
            <ellipse cx={x} cy="278" rx="24" ry="30" fill="#9AA3AD" />
            <circle cx={x} cy="236" r="18" fill="#1B1F2A" />
            <ellipse cx={x + 2} cy="238" rx="12" ry="9" fill="#FFFFFF" />
            <circle cx={x + 4} cy="236" r="2.5" fill="#1B1F2A" />
            <path d={`M${x + 16} 240l10 3l-10 3z`} fill="#3A3F4D" />
          </motion.g>
        </motion.g>
      ))}
      {label && <text x="400" y="44" textAnchor="middle" className="label">{label}</text>}
    </svg>
  )
}
