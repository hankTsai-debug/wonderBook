import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Two food chains, each a row of pictures joined by arrows that mean "is eaten by": on land, grass, a
// grasshopper, a frog and a heron; in the sea, phytoplankton, krill, a small fish and a seal. The sun
// shines on both. `plants` lights the sun, its rays and the two plants at the start of each chain. `eaters`
// lights the land chain one link after another, with 草食 and 肉食 tags. `ocean` does the same in the sea. The
// deeper fact (大 only) shows mushrooms and tiny bacteria breaking down a fallen leaf, and an arrow carrying
// nutrients back to the grass. Nothing is caught or hurt: the arrows tell the story. Nothing moves on its own
// when the device asks for reduced motion. The band below y = 374 is left for the label.

const LABELS: Record<string, string> = {
  plants: '植物用陽光做食物 Plants make food from sunlight',
  eaters: '草食動物和肉食動物 Plant-eaters and meat-eaters',
  ocean: '海裡的食物鏈 A food chain in the sea',
}
const GLOW = '#FFD23F'
const X = [84, 248, 412, 572]
const LAND_Y = 160
const SEA_Y = 300

/** An arrow pointing right, from the eaten to the eater. It lights and flows when its chain is lit. */
function Link({ x, y, lit, n, still, len = 52 }: { x: number; y: number; lit: boolean; n: number; still: boolean; len?: number }) {
  const c = lit ? '#E8A33A' : '#7A8A7A'
  return (
    <motion.g initial={false} animate={{ opacity: lit ? 1 : 0.55 }} transition={{ duration: still ? 0 : 0.4, delay: lit && !still ? n * 0.5 : 0 }}>
      <path d={`M${x} ${y}h${len}`} stroke={c} strokeWidth="7" strokeLinecap="round" />
      <path d={`M${x + len + 14} ${y}l-18 -12v24z`} fill={c} />
      {lit && !still && (
        <motion.circle cx={x} cy={y} r="5" fill="#FFFFFF"
          animate={{ cx: [x, x + len], opacity: [0, 1, 0] }} transition={{ duration: 1.2, repeat: Infinity, delay: n * 0.5 }} />
      )}
    </motion.g>
  )
}

/** A dashed ring round one picture in a chain, appearing one after another. */
function Ring({ x, y, r, show, n, still }: { x: number; y: number; r: number; show: boolean; n: number; still: boolean }) {
  if (!show) return null
  return (
    <motion.circle cx={x} cy={y} r={r} fill="none" stroke={GLOW} strokeWidth="4" strokeDasharray="8 7"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : n * 0.5 }} />
  )
}

function Name({ x, y, text }: { x: number; y: number; text: string }) {
  return <text x={x} y={y} textAnchor="middle" fill="#24372A" fontSize="13" fontWeight="800">{text}</text>
}

function Tag({ x, y, text, c }: { x: number; y: number; text: string; c: string }) {
  return (
    <g>
      <rect x={x - 52} y={y - 15} width="104" height="22" rx="11" fill={c} />
      <text x={x} y={y + 1} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">{text}</text>
    </g>
  )
}

