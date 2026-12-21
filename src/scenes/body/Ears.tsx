import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A cut-open ear from the side. Sound rings come from a little drum and go into the ear canal.
// `drum` makes the eardrum shake, `bones` makes the three tiny bones shake in turn, and `cochlea`
// lights up the snail-shaped cochlea and sends signals along the nerve to the brain.

const RINGS = [0, 1, 2]
const SPIRAL = 'M470 230m0 0a6 6 0 1 1 12 0a12 12 0 1 1 -24 0a19 19 0 1 1 38 0a26 26 0 1 1 -52 0'

export default function Ears({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const drum = focus === 'drum'
  const bones = focus === 'bones'
  const coch = focus === 'cochlea'
  const shake = (delay: number) => (still ? { duration: 0 } : { duration: 0.3, repeat: Infinity, ease: 'easeInOut' as const, delay })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="切開的耳朵，聲音傳到大腦 A cut-open ear sending sound to the brain">
      <rect width="640" height="420" fill="#4B3A78" />
      {/* the head, cut open */}
      <rect x="230" y="40" width="440" height="400" rx="120" fill="#F6C9A8" />
      <rect x="300" y="150" width="300" height="170" rx="40" fill="#FBE3CF" />
      {/* the outer ear and the ear canal */}
      <path d="M250 110C190 110 175 190 200 230C215 255 210 300 250 330C262 300 258 270 262 250Z"
        fill={drum ? '#F2A98A' : '#EDB596'} stroke="#C97B5A" strokeWidth="4" />
      <path d="M255 226H368" stroke="#C97B5A" strokeWidth="34" strokeLinecap="round" />
      <path d="M255 226H368" stroke="#5E2E1E" strokeWidth="24" strokeLinecap="round" />
      {/* the eardrum */}
      <motion.ellipse cx="378" cy="226" rx="5" ry="24" fill={drum ? '#FFD23F' : '#F7C8B0'} stroke="#C97B5A" strokeWidth="2"
        animate={drum && !still ? { scaleX: [1, 1.8, 1] } : { scaleX: 1 }} transition={drum ? shake(0) : { duration: 0.2 }} />
      {/* the three tiny bones: hammer, anvil, stirrup */}
      {[
        { d: 'M384 236L394 214', x: 0 },
        { d: 'M402 212q10 -4 14 6l-4 16', x: 0.1 },
        { d: 'M422 238v-12q8 -12 16 0v12M420 238h20', x: 0.2 },
      ].map((b, i) => (
        <motion.path key={i} d={b.d} fill="none" stroke={bones ? '#FFD23F' : '#FFFFFF'} strokeWidth={bones ? 6 : 4}
          strokeLinecap="round" strokeLinejoin="round"
          animate={(bones || drum || coch) && !still ? { x: [0, 3, 0] } : { x: 0 }} transition={shake(b.x)} />
      ))}
      {/* the cochlea and the nerve to the brain */}
      <path d={SPIRAL} fill="none" stroke={coch ? '#FFD23F' : '#E58AB5'} strokeWidth={coch ? 9 : 7} strokeLinecap="round" />
      <path d="M496 222C530 200 540 160 560 120" fill="none" stroke={coch ? '#FFD23F' : '#F0C36A'} strokeWidth="5" />
      <ellipse cx="575" cy="92" rx="44" ry="30" fill="#F7A8C4" stroke="#C2185B" strokeWidth="3" />
      {coch && [0, 1, 2].map((i) => (
        <motion.circle key={i} r="6" fill="#FFFFFF" initial={{ cx: 496, cy: 222 }}
          animate={still ? { cx: 545, cy: 160 } : { cx: [496, 530, 560], cy: [222, 190, 120] }}
          transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity, ease: 'linear', delay: i * 0.4 }} />
      ))}
      {/* sound rings from a little drum outside */}
      <g transform="translate(70 226)">
        <rect x="-36" y="-22" width="52" height="44" rx="10" fill="#FFB04A" stroke="#C96A00" strokeWidth="4" />
        <path d="M-30 -10h40M-30 10h40" stroke="#C96A00" strokeWidth="3" />
      </g>
      {RINGS.map((i) => (
        <motion.path key={i} d="M0 -30q14 30 0 60" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"
          initial={{ x: 100, y: 226, opacity: 0 }}
          animate={still ? { x: 150 + i * 30, y: 226, opacity: 0.8 } : { x: [100, 360], y: 226, opacity: [0, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'linear', delay: i * 0.8 }} />
      ))}
      {drum && <text x="378" y="300" textAnchor="middle" className="label dark">耳膜 Eardrum</text>}
      {bones && <text x="410" y="300" textAnchor="middle" className="label dark">三塊小骨頭 Three tiny bones</text>}
      {coch && (
        <>
          <text x="470" y="300" textAnchor="middle" className="label dark">耳蝸 Cochlea</text>
          <text x="470" y="100" textAnchor="end" className="label dark">大腦 Brain</text>
        </>
      )}
      <text x="70" y="300" textAnchor="middle" className="label">聲音 Sound</text>
    </svg>
  )
}
