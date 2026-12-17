import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// The Sun with a tilted Earth at two places on its orbit: June on the left, December on the right.
// The axis points the same way in both, so in June the north half (and Taiwan, the yellow dot)
// leans toward the Sun and in December it leans away. `tilt` shines sunlight on each Earth,
// `not-distance` marks the closest point in January and opens a summer beach on the south half,
// and `noon-sun` changes to the ground on the Tropic of Cancer at noon in June and December.

const SUN = { x: 340, y: 190, r: 44 }
const ORBIT = { cx: 310, cy: 190, rx: 240, ry: 80 }
const R = 38
const TILT = 23.5
const STARS = [[40, 40], [150, 70], [250, 30], [420, 110], [600, 120], [30, 380], [200, 330], [330, 390], [610, 30], [110, 270]]
const rad = (d: number) => (d * Math.PI) / 180

/** Where Taiwan sits on the Earth before it is tilted: about 23° north, on the side facing the Sun. */
const taiwan = (side: 1 | -1) => ({ x: side * 0.8 * R * Math.cos(rad(TILT)), y: -R * Math.sin(rad(TILT)) })

function Earth({ x, y, sunSide, glow }: { x: number; y: number; sunSide: 1 | -1; glow: boolean }) {
  const tw = taiwan(sunSide)
  // The night half is on the side away from the Sun. It does not tilt with the Earth.
  const night = sunSide === 1
    ? `M${x} ${y - R}A${R} ${R} 0 0 0 ${x} ${y + R}Z`
    : `M${x} ${y - R}A${R} ${R} 0 0 1 ${x} ${y + R}Z`
  return (
    <g>
      <g transform={`rotate(${TILT} ${x} ${y})`}>
        <circle cx={x} cy={y} r={R} fill="#2F7FD0" />
        <path d={`M${x - 26} ${y - 22}c10-8 24-6 30 2c-6 10-20 12-30-2zM${x + 4} ${y + 8}c10-4 20 2 18 12c-8 4-16 0-18-12z`} fill="#4F9A45" />
        <line x1={x - R} x2={x + R} y1={y} y2={y} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth="2" strokeDasharray="4 4" />
        <motion.line x1={x} x2={x} y1={y - R - 14} y2={y + R + 14} strokeLinecap="round" initial={false}
          animate={{ stroke: glow ? '#FFD76A' : '#FFFFFF', strokeWidth: glow ? 5 : 3 }} />
        <text x={x} y={y - R - 18} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">北 N</text>
      </g>
      <path d={night} fill="#0A0F2A" opacity={0.55} />
      {/* Taiwan, drawn after the night half so it stays easy to see. */}
      <g transform={`rotate(${TILT} ${x} ${y})`}>
        <circle cx={x + tw.x} cy={y + tw.y} r={5} fill="#FFD76A" stroke="#33291F" strokeWidth="1.5" />
      </g>
    </g>
  )
}

/** A child and a Tropic of Cancer marker on the ground, with their shadows at noon. */
function Ground({ child, marker, shadow, still }: { child: number; marker: number; shadow: number; still: boolean }) {
  const grow = { duration: still ? 0 : 1.2, delay: still ? 0 : 0.4 }
  return (
    <g>
      {/* Shadows lie on the ground and point away from the Sun. */}
      {shadow > 0 ? (
        <>
          <motion.rect x={child} y={317} height={6} rx={3} fill="#2E4A22" initial={{ width: still ? shadow * 70 : 0 }}
            animate={{ width: shadow * 70 }} transition={grow} />
          <motion.rect x={marker} y={317} height={6} rx={3} fill="#2E4A22" initial={{ width: still ? shadow * 90 : 0 }}
            animate={{ width: shadow * 90 }} transition={grow} />
        </>
      ) : (
        <>
          <ellipse cx={child} cy={320} rx={9} ry={3} fill="#2E4A22" />
          <ellipse cx={marker} cy={320} rx={6} ry={3} fill="#2E4A22" />
        </>
      )}
      {/* The marker: a post with a sign. */}
      <rect x={marker - 4} y={230} width={8} height={90} fill="#8A7B66" />
      <rect x={marker - 48} y={222} width={96} height={38} rx={6} fill="#FFFFFF" stroke="#8A7B66" strokeWidth="3" />
      <text x={marker} y={240} textAnchor="middle" fill="#4A2F00" fontSize="14" fontWeight="900">北回歸線</text>
      <text x={marker} y={254} textAnchor="middle" fill="#4A2F00" fontSize="11" fontWeight="700">Tropic of Cancer</text>
      {/* The child stands with arms down, about 70 high. */}
      <circle cx={child} cy={262} r={12} fill="#F2C9A0" />
      <rect x={child - 10} y={276} width={20} height={28} rx={6} fill="#5B4BB0" />
      <rect x={child - 9} y={302} width={7} height={18} rx={3} fill="#33291F" />
      <rect x={child + 2} y={302} width={7} height={18} rx={3} fill="#33291F" />
    </g>
  )
}

