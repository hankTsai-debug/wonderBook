import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The Earth, big on the left, and a small lumpy asteroid on the right, in a dark sky.
// `gravity` sends bits of rock from every side into the Earth's middle, with arrows all the same length
// pointing to the centre. `asteroid` lights the lumpy asteroid, with short, weak arrows: too little gravity
// to pull it round. `spin` turns the Earth (its land slides across), lights the equator, and widens the
// Earth a little at the middle, drawn much bigger than the real 0.3%. With the deeper fact, Saturn comes
// in for the asteroid, wide in the middle. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  gravity: '重力從每一邊往中心拉 Gravity pulls in from every side',
  asteroid: '小行星的重力太弱 Too little gravity to be round',
  spin: '轉動讓中間鼓出來 Spinning makes the middle bulge',
}
const DEEPER_LABEL = '土星中間鼓得最多 Saturn bulges the most'
const SKY = '#0E1638'
const SEA = '#3F8EDB'
const LAND = '#5DA855'
const TEXT = '#FFFFFF'
const SOFT = '#C9D6F2'
const ARROW = '#FFD23F'
const STARS = [[30, 30], [210, 22], [430, 40], [612, 28], [600, 250], [24, 300], [420, 330], [560, 352], [160, 352]]
const E = { x: 220, y: 190, r: 110 }
const A = { x: 520, y: 170 }
// Eight directions round the Earth, for the bits and the arrows.
const DIRS = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4 + Math.PI / 8)
// The land on the Earth's face; it slides across while the Earth spins.
const LANDS = ['M150 130q30-20 60 0t20 40q-30 20-60 10t-20-50z', 'M240 210q30-10 50 10t0 40q-30 10-50-10t0-40z', 'M120 220q20-6 30 10t-10 30q-20 0-20-40z']
// A lumpy, potato-shaped asteroid.
const LUMPY = `M${A.x - 50} ${A.y - 6}q6-34 40-36q26-14 46 6q22 4 18 30q14 24-10 40q-16 22-44 12q-30 10-44-14q-18-14-6-38z`

