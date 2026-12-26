import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Four kinds of cloud, each at its own height over the land: a low, flat blanket of stratus, puffy
// cumulus a little higher, thin wisps of cirrus ice high up, and on the right a cumulonimbus that
// towers from low down to a flat anvil top. `cumulus` lifts the cotton-ball cloud and marks its flat
// bottom, `layers` names the stratus blanket and the cirrus wisps, and `cumulonimbus` flashes its
// lightning and rain. With reduced motion nothing drifts or flashes.

/** Puffs along the sides of the cumulonimbus tower, so it looks like cloud, not a column. */
const TOWER_PUFFS = [[452, 130, 18], [448, 180, 22], [444, 232, 24], [440, 286, 26], [580, 130, 18], [586, 180, 22], [592, 232, 24], [598, 286, 26], [516, 104, 30]]

export default function CloudTypes({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const cu = focus === 'cumulus'
  const layers = focus === 'layers'
  const cb = focus === 'cumulonimbus'
  const drift = (dx: number, duration: number) =>
    still ? { animate: { x: 0 }, transition: { duration: 0 } }
      : { animate: { x: [0, dx, 0] }, transition: { duration, repeat: Infinity, ease: 'easeInOut' as const } }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="不同高度的層雲、積雲、卷雲和積雨雲 Stratus, cumulus, cirrus and a cumulonimbus at their own heights">
      <rect width="640" height="420" fill="#4F8FD0" />
      <rect y="380" width="640" height="40" fill="#6FA85A" />
      {/* How high: low clouds near the ground, high clouds near the top. */}
      <path d="M22 372V40" stroke="#FFFFFF" strokeWidth="3" opacity="0.6" />
      <path d="M14 48l8-14l8 14z" fill="#FFFFFF" opacity="0.6" />
      <text x="34" y="60" fontSize="13" fontWeight="800" fill="#FFFFFF">高 High</text>
      <text x="34" y="366" fontSize="13" fontWeight="800" fill="#FFFFFF">低 Low</text>
      {/* Cirrus: high, thin wisps of ice. */}
      <motion.g {...drift(16, 12)}>
        <motion.g animate={{ opacity: layers ? 1 : 0.75 }} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" fill="none" transition={{ duration: 0.5 }}>
          <path d="M100 90c40-24 90-30 130-14" />
          <path d="M170 106c50-20 110-22 160-4" />
          <path d="M240 74c30-14 70-16 100-6" />
          <path d="M120 112c16-6 34-8 50-4" />
        </motion.g>
      </motion.g>
      {/* Cumulus: a puffy heap with a flat bottom. */}
      <motion.g {...drift(12, 10)}>
        <motion.g animate={{ y: cu ? -8 : 0 }} transition={{ type: 'spring', stiffness: 140, damping: 12 }} fill="#FFFFFF">
          <circle cx="136" cy="246" r="20" />
          <circle cx="160" cy="232" r="30" />
          <circle cx="200" cy="214" r="42" />
          <circle cx="244" cy="230" r="32" />
          <circle cx="268" cy="248" r="18" />
          <rect x="122" y="236" width="160" height="30" rx="6" />
          {/* The flat bottom, marked; it rises with the cloud. */}
          <motion.path d="M112 274h176" fill="none" stroke="#FFD23F" strokeWidth="5" strokeLinecap="round" strokeDasharray="10 8"
            animate={{ opacity: cu ? 1 : 0 }} transition={{ duration: 0.4 }} />
        </motion.g>
      </motion.g>
      {/* Stratus: a low, flat, grey blanket. */}
      <motion.rect x={40} y={316} width={360} height={34} rx={17} fill="#C3CCD6"
        animate={{ opacity: layers ? 1 : 0.85 }} transition={{ duration: 0.5 }} />
      {/* Cumulonimbus: a tall tower of cloud with a flat anvil on top, rain and lightning under it. */}
      <g>
        <path d="M402 70c40-26 190-26 228 0l-22 22H426z" fill="#E6EAF0" />
        <path d="M456 92h120c10 80 14 170 26 250H436c10-80 14-170 20-250z" fill="#D2D9E2" />
        {TOWER_PUFFS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#D2D9E2" />)}
        <circle cx="452" cy="330" r="30" fill="#9AA6B4" />
        <circle cx="514" cy="338" r="34" fill="#8E9AA8" />
        <circle cx="580" cy="330" r="30" fill="#9AA6B4" />
        <rect x="432" y="326" width="176" height="24" fill="#8E9AA8" />
      </g>
      {[450, 480, 520, 556, 590].map((x, i) => (
        <motion.path key={x} d={`M${x} 354l-4 16`} stroke="#DDEBF7" strokeWidth="3" strokeLinecap="round"
          animate={still ? { opacity: cb ? 1 : 0.5 } : { y: [0, 14], opacity: cb ? [1, 0] : [0.5, 0] }}
          transition={still ? { duration: 0 } : { duration: 0.7, delay: i * 0.13, repeat: Infinity }} />
      ))}
      <motion.path d="M520 352l-14 14h12l-10 14" stroke="#FFE45A" strokeWidth="5" fill="none" strokeLinejoin="round"
        animate={still || !cb ? { opacity: cb ? 1 : 0 } : { opacity: [0, 0, 1, 0, 1, 0] }}
        transition={still || !cb ? { duration: 0.3 } : { duration: 2.2, times: [0, 0.6, 0.65, 0.72, 0.78, 0.86], repeat: Infinity }} />
      {cu && (
        <>
          <text x={200} y={148} textAnchor="middle" className="label">積雲 Cumulus</text>
          <text x={200} y={302} textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">平平的底 Flat bottom</text>
        </>
      )}
      {layers && (
        <>
          <text x={220} y={150} textAnchor="middle" className="label">卷雲 Cirrus（冰 ice）</text>
          <text x={220} y={404} textAnchor="middle" className="label">層雲 Stratus</text>
        </>
      )}
      {cb && <text x={516} y={50} textAnchor="middle" className="label">積雨雲 Cumulonimbus</text>}
    </svg>
  )
}