export default function Seasons({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const tilt = focus === 'tilt'
  const near = focus === 'not-distance'
  const noon = focus === 'noon-sun'
  const ease = { duration: still ? 0 : 0.6 }
  const pop = { initial: { opacity: still ? 1 : 0 }, animate: { opacity: 1 }, transition: ease }
  const june = { x: ORBIT.cx - ORBIT.rx, y: ORBIT.cy }
  const dec = { x: ORBIT.cx + ORBIT.rx, y: ORBIT.cy }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img"
      aria-label="太陽、繞著太陽的斜斜地球，和北回歸線上中午的影子 The Sun, the tilted Earth on its orbit, and noon shadows on the Tropic of Cancer">
      <rect width="640" height="420" fill="#121A3D" />
      {/* Space: the Sun and the orbit. It fades out when we go down to the ground. */}
      <motion.g initial={false} animate={{ opacity: noon ? 0 : 1 }} transition={ease}>
        {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}
        <ellipse cx={ORBIT.cx} cy={ORBIT.cy} rx={ORBIT.rx} ry={ORBIT.ry} fill="none" stroke="#8C93C8" strokeWidth="2" strokeDasharray="6 8" />
        {/* Sunlight reaching each Earth. */}
        {tilt && (
          <g>
            {[{ x1: SUN.x - SUN.r, x2: june.x + R }, { x1: SUN.x + SUN.r, x2: dec.x - R }].map(({ x1, x2 }) => (
              <motion.path key={x1} d={`M${x1} ${SUN.y - 16}L${x2} ${SUN.y - 6}L${x2} ${SUN.y + 6}L${x1} ${SUN.y + 16}Z`}
                fill="#FFE38A" initial={{ opacity: still ? 0.85 : 0 }}
                animate={still ? { opacity: 0.85 } : { opacity: [0.7, 1, 0.7] }}
                transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
            ))}
          </g>
        )}
        {/* How close the Earth is in January. */}
        {near && (
          <motion.g {...pop} stroke="#FFD76A" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d={`M${SUN.x + SUN.r + 6} ${SUN.y}H${dec.x - R - 6}`} />
            <path d={`M${SUN.x + SUN.r + 16} ${SUN.y - 8}L${SUN.x + SUN.r + 6} ${SUN.y}L${SUN.x + SUN.r + 16} ${SUN.y + 8}`} />
            <path d={`M${dec.x - R - 16} ${SUN.y - 8}L${dec.x - R - 6} ${SUN.y}L${dec.x - R - 16} ${SUN.y + 8}`} />
          </motion.g>
        )}
        <motion.circle cx={SUN.x} cy={SUN.y} fill="#FFD76A" stroke="#F6B13D" strokeWidth="5" initial={false}
          animate={{ r: tilt ? SUN.r + 4 : SUN.r }} transition={{ type: 'spring', stiffness: 160, damping: 12 }} />
        <Earth x={june.x} y={june.y} sunSide={1} glow={tilt} />
        <Earth x={dec.x} y={dec.y} sunSide={-1} glow={tilt} />
        <text x={june.x} y={june.y - R - 40} textAnchor="middle" className="label">6月 June</text>
        <text x={dec.x} y={dec.y - R - 40} textAnchor="middle" className="label">12月 Dec</text>
        <g>
          <circle cx={26} cy={400} r={6} fill="#FFD76A" stroke="#33291F" strokeWidth="1.5" />
          <text x={40} y={406} fill="#FFFFFF" fontSize="16" fontWeight="900">臺灣 Taiwan</text>
        </g>
        {tilt && (
          <motion.g {...pop}>
            <text x={20} y={300} className="label">北半球斜向太陽：夏天</text>
            <text x={20} y={326} className="label">North half leans in: summer</text>
            <text x={620} y={340} textAnchor="end" className="label">北半球斜離太陽：冬天</text>
            <text x={620} y={366} textAnchor="end" className="label">North half leans away: winter</text>
          </motion.g>
        )}
        {near && (
          <motion.g {...pop}>
            <text x={620} y={36} textAnchor="end" className="label">1月離太陽最近，臺灣卻是冬天</text>
            <text x={620} y={62} textAnchor="end" className="label">Closest in January, but winter in Taiwan</text>
            {/* A peek at the south half: summer on a beach, with a Christmas tree. */}
            <line x1={dec.x} y1={dec.y + R - 4} x2={dec.x} y2={272} stroke="#FFD76A" strokeWidth="3" strokeDasharray="5 5" />
            <svg x={400} y={272} width={220} height={140} viewBox="0 0 220 140">
              <rect width="220" height="140" rx="14" fill="#BFE6F2" />
              <path d="M0 98H220V126a14 14 0 0 1-14 14H14A14 14 0 0 1 0 126z" fill="#3C9AD0" />
              <path d="M0 112c50-12 110-14 220-4V126a14 14 0 0 1-14 14H14A14 14 0 0 1 0 126z" fill="#F2D49B" />
              <path d="M58 84L42 110H74zM58 72L46 92H70zM58 62L50 78H66z" fill="#3D7A2E" />
              <rect x="55" y="110" width="6" height="10" fill="#6D4C2F" />
              <circle cx="58" cy="60" r="4" fill="#FFD76A" />
              <circle cx="52" cy="98" r="3" fill="#E8503A" /><circle cx="64" cy="84" r="3" fill="#E8503A" />
              <path d="M150 84a26 26 0 0 1 52 0z" fill="#E8503A" />
              <line x1="176" y1="84" x2="176" y2="118" stroke="#6D4C2F" strokeWidth="3" />
              <rect x="1.5" y="1.5" width="217" height="137" rx="13" fill="none" stroke="#FFD76A" strokeWidth="3" />
            </svg>
            <text x={510} y={296} textAnchor="middle" className="label dark">南半球是夏天</text>
            <text x={510} y={316} textAnchor="middle" className="label dark" fontSize="14">Summer in the south</text>
          </motion.g>
        )}
      </motion.g>
      {/* On the ground: the Tropic of Cancer at noon, in June and in December. */}
      {noon && (
        <motion.g {...pop}>
          <rect width="640" height="320" fill="#BFE6F2" />
          <rect y="320" width="640" height="100" fill="#4F9A45" />
          <line x1={320} y1={0} x2={320} y2={420} stroke="#FFFFFF" strokeWidth="4" />
          {/* June: the noon Sun is almost straight overhead. */}
          <circle cx={200} cy={110} r={26} fill="#FFD76A" stroke="#F6B13D" strokeWidth="4" />
          <Ground child={200} marker={100} shadow={0} still={still} />
          {/* December: the noon Sun is lower, so shadows are longer. */}
          <circle cx={360} cy={190} r={26} fill="#FFD76A" stroke="#F6B13D" strokeWidth="4" />
          <Ground child={400} marker={510} shadow={1} still={still} />
          <text x={16} y={34} className="label dark">6月中午</text>
          <text x={16} y={56} className="label dark">June noon</text>
          <text x={624} y={34} textAnchor="end" className="label dark">12月中午</text>
          <text x={624} y={56} textAnchor="end" className="label dark">December noon</text>
          <text x={160} y={366} textAnchor="middle" className="label">幾乎沒有影子</text>
          <text x={160} y={394} textAnchor="middle" className="label">Almost no shadow</text>
          <text x={480} y={366} textAnchor="middle" className="label">影子比較長</text>
          <text x={480} y={394} textAnchor="middle" className="label">Longer shadow</text>
        </motion.g>
      )}
    </svg>
  )
}
