import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A bird flies over green hills, seen from the side, facing right. `wings` holds its wing out in a glide
// and shows a wing cut across on the right: air pushed down by the tilted wing, and a big yellow lift
// arrow. `flap` makes the wing beat; on each downstroke blue arrows push air down and back, and green
// arrows show the bird going up and forward. `bones` shows its big chest muscle on the breastbone, and a
// magnifying glass on a hollow bone with thin struts inside. The deeper fact (大 only) shows the air sacs
// round the lungs filling and emptying, with bars for 20% of a bird and 5% of a person. Nothing moves on
// its own when the device asks for reduced motion. The band below y = 374 is left for the label.

const LABELS: Record<string, string> = {
  wings: '翅膀產生升力 Wings make lift',
  flap: '往下拍，空氣往後推 Flap down, push air back',
  bones: '空心的骨頭很輕 Hollow, light bones',
}
const BODY = '#5C8FC9'
const WING = '#3F6FA8'
const GLOW = '#FFD23F'
const AIR = '#2F8FD8'
// The wing, from the shoulder (236 192) up and back to its tip.
const WING_PATH = 'M236 192Q214 128 130 92Q150 118 146 132Q120 120 104 122Q140 150 150 170Q196 196 240 206Z'
const SHOULDER = { transformBox: 'view-box' as const, originX: '236px', originY: '196px' }

