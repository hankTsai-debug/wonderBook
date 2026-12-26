import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Three kinds of cloud in one sky: high wispy cirrus, a puffy cumulus and a flat stratus layer.
// `droplets` zooms into the cumulus to show tiny drops and bits of ice, `seeds` shows vapor
// gathering on a speck of dust, and `white` shines sunlight of every colour into the cumulus and
// shows the cloud scattering all of them the same way, so it looks white. (The kinds of cloud have
// their own topic, 雲的種類.)

const ZOOM = { x: 470, y: 190, r: 84 }
const DROPS = [[-40, -30], [-10, -46], [26, -36], [50, -6], [-52, 8], [-20, 2], [14, 16], [40, 34], [-30, 40], [2, 50]]
const ICE = [[-6, -20], [30, 6], [-36, 24]]
// Sunlight going into the cumulus in many colours, and white light coming out every way.
const SUN_RAYS = ['#E6261F', '#FFD23F', '#4CB84C', '#2F8FDB']
const OUT_RAYS = [[236, 150, 280, 104], [282, 196, 340, 172], [286, 240, 350, 250], [60, 220, 20, 236], [170, 120, 170, 76]]
const VAPOR = [[-60, -40], [56, -44], [64, 40], [-58, 46], [0, -66], [0, 66]]

export default function Clouds({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const drift = (dx: number, duration: number) =>
    still ? { animate: { x: 0 }, transition: { duration: 0 } }
      : { animate: { x: [0, dx, 0] }, transition: { duration, repeat: Infinity, ease: 'easeInOut' as const } }
  const zoom = focus === 'droplets' || focus === 'seeds'
  const white = focus === 'white'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="天空裡的卷雲、積雲和層雲 Cirrus, cumulus and stratus clouds in the sky">
      <rect width="640" height="420" fill="#3F78BE" />
      {/* Cirrus: high, thin wisps. */}
      <motion.g {...drift(20, 14)}>
        <motion.g animate={{ opacity: 0.7 }} transition={{ duration: 0.6 }}
          stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M340 70c40-24 90-30 130-14" />
          <path d="M400 86c50-20 110-22 160-4" />
          <path d="M470 54c30-14 70-16 100-6" />
        </motion.g>
      </motion.g>
      {/* Cumulus: a puffy heap. */}
      <motion.g {...drift(14, 10)}>
        <motion.g animate={{ scale: white ? 1.1 : 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 12 }} fill="#FFFFFF">
          <ellipse cx="170" cy="236" rx="110" ry="30" />
          <circle cx="110" cy="214" r="38" />
          <circle cx="166" cy="180" r="56" />
          <circle cx="228" cy="208" r="42" />
        </motion.g>
      </motion.g>
      {/* Stratus: a flat, wide layer. */}
      <motion.rect x={30} y={328} width={580} height={36} rx={18} fill="#DDE6F2"
        animate={{ opacity: 0.85 }} transition={{ duration: 0.6 }} />
      {zoom && (
        <motion.g
          initial={{ scale: still ? 1 : 0.2, opacity: still ? 1 : 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={still ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 14 }}>
          {/* A line from the cumulus to the zoomed view. */}
          <path d={`M232 200L${ZOOM.x - ZOOM.r} ${ZOOM.y}`} stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx={ZOOM.x} cy={ZOOM.y} r={ZOOM.r} fill="#E6F1FC" stroke="#FFFFFF" strokeWidth="6" />
          {focus === 'droplets' && DROPS.map(([dx, dy], i) => (
            <circle key={i} cx={ZOOM.x + dx} cy={ZOOM.y + dy} r={8} fill="#3FA0FF" />
          ))}
          {focus === 'droplets' && ICE.map(([dx, dy], i) => (
            <rect key={i} x={ZOOM.x + dx - 6} y={ZOOM.y + dy - 6} width={12} height={12} fill="#9FD8F0"
              transform={`rotate(45 ${ZOOM.x + dx} ${ZOOM.y + dy})`} />
          ))}
          {focus === 'seeds' && (
            <>
              <motion.circle cx={ZOOM.x} cy={ZOOM.y} r={34} fill="#3FA0FF" opacity={0.8}
                initial={{ scale: still ? 1 : 0.3 }} animate={{ scale: 1 }}
                transition={still ? { duration: 0 } : { duration: 2.4, delay: 0.4 }} />
              <circle cx={ZOOM.x} cy={ZOOM.y} r={9} fill="#7A5230" />
              {VAPOR.map(([dx, dy], i) => (
                <motion.circle key={i} cx={ZOOM.x + dx} cy={ZOOM.y + dy} r={5} fill="#3FA0FF"
                  animate={still ? { opacity: 0 } : { x: [0, -dx * 0.6], y: [0, -dy * 0.6], opacity: [1, 0] }}
                  transition={still ? { duration: 0 } : { duration: 2, delay: i * 0.25, repeat: Infinity, repeatDelay: 0.6 }} />
              ))}
            </>
          )}
        </motion.g>
      )}
      {focus === 'droplets' && <text x={ZOOM.x} y={304} textAnchor="middle" className="label">小水滴和冰 Water and ice</text>}
      {focus === 'seeds' && <text x={ZOOM.x} y={304} textAnchor="middle" className="label">灰塵或鹽 Dust or salt</text>}
      {/* white: sunlight of every colour goes into the cloud, and comes out scattered, all colours alike: white. */}
      <motion.g animate={{ opacity: white ? 1 : 0 }} transition={{ duration: 0.5 }}>
        <circle cx="52" cy="52" r="34" fill="#FFE25A" />
        {SUN_RAYS.map((c, i) => (
          <path key={c} d={`M${78 + i * 4} ${74 - i * 4}L${128 + i * 14} ${168 - i * 6}`} stroke={c} strokeWidth="6" strokeLinecap="round" />
        ))}
        {OUT_RAYS.map(([x1, y1, x2, y2], i) => (
          <motion.path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round"
            animate={still || !white ? { pathLength: 1 } : { pathLength: [0, 1] }}
            transition={still || !white ? { duration: 0 } : { duration: 1.2, delay: i * 0.15, repeat: Infinity, repeatDelay: 0.6 }} />
        ))}
      </motion.g>
      {white && <text x={400} y={304} textAnchor="middle" className="label">每種顏色一樣彈開 All colours bounce alike</text>}
    </svg>
  )
}
