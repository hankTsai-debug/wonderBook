import { motion, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A red kangaroo mother on red earth, with spinifex grass and a eucalyptus tree, and a joey in her
// pouch. `tail` bends her forward to graze, so her front paws and her thick tail hold her up while the
// tail glows, `pouch` rings the pouch while the joey peeks out and back in, and `legs` makes her hop
// on her big back legs, with an arrow for the long jump. The deeper fact (大 only) measures her tail:
// up to 1 metre. Nothing moves on its own when the device asks for reduced motion. The band below
// y = 374 is left for the label.

const FUR = '#C0653A'
const DARK = '#8E4424'
const LABELS: Record<string, string> = {
  tail: '尾巴像第五隻腳 The tail is like a fifth leg',
  pouch: '育兒袋 The pouch',
  legs: '大後腳一跳很遠 Big back legs hop far',
}
const TUFTS = [[60, 346], [150, 352], [470, 350], [600, 344], [540, 360]]

export default function RedKangaroo({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const clip = `roo${useId().replace(/[^\w-]/g, '')}`
  const label = deeper ? '尾巴最長 1 公尺 Its tail is up to 1 metre long' : LABELS[focus]
  const tail = focus === 'tail' && !deeper
  const pouch = focus === 'pouch' && !deeper
  const legs = focus === 'legs' && !deeper
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="紅土草原上的紅袋鼠媽媽和育兒袋裡的寶寶 A red kangaroo mother on red earth, with a joey in her pouch">
      <rect width="640" height="420" fill="#FBE3BE" />
      <circle cx="90" cy="70" r="32" fill="#FFC94A" />
      <path d="M0 300q160 -40 320 -10t320 -6V420H0z" fill="#D9874E" />
      <rect y="340" width="640" height="80" fill="#B5532B" />
      {/* a eucalyptus tree: pale bark and thin grey-green leaves */}
      <path d="M548 340l6 -170l14 0l6 170z" fill="#E8DCC8" />
      <path d="M560 200l-46 -50M562 190l40 -56" stroke="#E8DCC8" strokeWidth="9" strokeLinecap="round" />
      {[[500, 130], [540, 110], [590, 120], [620, 150], [520, 160], [575, 150]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="40" ry="22" fill="#8FAF94" />
      ))}
      {/* spinifex: round spiky tufts of grass */}
      {TUFTS.map(([x, y]) => (
        <g key={x}>
          {[-60, -35, -12, 12, 35, 60].map((a) => (
            <path key={a} d={`M${x} ${y}l${Math.sin((a * Math.PI) / 180) * 26} ${-Math.cos((a * Math.PI) / 180) * 26}`} stroke="#C9B458" strokeWidth="3" strokeLinecap="round" />
          ))}
        </g>
      ))}

      {/* `legs`: the long hop, an arrow over the ground */}
      {legs && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <path d="M150 300Q300 120 470 300" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="10 8" fill="none" strokeLinecap="round" />
          <path d="M452 286l18 14l2 -22" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="210" y="170" textAnchor="middle" fill="#7A2E10" fontSize="20" fontWeight="900">7 公尺+ 7 m+</text>
        </motion.g>
      )}

      {/* the kangaroo: she hops on `legs` */}
      <motion.g
        animate={legs && !still ? { y: [0, -70, 0, 0], x: [0, 30, 60, 0] } : { y: 0, x: 0 }}
        transition={legs && !still ? { duration: 2.2, times: [0, 0.3, 0.6, 1], repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}>
        {/* the thick tail rests on the ground behind her */}
        <path d="M282 282C230 300 170 330 112 350L110 360C180 356 250 336 300 312z" fill={tail ? '#E07A45' : FUR}
          stroke={tail || deeper ? '#FFD23F' : 'none'} strokeWidth="5" />
        {/* big back legs and long feet */}
        <ellipse cx="292" cy="300" rx="52" ry="40" fill={FUR} stroke={legs ? '#FFD23F' : 'none'} strokeWidth="5" />
        <path d="M290 330L278 352L366 358L368 348L304 336z" fill={DARK} stroke={legs ? '#FFD23F' : 'none'} strokeWidth="4" strokeLinejoin="round" />
        {/* the upper body bends forward on `tail`, so the front paws reach the ground */}
        <motion.g style={{ transformBox: 'view-box', originX: '300px', originY: '300px' }} initial={false}
          animate={{ rotate: tail ? 60 : 0 }} transition={{ duration: still ? 0 : 0.9 }}>
          <ellipse cx="318" cy="225" rx="44" ry="82" fill={FUR} transform="rotate(14 318 225)" />
          <ellipse cx="330" cy="236" rx="26" ry="60" fill="#E3A57E" transform="rotate(14 330 236)" />
          {/* the pouch, with the joey inside: only the part above the pouch's lip shows */}
          <clipPath id={clip}><rect x="280" y="0" width="140" height="272" /></clipPath>
          <g clipPath={`url(#${clip})`}>
          <motion.g initial={{ y: 44 }} animate={pouch ? (still ? { y: 0 } : { y: [44, 0, 0, 44] }) : { y: 44 }}
            transition={pouch && !still ? { duration: 3, times: [0, 0.3, 0.7, 1], repeat: Infinity } : { duration: 0.4 }}>
            <ellipse cx="331" cy="246" rx="13" ry="7" fill={FUR} transform="rotate(-70 331 246)" />
            <ellipse cx="352" cy="246" rx="13" ry="7" fill={FUR} transform="rotate(-50 352 246)" />
            <circle cx="344" cy="262" r="17" fill={FUR} />
            <ellipse cx="358" cy="266" rx="10" ry="7" fill="#E3A57E" />
            <circle cx="349" cy="257" r="3" fill="#1C1C1E" />
            <circle cx="366" cy="265" r="2.5" fill="#1C1C1E" />
          </motion.g>
          </g>
          <path d="M306 274Q340 300 372 266" stroke={DARK} strokeWidth="6" fill="#E3A57E" strokeLinecap="round" />
          {pouch && (
            <motion.ellipse cx="342" cy="272" rx="46" ry="30" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="8 7"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.4 }} />
          )}
          {/* short front arms with small paws */}
          <path d="M352 190Q378 210 372 242" stroke={FUR} strokeWidth="14" strokeLinecap="round" fill="none" />
          <circle cx="372" cy="244" r="7" fill={DARK} />
          {/* the head: long ears, a long snout, a dark nose */}
          <ellipse cx="333" cy="98" rx="8" ry="26" fill={FUR} transform="rotate(-12 333 98)" />
          <ellipse cx="352" cy="96" rx="8" ry="26" fill={FUR} transform="rotate(10 352 96)" />
          <ellipse cx="333" cy="98" rx="4" ry="18" fill="#E3A57E" transform="rotate(-12 333 98)" />
          <ellipse cx="345" cy="132" rx="28" ry="23" fill={FUR} />
          <ellipse cx="376" cy="140" rx="24" ry="14" fill={FUR} />
          <ellipse cx="398" cy="137" rx="6" ry="5" fill="#2A1A10" />
          <circle cx="352" cy="124" r="5" fill="#1C1C1E" />
          <circle cx="353.5" cy="122.5" r="1.6" fill="#FFFFFF" />
          <path d="M378 152q8 4 16 -2" stroke={DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </motion.g>
      </motion.g>

      {/* the deeper fact: a measuring tape along the tail */}
      {deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d="M112 330L284 268" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          {[0, 0.25, 0.5, 0.75, 1].map((k) => (
            <path key={k} d={`M${112 + 172 * k} ${330 - 62 * k}l-4 -11`} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          ))}
          <text x="170" y="270" textAnchor="middle" fill="#7A2E10" fontSize="20" fontWeight="900">1 公尺 1 m</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