/** An arrow from (x1, y1) to (x2, y2), with its head at the end. */
function Arrow({ x1, y1, x2, y2, c, w = 6 }: { x1: number; y1: number; x2: number; y2: number; c: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = w * 2.6
  const p = (d: number) => `${x2 - h * Math.cos(a + d)} ${y2 - h * Math.sin(a + d)}`
  return (
    <g>
      <path d={`M${x1} ${y1}L${x2 - Math.cos(a) * h * 0.6} ${y2 - Math.sin(a) * h * 0.6}`} stroke={c} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x2} ${y2}L${p(0.5)}L${p(-0.5)}Z`} fill={c} />
    </g>
  )
}

export default function BirdFlight({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? '氣囊幫鳥呼吸 Air sacs help birds breathe' : LABELS[focus]
  const wings = focus === 'wings' && !deeper
  const flap = focus === 'flap' && !deeper
  const bones = focus === 'bones' && !deeper
  const beat = flap && !still
  const fade = { duration: still ? 0 : 0.5 }
  // One wing beat: up, then the downstroke, in 1.2 s. The air arrows show only on the downstroke.
  const BEAT = 1.2
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一隻在山丘上飛的鳥，旁邊有翅膀的切面、往下推的空氣和空心的骨頭 A bird flying over hills, with a wing cut across, air pushed down, and a hollow bone">
      <rect width="640" height="420" fill="#D8ECF5" />
      {[[90, 60], [560, 300]].map(([x, y]) => (
        <g key={x} fill="#FFFFFF" opacity="0.8">
          <ellipse cx={x} cy={y} rx="44" ry="14" />
          <ellipse cx={x + 18} cy={y - 10} rx="24" ry="14" />
        </g>
      ))}
      <path d="M0 330Q120 290 240 322T480 316T640 312V420H0z" fill="#8CC56E" />
      <path d="M0 352Q160 330 320 350T640 344V420H0z" fill="#6FAE52" />

      {/* the bird bobs a little as it flies */}
      <motion.g animate={still ? { y: 0 } : { y: [0, -6, 0] }}
        transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
        {/* the tail feathers */}
        <path d="M168 214L92 200L100 222L90 238L170 230Z" fill={WING} />
        {/* the body and head */}
        <ellipse cx="236" cy="214" rx="76" ry="38" fill={BODY} />
        <ellipse cx="250" cy="230" rx="50" ry="20" fill="#E9EEF5" />
        <circle cx="306" cy="184" r="27" fill={BODY} />
        <path d="M328 178L362 188L328 196Z" fill="#F2A33A" />
        <circle cx="314" cy="178" r="5" fill="#1C1C1E" />
        <circle cx="315.5" cy="176.5" r="1.6" fill="#FFFFFF" />
        {/* feet tucked under */}
        <path d="M232 250l-10 14M252 250l-8 14" stroke="#C98A3A" strokeWidth="4" strokeLinecap="round" />

        {/* `bones`: the big chest muscle on the breastbone, seen through the body */}
        {bones && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
            <ellipse cx="262" cy="222" rx="34" ry="22" fill="#E9877E" stroke={GLOW} strokeWidth="4" strokeDasharray="8 6" />
            <path d="M232 240Q262 252 296 232" stroke="#FFF6E0" strokeWidth="6" fill="none" strokeLinecap="round" />
            <text x="262" y="292" textAnchor="middle" fill="#2A3A5A" fontSize="15" fontWeight="800">胸肌 Chest muscle</text>
          </motion.g>
        )}

        {/* the deeper fact: air sacs round the lungs fill and empty, like bellows */}
        {deeper && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
            <ellipse cx="264" cy="204" rx="16" ry="11" fill="#E98AA0" />
            {[[226, 214, 20, 13], [292, 216, 14, 10], [200, 206, 14, 9], [250, 230, 18, 9]].map(([x, y, rx, ry], i) => (
              <motion.ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#BFE3FF" stroke="#2F8FD8" strokeWidth="2"
                style={{ transformBox: 'fill-box', originX: '50%', originY: '50%' }}
                animate={still ? { scale: 1 } : { scale: [0.8, 1.1, 0.8] }}
                transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }} />
            ))}
            <text x="240" y="292" textAnchor="middle" fill="#2A3A5A" fontSize="15" fontWeight="800">氣囊 Air sacs · 肺 Lungs</text>
          </motion.g>
        )}

        {/* the wing: still in a glide, beating for `flap` */}
        <motion.g style={SHOULDER}
          animate={beat ? { rotate: [-18, 34, -18], opacity: 1 } : { rotate: wings ? 8 : -14, opacity: bones || deeper ? 0.35 : 1 }}
          transition={beat ? { duration: BEAT, repeat: Infinity, ease: 'easeInOut' } : { duration: still ? 0 : 0.4 }}>
          <motion.path d={WING_PATH} strokeWidth="5" strokeLinejoin="round" initial={false}
            animate={{ fill: WING, stroke: wings || flap ? GLOW : WING }} transition={fade} />
          <path d="M222 186L176 150M210 176L168 124M196 184L152 160" stroke="#2E5585" strokeWidth="3" strokeLinecap="round" />
        </motion.g>

        {/* `flap`: on the downstroke the wing pushes air down and back, and the bird goes up and forward */}
        {flap && (
          <g>
            {[[180, 260], [214, 268], [148, 252]].map(([x, y], i) => (
              <motion.g key={x} animate={still ? { opacity: 1 } : { opacity: [0.25, 0.25, 1, 0.25] }}
                transition={still ? { duration: 0 } : { duration: BEAT, repeat: Infinity, times: [0, 0.4, 0.75, 1], delay: i * 0.05 }}>
                <Arrow x1={x} y1={y} x2={x - 40} y2={y + 46} c={AIR} />
              </motion.g>
            ))}
            <Arrow x1={372} y1={190} x2={432} y2={190} c="#2E9A4A" w={7} />
            <Arrow x1={306} y1={140} x2={306} y2={92} c="#2E9A4A" w={7} />
            <text x="440" y="176" fill="#1F6A33" fontSize="15" fontWeight="800">往前 Forward</text>
            <text x="320" y="96" fill="#1F6A33" fontSize="15" fontWeight="800">往上 Up</text>
            <text x="96" y="332" fill="#1B5F99" fontSize="15" fontWeight="800">空氣往下、往後 Air down and back</text>
          </g>
        )}
      </motion.g>

      {/* `wings`: the wing cut across, tilted: air goes over and under it and is pushed down; lift pushes up */}
      {wings && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x="384" y="40" width="240" height="220" rx="16" fill="#FFFFFF" opacity="0.75" />
          <text x="504" y="66" textAnchor="middle" fill="#2A3A5A" fontSize="15" fontWeight="800">翅膀切面 A wing cut across</text>
          {['M396 112H436Q500 100 560 126Q592 140 612 166', 'M396 176H452Q540 180 612 214'].map((d) => (
            <motion.path key={d} d={d} stroke={AIR} strokeWidth="4" fill="none" strokeDasharray="10 8"
              animate={still ? { strokeDashoffset: 0 } : { strokeDashoffset: [0, -36] }}
              transition={still ? { duration: 0 } : { duration: 0.8, repeat: Infinity, ease: 'linear' }} />
          ))}
          <path d="M432 146Q462 118 520 132Q566 144 598 172Q520 152 432 146Z" fill={WING} stroke={GLOW} strokeWidth="4" strokeLinejoin="round" />
          <motion.g animate={still ? { y: 0 } : { y: [0, -6, 0] }}
            transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
            <Arrow x1={500} y1={138} x2={500} y2={84} c="#E8A33A" w={9} />
            <text x="520" y="100" fill="#8A5A00" fontSize="16" fontWeight="900">升力 Lift</text>
          </motion.g>
          <text x="504" y="248" textAnchor="middle" fill="#1B5F99" fontSize="15" fontWeight="800">空氣被往下推 Air pushed down</text>
        </motion.g>
      )}

      {/* `bones`: a magnifying glass on a wing bone: hollow, with thin struts inside */}
      {bones && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <path d="M214 160L410 150" stroke={GLOW} strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="500" cy="150" r="92" fill="#F4F8FC" stroke="#4A5A6A" strokeWidth="9" />
          <path d="M566 216l40 40" stroke="#4A5A6A" strokeWidth="14" strokeLinecap="round" />
          <rect x="422" y="122" width="156" height="56" rx="26" fill="#F6EBD2" stroke="#C9B48A" strokeWidth="3" />
          <rect x="432" y="132" width="136" height="36" rx="16" fill="#E4F1FB" />
          <path d="M440 168L458 132L476 168L494 132L512 168L530 132L548 168L564 134" stroke="#D8C49A" strokeWidth="4" fill="none" strokeLinejoin="round" />
          <text x="500" y="270" textAnchor="middle" fill="#2A3A5A" fontSize="15" fontWeight="800">空心的骨頭 A hollow bone</text>
        </motion.g>
      )}

      {/* the deeper fact: how much of the body is for breathing, a bird and a person */}
      {deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x="384" y="64" width="244" height="132" rx="16" fill="#FFFFFF" opacity="0.85" />
          <text x="506" y="90" textAnchor="middle" fill="#2A3A5A" fontSize="14" fontWeight="800">呼吸系統 Breathing system</text>
          {([['鳥 Bird', 20, 126], ['人 Person', 5, 170]] as const).map(([name, n, y]) => (
            <g key={name}>
              <text x="398" y={y + 5} fill="#2A3A5A" fontSize="14" fontWeight="800">{name}</text>
              <rect x="472" y={y - 11} width="100" height="22" rx="6" fill="#E4EAF0" />
              <rect x="472" y={y - 11} width={n * 5} height="22" rx="6" fill="#2F8FD8" />
              <text x="580" y={y + 6} fill="#1B5F99" fontSize="15" fontWeight="900">{n}%</text>
            </g>
          ))}
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
