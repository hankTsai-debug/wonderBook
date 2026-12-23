import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child seen from the front, with two lungs in the chest, the dome-shaped diaphragm under them and
// the vocal cords in the throat. `diaphragm` makes the muscle jerk down all of a sudden, `hic` snaps the
// vocal cords shut and pops a "嗝！ Hic!" bubble, and `fast` sends spoonfuls into the mouth too quickly.

const RUSH = [0, 1, 2]

export default function Hiccups({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const diaphragm = focus === 'diaphragm'
  const hic = focus === 'hic'
  const fast = focus === 'fast'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  // A hiccup: calm, then one sudden jerk, then calm again. The same beat drives every part.
  const jerk = still ? { duration: 0 } : { duration: 2, repeat: Infinity, times: [0, 0.45, 0.5, 0.7, 1], ease: 'easeOut' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="打嗝的小朋友，胸口裡的橫膈膜 A child with hiccups and the diaphragm in the chest">
      <rect width="640" height="420" fill="#1F5F7A" />

      {/* the child */}
      <circle cx="320" cy="70" r="52" fill="#F6C9A8" />
      <circle cx="300" cy="62" r="6" fill="#3B2A20" />
      <circle cx="340" cy="62" r="6" fill="#3B2A20" />
      <ellipse cx="320" cy="96" rx="10" ry="7" fill="#9E3B3B" />
      <rect x="304" y="118" width="32" height="40" fill="#F6C9A8" />
      <rect x="210" y="150" width="220" height="280" rx="80" fill="#F6C9A8" />
      <path d="M300 205Q240 195 228 255Q222 305 252 315Q290 318 300 300Z" fill="#FF9DB5" />
      <path d="M340 205Q400 195 412 255Q418 305 388 315Q350 318 340 300Z" fill="#FF9DB5" />
      <rect x="314" y="118" width="12" height="90" rx="5" fill="#F7A8B8" stroke="#C2185B" strokeWidth="2" />

      {/* the vocal cords in the throat: two little flaps that close on a hiccup */}
      <motion.line x1="306" y1="136" y2="136" stroke={hic ? '#FFD23F' : '#C2185B'} strokeWidth="5" strokeLinecap="round" initial={false}
        animate={hic ? { x2: still ? 320 : [314, 314, 320, 314, 314] } : { x2: 314 }} transition={jerk} />
      <motion.line x1="334" y1="136" y2="136" stroke={hic ? '#FFD23F' : '#C2185B'} strokeWidth="5" strokeLinecap="round" initial={false}
        animate={hic ? { x2: still ? 320 : [326, 326, 320, 326, 326] } : { x2: 326 }} transition={jerk} />

      {/* the diaphragm */}
      <motion.path d="M215 335Q320 292 425 335" fill="none" strokeLinecap="round" initial={false}
        animate={{ stroke: diaphragm ? '#FFD23F' : '#C2185B', strokeWidth: diaphragm ? 16 : 10, y: diaphragm || hic ? (still ? 18 : [0, 0, 26, 4, 0]) : 0 }}
        transition={diaphragm || hic ? jerk : { duration: 0.4 }} />
      {diaphragm && RUSH.map((i) => (
        <motion.circle key={i} r="7" fill="#5EC8FF" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 320, cy: 60, opacity: 0 }}
          animate={still ? { cx: 320, cy: 150 + i * 20, opacity: 1 } : { cy: [60, 60, 170, 170], opacity: [0, 0, 1, 0] }} transition={{ ...jerk, delay: i * 0.05 }} />
      ))}

      {hic && (
        <motion.g initial={{ scale: 0, opacity: 0 }} style={{ transformBox: 'view-box', originX: '450px', originY: '80px' }}
          animate={still ? { scale: 1, opacity: 1 } : { scale: [0, 0, 1.15, 1, 0], opacity: [0, 0, 1, 1, 0] }} transition={jerk}>
          <path d="M380 60 Q380 30 450 30 Q540 30 540 70 Q540 110 450 110 Q410 110 395 104 L370 116 L382 92 Q380 80 380 60z" fill="#FFFFFF" />
          <text x="400" y="82" fontSize="30" fontWeight="900" fill="#1F5F7A">嗝！Hic!</text>
        </motion.g>
      )}

      {fast && (
        <>
          <ellipse cx="480" cy="250" rx="70" ry="24" fill="#FFFFFF" />
          <ellipse cx="480" cy="244" rx="50" ry="12" fill="#FFB238" />
          <motion.g initial={{ x: 0, y: 0 }} animate={still ? { x: -100, y: -120 } : { x: [0, -130, 0, -130, 0], y: [0, -150, 0, -150, 0] }} transition={loop(1.2)}>
            <ellipse cx="460" cy="240" rx="16" ry="10" fill="#C0C7D0" />
            <circle cx="460" cy="236" r="7" fill="#FFB238" />
            <rect x="470" y="236" width="70" height="7" rx="3" fill="#C0C7D0" />
          </motion.g>
          <text x="440" y="320" className="label">吃太快</text>
          <text x="440" y="348" className="label">Eating too fast</text>
        </>
      )}

      {diaphragm && (
        <>
          <text x="440" y="330" className="label">橫膈膜突然抽一下</text>
          <text x="440" y="358" className="label">Diaphragm jumps</text>
        </>
      )}
      {hic && (
        <>
          <text x="440" y="330" className="label">聲帶關起來</text>
          <text x="440" y="358" className="label">Vocal cords shut</text>
        </>
      )}
    </svg>
  )
}
