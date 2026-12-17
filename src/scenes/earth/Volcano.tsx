import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A volcano cut open to show what is inside. `magma` lights the magma chamber and the pipe and sends
// blobs of magma up it, `lava` lets a lava flow run down the side, and `taiwan` shows a small map of
// Taiwan with a dot for Tatun Volcano, while gentle puffs of gas rise from the side of the cone.

const CONDUIT = 'M320 378C318 340 326 300 320 250S318 160 320 128'
const LAVA_FLOW = 'M344 128c18 30 34 62 52 96s40 56 66 70'
const BLOBS = [0, 1, 2]
const PUFFS = [0, 1, 2]
// Taiwan, small, in the top right corner. The dot near the north tip is Tatun Volcano.
const TAIWAN = 'M566 52c11 12 16 35 13 58c-3 22-13 37-22 40c-5-17-7-40-3-62c3-17 7-29 12-36z'

export default function Volcano({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const magma = focus === 'magma'
  const lava = focus === 'lava'
  const taiwan = focus === 'taiwan'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="剖開的火山：岩漿、通道和熔岩 A volcano cut open: magma, its pipe and lava">
      <rect width="640" height="420" fill="#BFE6F2" />
      {/* Underground. */}
      <rect y="300" width="640" height="120" fill="#7A5236" />
      <rect y="292" width="640" height="12" fill="#7DB34F" />
      {/* The cone, cut in half so we see inside. */}
      <path d="M150 300L292 128h56L490 300z" fill="#9C6B4A" />
      <path d="M150 300L292 128h28v172z" fill="#8A5C3E" />
      {/* The magma chamber and the pipe (conduit) up to the vent. */}
      <motion.ellipse cx="320" cy="380" rx="120" ry="30" fill="#E8503A"
        animate={{ opacity: magma ? 1 : 0.75, scale: magma ? 1.06 : 1 }}
        transition={{ duration: still ? 0 : 0.6 }} />
      <motion.path d={CONDUIT} stroke="#E8503A" strokeLinecap="round" fill="none"
        animate={{ strokeWidth: magma ? 22 : 14 }} transition={{ duration: still ? 0 : 0.6 }} />
      {magma && (
        <path d={CONDUIT} stroke="#FFD76A" strokeWidth="30" strokeLinecap="round" fill="none" opacity="0.35" />
      )}
      {magma && BLOBS.map((i) => (
        <motion.circle key={i} cx={320} r={7} fill="#FFB347"
          initial={{ cy: still ? 330 - i * 70 : 370 }}
          animate={still ? { cy: 330 - i * 70 } : { cy: [370, 135] }}
          transition={still ? { duration: 0 } : { duration: 3, delay: i, repeat: Infinity, ease: 'easeOut' }} />
      ))}
      {/* The vent at the top. */}
      <ellipse cx="320" cy="128" rx="28" ry="6" fill="#5A3A22" />
      {/* A lava flow down the right side. */}
      <motion.path d={LAVA_FLOW} stroke="#FF7A2F" strokeLinecap="round" fill="none"
        initial={false}
        animate={{ pathLength: lava ? 1 : 0.12, strokeWidth: lava ? 16 : 10 }}
        transition={still ? { duration: 0 } : { duration: 2.4, ease: 'easeOut' }} />
      {lava && (
        <motion.path d={LAVA_FLOW} stroke="#FFD76A" strokeWidth="5" strokeLinecap="round" fill="none"
          initial={false} animate={{ pathLength: 1 }}
          transition={still ? { duration: 0 } : { duration: 2.4, ease: 'easeOut' }} />
      )}
      {/* Gentle puffs of gas, like the steam at Dayoukeng. */}
      {taiwan && PUFFS.map((i) => (
        <motion.circle key={i} cx={410 + i * 16} r={12} fill="#FFFFFF"
          initial={{ cy: still ? 200 - i * 24 : 226, opacity: still ? 0.8 : 0 }}
          animate={still ? { cy: 200 - i * 24, opacity: 0.8 } : { cy: [226, 150], opacity: [0, 0.9, 0] }}
          transition={still ? { duration: 0 } : { duration: 3, delay: i * 0.9, repeat: Infinity, ease: 'easeOut' }} />
      ))}
      {taiwan && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <rect x="520" y="36" width="100" height="130" rx="12" fill="#5DA9D6" />
          <path d={TAIWAN} fill="#4F9A45" />
          <circle cx="570" cy="58" r="6" fill="#E8503A" stroke="#FFFFFF" strokeWidth="2" />
        </motion.g>
      )}
      {magma && <text x={120} y={404} textAnchor="middle" className="label">岩漿 Magma</text>}
      {lava && <text x={510} y={250} textAnchor="middle" className="label dark">熔岩 Lava</text>}
      {taiwan && <text x={250} y={44} textAnchor="middle" className="label dark">臺灣的大屯火山 Tatun Volcano, Taiwan</text>}
    </svg>
  )
}
