import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// The Amazon rainforest on the left, the Atlantic Ocean in the middle and the Sahara on the right.
// `green` turns the Sahara green with a lake, grass and a hippo, as it was long ago. `tilt` shows the
// Earth wobbling like a top while the rain cloud drifts away and the green fades to sand. `dust` blows
// Sahara dust across the ocean to the rainforest, where the trees grow a little.

const TREES = [[24, 262], [62, 246], [102, 258], [138, 250], [44, 288], [86, 284], [126, 290]]
const DUST = Array.from({ length: 12 }, (_, i) => ({ x: 470 + (i % 4) * 26, y: 232 + Math.floor(i / 4) * 16, delay: i * 0.35 }))
const GRASS = [430, 462, 590, 618, 448, 606]

function Tag({ x, y, text }: { x: number; y: number; text: string }) {
  const w = [...text].reduce((n, ch) => n + (/[　-鿿]/.test(ch) ? 17 : 9.5), 24)
  return (
    <g>
      <rect x={x - w / 2} y={y - 21} width={w} height={30} rx={15} fill="#FFFFFF" opacity={0.9} />
      <text x={x} y={y} textAnchor="middle" className="label dark">{text}</text>
    </g>
  )
}

export default function GreenSahara({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const green = focus === 'green'
  const tilt = focus === 'tilt'
  const dust = focus === 'dust'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="亞馬遜雨林、大西洋和撒哈拉沙漠 The Amazon rainforest, the Atlantic Ocean and the Sahara Desert">
      <rect width="640" height="420" fill="#BFE3F5" />
      <circle cx="60" cy="80" r="30" fill="#FFD25A" />
      {/* The Amazon rainforest. */}
      <path d="M0 290H170V420H0z" fill="#2F6B2A" />
      {TREES.map(([x, y], i) => (
        <motion.g key={x + y} initial={false} animate={{ scale: dust ? 1.12 : 1 }}
          transition={{ duration: still ? 0 : 1.2, delay: still ? 0 : 1.5 + i * 0.15 }} style={{ originX: 0.5, originY: 1 }}>
          <rect x={x - 4} y={y} width="8" height="34" fill="#6B4A2A" />
          <circle cx={x} cy={y - 6} r="22" fill={i % 2 ? '#3E8A3A' : '#4FA048'} />
        </motion.g>
      ))}
      {/* The Atlantic Ocean. */}
      <rect x="160" y="300" width="260" height="120" fill="#2E7DBA" />
      <path d="M180 330q14-8 28 0t28 0M290 360q14-8 28 0t28 0M210 390q14-8 28 0t28 0" stroke="#7FC0EA" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* The Sahara today: sand dunes. */}
      <path d="M410 300C450 270 490 270 520 286S580 262 640 276V420H410z" fill="#E8C27A" />
      <path d="M440 340c30-16 60-16 90 0M540 370c30-14 56-14 80 0" stroke="#D3A85C" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* The green Sahara of long ago. */}
      <motion.g initial={false}
        animate={{ opacity: green ? 1 : tilt ? (still ? 0 : [1, 1, 0]) : 0 }}
        transition={tilt && !still ? { duration: 5, times: [0, 0.4, 1] } : { duration: still ? 0 : 0.8 }}>
        <path d="M410 300C450 270 490 270 520 286S580 262 640 276V420H410z" fill="#8CC46A" />
        <ellipse cx="520" cy="336" rx="70" ry="18" fill="#4FA3D9" />
        {GRASS.map((x, i) => (
          <path key={x} d={`M${x} ${i < 4 ? 304 : 382}l-6-16M${x} ${i < 4 ? 304 : 382}l0-20M${x} ${i < 4 ? 304 : 382}l6-16`} stroke="#3E8A3A" strokeWidth="4" strokeLinecap="round" />
        ))}
        <rect x="604" y="236" width="8" height="46" fill="#6B4A2A" />
        <ellipse cx="608" cy="236" rx="30" ry="12" fill="#4F8F3A" />
        {/* A hippo in the lake. */}
        <motion.g animate={green && !still ? { y: [0, -4, 0] } : { y: 0 }}
          transition={green && !still ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}>
          <path d="M490 338c0-18 40-18 46-4c10-4 22 0 22 8z" fill="#8A7A8E" />
          <circle cx="532" cy="324" r="3" fill="#8A7A8E" />
          <circle cx="544" cy="327" r="2.4" fill="#2B1A0C" />
        </motion.g>
      </motion.g>
      {/* The summer rain cloud. */}
      <motion.g initial={false}
        animate={green ? { x: 0, opacity: 1 } : tilt ? (still ? { x: 90, opacity: 0 } : { x: [0, 0, 90], opacity: [1, 1, 0] }) : { x: 0, opacity: 0 }}
        transition={tilt && !still ? { duration: 4, times: [0, 0.3, 1] } : { duration: still ? 0 : 0.6 }}>
        <path d="M470 160h110c14 0 22-10 22-20s-8-20-22-20c-4-16-20-24-34-20c-8-12-30-14-42 0c-20-4-36 8-34 22c-14 2-20 10-20 18s8 20 20 20z" fill="#FFFFFF" />
        <path d="M490 172l-8 22M520 172l-8 22M550 172l-8 22M580 172l-8 22" stroke="#4FA3D9" strokeWidth="4" strokeLinecap="round" />
      </motion.g>
      {/* The Earth wobbling like a spinning top. */}
      {tilt && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <ellipse cx="300" cy="72" rx="26" ry="7" fill="none" stroke="#2B5A8A" strokeWidth="2.5" strokeDasharray="5 5" />
          <circle cx="300" cy="132" r="42" fill="#3C8DD8" />
          <path d="M276 108c10-6 22-4 26 6s-6 18-16 18s-18-14-10-24zM306 140c10-4 22 2 20 14s-14 12-20 4s-6-14 0-18z" fill="#6FBF5A" />
          <motion.path d="M300 132V66M300 132v66" stroke="#2B5A8A" strokeWidth="4" strokeLinecap="round" initial={false}
            animate={still ? { rotate: 20 } : { rotate: [20, 0, -20, 0, 20] }}
            transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: 'linear' }}
            style={{ originX: 0.5, originY: 0.5 }} />
        </motion.g>
      )}
      {/* Dust blowing across the ocean. */}
      {dust && DUST.map((d) => (
        <motion.circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r="6" fill="#C9934A"
          initial={{ opacity: still ? 0.8 : 0 }}
          animate={still ? { opacity: 0.8, x: -200 + (d.x - 470) * 2, y: 0 } : { x: [0, -380], y: [0, -30, 10], opacity: [0, 0.9, 0.9, 0] }}
          transition={still ? { duration: 0 } : { duration: 4.2, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      {dust && (
        <motion.path d="M440 214C360 170 240 170 150 214M162 200l-12 14l18 6" stroke="#8A5A2A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray="10 10" fill="none" initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: still ? 0 : 1.2 }} />
      )}
      <Tag x={86} y={404} text="亞馬遜 Amazon" />
      <Tag x={290} y={404} text="大西洋 Atlantic" />
      <Tag x={540} y={404} text="撒哈拉 Sahara" />
      {green && <text x="320" y="40" textAnchor="middle" className="label dark">很久以前，撒哈拉有湖和草 Long ago: lakes and grass</text>}
      {tilt && <text x="400" y="40" textAnchor="middle" className="label dark">雨移走了 The rains moved away</text>}
      {dust && <text x="320" y="40" textAnchor="middle" className="label dark">沙塵飛過大海 Dust crosses the ocean</text>}
    </svg>
  )
}