export default function RoundEarth({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const gravity = focus === 'gravity'
  const asteroid = focus === 'asteroid'
  const spin = focus === 'spin'
  const saturn = spin && deeper
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // The Earth widens a little in the middle while it spins (much more than the real 0.3%, so it shows).
  const wide = spin ? 1.08 : 1
  const tall = spin ? 0.96 : 1
  const grow = { duration: still ? 0 : 1.2, ease: 'easeInOut' as const }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="大大的圓地球和一顆小小的、凹凸不平的小行星；重力從每一邊把東西往地球中心拉 A big round Earth and a small lumpy asteroid; gravity pulls things in from every side to the Earth's centre">
      <defs>
        <clipPath id="re-earth"><motion.ellipse cx={E.x} cy={E.y} initial={false} animate={{ rx: E.r * wide, ry: E.r * tall }} transition={grow} /></clipPath>
        <clipPath id="re-saturn"><ellipse cx={A.x} cy={A.y} rx={74} ry={66} /></clipPath>
      </defs>
      <rect width="640" height="420" fill={SKY} />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}

      {/* The Earth. It widens a little while it spins. */}
      <g>
        <motion.ellipse cx={E.x} cy={E.y} fill={SEA} initial={false} animate={{ rx: E.r * wide, ry: E.r * tall }} transition={grow} />
        <g clipPath="url(#re-earth)">
          <motion.g initial={{ x: 0 }} animate={spin && !still ? { x: [0, 220] } : { x: 0 }}
            transition={spin && !still ? { duration: 8, repeat: Infinity, ease: 'linear' } : fade}>
            {[-220, 0].map((dx) => (
              <g key={dx} transform={`translate(${dx} 0)`}>
                {LANDS.map((d) => <path key={d} d={d} fill={LAND} />)}
              </g>
            ))}
          </motion.g>
          <rect x={E.x - E.r * 1.2} y={E.y - E.r} width={E.r * 2.4} height={18} fill="#FFFFFF" />
          <rect x={E.x - E.r * 1.2} y={E.y + E.r - 18} width={E.r * 2.4} height={18} fill="#FFFFFF" />
        </g>
        {/* the equator, halfway between the poles */}
        <motion.line x1={E.x - E.r * 1.08} x2={E.x + E.r * 1.08} y1={E.y} y2={E.y} stroke={ARROW} strokeWidth="4" strokeDasharray="10 8"
          initial={false} animate={{ opacity: spin ? 1 : 0 }} transition={fade} />
      </g>
      <text x={E.x} y={E.y + E.r + 26} textAnchor="middle" fontSize="16" fontWeight="900" fill={TEXT}>地球</text>
      <text x={E.x} y={E.y + E.r + 43} textAnchor="middle" fontSize="13" fontWeight="800" fill={SOFT}>Earth</text>

      {/* Gravity: bits of rock fall in from every side, and arrows, all the same, point to the centre. */}
      <motion.g initial={false} animate={{ opacity: gravity ? 1 : 0 }} transition={fade}>
        {DIRS.map((a, i) => {
          const far = E.r + 52, near = E.r + 8
          const [fx, fy] = [E.x + Math.cos(a) * far, E.y + Math.sin(a) * far]
          const [nx, ny] = [E.x + Math.cos(a) * near, E.y + Math.sin(a) * near]
          // The arrow, from outside the Earth towards its middle.
          const [ax, ay] = [E.x + Math.cos(a) * (E.r - 14), E.y + Math.sin(a) * (E.r - 14)]
          const [bx, by] = [E.x + Math.cos(a) * (E.r - 54), E.y + Math.sin(a) * (E.r - 54)]
          const head = (s: number) => [bx + Math.cos(a + s) * 12, by + Math.sin(a + s) * 12]
          const [h1x, h1y] = head(0.5), [h2x, h2y] = head(-0.5)
          return (
            <g key={a}>
              <motion.circle r={7} fill="#B8B2A8" initial={{ cx: fx, cy: fy, opacity: 1 }}
                animate={gravity && !still ? { cx: [fx, nx], cy: [fy, ny], opacity: [1, 1, 0] } : { cx: (fx + nx) / 2, cy: (fy + ny) / 2, opacity: 1 }}
                transition={gravity && !still ? { ...loop(2, i * 0.15), ease: 'easeIn' } : fade} />
              <path d={`M${ax} ${ay}L${bx} ${by}M${h1x} ${h1y}L${bx} ${by}L${h2x} ${h2y}`} stroke={ARROW} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
          )
        })}
        <circle cx={E.x} cy={E.y} r={8} fill={ARROW} />
        <text x={E.x} y={E.y + 28} textAnchor="middle" fontSize="14" fontWeight="900" fill={TEXT}>中心</text>
        <text x={E.x} y={E.y + 44} textAnchor="middle" fontSize="12" fontWeight="800" fill={TEXT}>Centre</text>
      </motion.g>

      {/* Spin: a curved arrow shows the Earth turning; the bulge is drawn much bigger than it really is. */}
      <motion.g initial={false} animate={{ opacity: spin ? 1 : 0 }} transition={fade}>
        <path d={`M${E.x - 80} ${E.y - E.r - 24}Q${E.x} ${E.y - E.r - 50} ${E.x + 80} ${E.y - E.r - 24}`} fill="none" stroke={ARROW} strokeWidth="5" strokeLinecap="round" />
        <path d={`M${E.x + 66} ${E.y - E.r - 38}L${E.x + 82} ${E.y - E.r - 23}L${E.x + 62} ${E.y - E.r - 16}`} fill="none" stroke={ARROW} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${E.x - E.r - 26} ${E.y}H${E.x - E.r - 12}`} stroke={SOFT} strokeWidth="2" />
        <text x={50} y={E.y - 4} textAnchor="middle" fontSize="14" fontWeight="900" fill={TEXT}>赤道</text>
        <text x={50} y={E.y + 12} textAnchor="middle" fontSize="12" fontWeight="800" fill={SOFT}>Equator</text>
        <text x={50} y={E.y + 34} textAnchor="middle" fontSize="11" fontWeight="800" fill={SOFT}>畫得比較誇張</text>
        <text x={50} y={E.y + 48} textAnchor="middle" fontSize="11" fontWeight="800" fill={SOFT}>Not to scale</text>
      </motion.g>

      {/* The small lumpy asteroid, with short weak arrows; Saturn comes in for it on the deeper fact. */}
      <motion.g initial={false} animate={{ opacity: saturn ? 0 : asteroid ? 1 : 0.5 }} transition={fade}>
        <motion.g initial={{ y: 0 }} animate={asteroid && !still ? { y: [0, -8, 0] } : { y: 0 }}
          transition={asteroid && !still ? loop(2.4) : fade}>
          <path d={LUMPY} fill="#9A8E80" stroke="#6E6458" strokeWidth="3" />
          <circle cx={A.x - 14} cy={A.y - 8} r={8} fill="#7F7468" />
          <circle cx={A.x + 20} cy={A.y + 14} r={6} fill="#7F7468" />
          <circle cx={A.x + 8} cy={A.y - 22} r={4} fill="#7F7468" />
        </motion.g>
        <text x={A.x} y={A.y + 88} textAnchor="middle" fontSize="16" fontWeight="900" fill={TEXT}>小行星</text>
        <text x={A.x} y={A.y + 105} textAnchor="middle" fontSize="13" fontWeight="800" fill={SOFT}>Asteroid</text>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: asteroid ? 1 : 0 }} transition={fade}>
        {[[-82, 0], [82, 0], [0, -74], [0, 74]].map(([dx, dy]) => {
          const len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len
          const [sx, sy] = [A.x + dx, A.y + dy], [ex, ey] = [A.x + dx - ux * 16, A.y + dy - uy * 16]
          return <path key={`${dx}${dy}`} d={`M${sx} ${sy}L${ex} ${ey}`} stroke={ARROW} strokeWidth="3" strokeLinecap="round" opacity={0.7} />
        })}
        <rect x={440} y={18} width={164} height={46} rx={14} fill="#FFFFFF" opacity={0.15} />
        <text x={522} y={38} textAnchor="middle" fontSize="14" fontWeight="900" fill={TEXT}>重力太弱</text>
        <text x={522} y={55} textAnchor="middle" fontSize="12" fontWeight="800" fill={SOFT}>Gravity too weak</text>
      </motion.g>

      {/* The deeper fact: Saturn, big, spinning fast, much wider in the middle. */}
      <motion.g initial={false} animate={{ opacity: saturn ? 1 : 0 }} transition={fade}>
        <ellipse cx={A.x} cy={A.y} rx={108} ry={22} fill="none" stroke="#E3D3AE" strokeWidth="10" opacity={0.8} />
        <ellipse cx={A.x} cy={A.y} rx={74} ry={66} fill="#E2C48B" />
        <g clipPath="url(#re-saturn)">
          {[-40, -14, 14, 40].map((dy) => <path key={dy} d={`M${A.x - 80} ${A.y + dy}H${A.x + 80}`} stroke="#C9A465" strokeWidth="6" />)}
        </g>
        <path d={`M${A.x - 108} ${A.y}A108 22 0 0 0 ${A.x + 108} ${A.y}`} fill="none" stroke="#E3D3AE" strokeWidth="10" />
        <text x={A.x} y={A.y + 104} textAnchor="middle" fontSize="16" fontWeight="900" fill={TEXT}>土星</text>
        <text x={A.x} y={A.y + 121} textAnchor="middle" fontSize="13" fontWeight="800" fill={SOFT}>Saturn</text>
      </motion.g>

      {saturn ? <Label text={DEEPER_LABEL} /> : LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