export default function FoodChain({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? '分解後變回養分 Broken down into nutrients' : LABELS[focus]
  const plants = focus === 'plants' && !deeper
  const eaters = focus === 'eaters' && !deeper
  const ocean = focus === 'ocean' && !deeper
  const fade = { duration: still ? 0 : 0.5 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="兩條食物鏈：草、蚱蜢、青蛙、鷺鷥；浮游植物、磷蝦、小魚、海豹，箭頭表示被誰吃 Two food chains: grass, a grasshopper, a frog and a heron; phytoplankton, krill, a small fish and a seal, with arrows meaning is eaten by">
      <rect width="640" height="420" fill="#DDF0F8" />
      {/* the land: a meadow strip */}
      <rect y="196" width="640" height="38" fill="#9CCB6E" />
      {/* the sea */}
      <rect y="234" width="640" height="140" fill="#5FAFD6" />
      <path d="M0 234q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0v6H0z" fill="#8FCBE8" />

      {/* the sun, and its rays to the plants at the start of each chain */}
      <motion.circle cx="40" cy="40" r="26" initial={false} animate={{ fill: plants ? '#FFC21A' : '#FFDB6A' }} transition={fade} />
      {plants && (
        <motion.g initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0.4, 1, 0.4] }}
          transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity }}>
          <path d="M60 64L80 128M54 70L82 270" stroke={GLOW} strokeWidth="6" strokeLinecap="round" strokeDasharray="4 10" />
        </motion.g>
      )}
      <text x="624" y="28" textAnchor="end" fill="#3A4A3A" fontSize="14" fontWeight="800">→ 被誰吃 is eaten by</text>

      {/* the land chain */}
      {/* grass, with a little flower */}
      <g>
        {[-24, -14, -4, 6, 16, 26].map((dx, i) => (
          <motion.path key={dx} d={`M${X[0] + dx} 200q${i % 2 ? 6 : -6} -34 ${i % 2 ? 2 : -2} -${54 + (i % 3) * 8}`} strokeWidth="7" strokeLinecap="round" fill="none"
            initial={false} animate={{ stroke: plants ? '#3FB04A' : '#4E9A3E' }} transition={fade} />
        ))}
        <circle cx={X[0] + 20} cy="140" r="7" fill="#FF8FB1" />
      </g>
      {/* a grasshopper */}
      <g>
        <ellipse cx={X[1]} cy="176" rx="34" ry="12" fill="#7DBA3A" />
        <circle cx={X[1] + 32} cy="170" r="10" fill="#7DBA3A" />
        <circle cx={X[1] + 36} cy="167" r="2.6" fill="#1C1C1E" />
        <path d={`M${X[1] - 6} 172L${X[1] - 26} 146L${X[1] - 40} 190`} stroke="#5E9A2A" strokeWidth="5" fill="none" strokeLinejoin="round" />
        <path d={`M${X[1] + 34} 162q10 -24 26 -30`} stroke="#5E9A2A" strokeWidth="2.5" fill="none" />
        <path d={`M${X[1] + 10} 186l4 14M${X[1] + 20} 186l6 14`} stroke="#5E9A2A" strokeWidth="3" />
      </g>
      {/* a frog */}
      <g>
        <ellipse cx={X[2]} cy="178" rx="30" ry="20" fill="#5DBB4A" />
        <circle cx={X[2] - 12} cy="158" r="9" fill="#5DBB4A" />
        <circle cx={X[2] + 12} cy="158" r="9" fill="#5DBB4A" />
        <circle cx={X[2] - 12} cy="157" r="4" fill="#1C1C1E" />
        <circle cx={X[2] + 12} cy="157" r="4" fill="#1C1C1E" />
        <path d={`M${X[2] - 12} 184q12 8 24 0`} stroke="#2E6A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx={X[2] - 30} cy="194" rx="12" ry="5" fill="#4FAE3E" />
        <ellipse cx={X[2] + 30} cy="194" rx="12" ry="5" fill="#4FAE3E" />
      </g>
      {/* a heron */}
      <g>
        <path d={`M${X[3] - 4} 166L${X[3] - 8} 204M${X[3] + 6} 166L${X[3] + 8} 204`} stroke="#C98A3A" strokeWidth="3" />
        <ellipse cx={X[3]} cy="150" rx="26" ry="16" fill="#B9C2CC" />
        <path d={`M${X[3] - 24} 150l-18 8l18 0z`} fill="#8C96A0" />
        <path d={`M${X[3] + 16} 142q16 -18 -2 -34q-10 -12 8 -24`} stroke="#B9C2CC" strokeWidth="9" fill="none" strokeLinecap="round" />
        <circle cx={X[3] + 24} cy="82" r="9" fill="#B9C2CC" />
        <circle cx={X[3] + 27} cy="80" r="2.4" fill="#1C1C1E" />
        <path d={`M${X[3] + 31} 80l26 4l-26 3z`} fill="#E8B23A" />
      </g>
      {[['草 Grass', 0], ['蚱蜢 Grasshopper', 1], ['青蛙 Frog', 2], ['鷺鷥 Heron', 3]].map(([t, i]) => (
        <Name key={i} x={X[i as number]} y={224} text={t as string} />
      ))}
      {[0, 1, 2].map((i) => <Link key={i} x={X[i] + 46} y={LAND_Y + 10} lit={eaters} n={i} still={still} />)}
      <Ring x={X[0]} y={164} r={40} show={plants} n={0} still={still} />
      {[0, 1, 2, 3].map((i) => <Ring key={i} x={X[i]} y={i === 3 ? 142 : 166} r={i === 3 ? 62 : 40} show={eaters} n={i} still={still} />)}
      {eaters && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : 0.6 }}>
          <Tag x={X[1]} y={110} text="草食 Herbivore" c="#4E8A2E" />
          <Tag x={X[2]} y={110} text="肉食 Carnivore" c="#B35A2A" />
        </motion.g>
      )}

      {/* the sea chain */}
      {/* phytoplankton: tiny green plants, drawn very big */}
      <g>
        {[[-20, -8, 9], [8, -16, 7], [18, 8, 10], [-8, 14, 8], [-26, 18, 6], [26, -10, 6]].map(([dx, dy, r]) => (
          <motion.circle key={`${dx}${dy}`} cx={X[0] + dx} cy={SEA_Y + dy} r={r} stroke="#2E7A3A" strokeWidth="2"
            initial={false} animate={{ fill: plants ? '#7FE08A' : '#8FC96A' }} transition={fade} />
        ))}
      </g>
      {/* krill */}
      <g>
        <path d={`M${X[1] - 34} ${SEA_Y}q20 -18 52 -8q14 6 16 14q-30 10 -68 -6z`} fill="#F28A7A" />
        <circle cx={X[1] + 30} cy={SEA_Y - 2} r="4" fill="#1C1C1E" />
        <path d={`M${X[1] + 34} ${SEA_Y - 4}q10 -14 20 -14M${X[1] + 34} ${SEA_Y - 2}q10 -4 18 0`} stroke="#E0705A" strokeWidth="2" fill="none" />
        {[-20, -10, 0, 10].map((dx) => <path key={dx} d={`M${X[1] + dx} ${SEA_Y + 6}l-2 10`} stroke="#E0705A" strokeWidth="2.5" />)}
      </g>
      {/* a small fish */}
      <g>
        <ellipse cx={X[2]} cy={SEA_Y} rx="32" ry="15" fill="#C9D6E2" />
        <path d={`M${X[2] - 30} ${SEA_Y}l-20 -14v28z`} fill="#A9B8C8" />
        <circle cx={X[2] + 18} cy={SEA_Y - 4} r="3.5" fill="#1C1C1E" />
      </g>
      {/* a seal */}
      <g>
        <ellipse cx={X[3] - 6} cy={SEA_Y + 6} rx="46" ry="20" fill="#7E8A96" />
        <circle cx={X[3] + 36} cy={SEA_Y - 8} r="17" fill="#7E8A96" />
        <circle cx={X[3] + 40} cy={SEA_Y - 12} r="3.5" fill="#1C1C1E" />
        <circle cx={X[3] + 51} cy={SEA_Y - 6} r="3" fill="#2A2A2E" />
        <path d={`M${X[3] - 50} ${SEA_Y + 6}l-16 -12l4 18z`} fill="#6A7682" />
        <ellipse cx={X[3] + 4} cy={SEA_Y + 24} rx="14" ry="6" fill="#6A7682" />
      </g>
      {[['浮游植物 Phytoplankton', 0], ['磷蝦 Krill', 1], ['小魚 Small fish', 2], ['海豹 Seal', 3]].map(([t, i]) => (
        <g key={i}>
          <rect x={X[i as number] - 74} y={SEA_Y + 38} width="148" height="20" rx="10" fill="#FFFFFF" opacity="0.7" />
          <Name x={X[i as number]} y={SEA_Y + 53} text={t as string} />
        </g>
      ))}
      {[0, 1, 2].map((i) => <Link key={i} x={X[i] + [46, 58, 38][i]} y={SEA_Y} lit={ocean} n={i} still={still} len={[42, 32, 34][i]} />)}
      <Ring x={X[0]} y={SEA_Y} r={34} show={plants} n={0} still={still} />
      {[0, 1, 2, 3].map((i) => <Ring key={i} x={i === 3 ? X[i] + 4 : X[i]} y={i === 3 ? SEA_Y - 6 : SEA_Y} r={i === 3 ? 48 : 36} show={ocean} n={i} still={still} />)}

      {/* the deeper fact: mushrooms and bacteria break down a fallen leaf, and the nutrients go back to the grass */}
      {deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x="120" y="22" width="210" height="72" rx="14" fill="#FFFFFF" opacity="0.85" />
          <path d="M140 76q20 -16 44 -4q-20 12 -44 4z" fill="#B08A3A" />
          {[[236, 80, 12], [262, 82, 9]].map(([x, y, r]) => (
            <g key={x}>
              <rect x={x - 3} y={y - 4} width="6" height="12" fill="#F4ECD8" />
              <path d={`M${x - r} ${y - 2}q${r} -${r * 1.6} ${r * 2} 0z`} fill="#C4553A" />
            </g>
          ))}
          {[[170, 62], [190, 68], [156, 70], [290, 74], [304, 66], [316, 80]].map(([x, y], i) => (
            <motion.circle key={i} cx={x} cy={y} r="3" fill="#6A4AA8"
              animate={still ? { opacity: 1 } : { opacity: [0.3, 1, 0.3] }}
              transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
          ))}
          <text x="225" y="44" textAnchor="middle" fill="#3A2A5A" fontSize="13" fontWeight="800">真菌和細菌 Fungi and bacteria</text>
          <path d="M128 86Q104 96 100 118" stroke="#8A5AC8" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="8 6" />
          <path d="M92 114l8 16l10 -14z" fill="#8A5AC8" />
          <text x="126" y="120" fill="#5A3A8A" fontSize="13" fontWeight="800">養分 Nutrients</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
