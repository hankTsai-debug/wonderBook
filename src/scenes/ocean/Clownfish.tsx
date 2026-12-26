import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A clownfish in its sea anemone on the reef. `mucus` shows a shiny coat of slime round the fish,
// `partners` shows arrows of help both ways, and `stripes` lights up its three white bands with a size ruler.

const ARMS = Array.from({ length: 16 }, (_, i) => {
  const a = Math.PI * (0.08 + (i / 15) * 0.84)
  return { x: 320 - Math.cos(a) * 120, y: 330 - Math.sin(a) * 110 }
})

function Fish({ glow }: { glow: boolean }) {
  return (
    <g>
      <path d="M-58 0l-26-22v44z" fill="#FF7A1A" stroke="#1B1B1B" strokeWidth="3" />
      <ellipse cx="0" cy="0" rx="62" ry="34" fill="#FF7A1A" stroke="#1B1B1B" strokeWidth="3" />
      {[-30, 2, 34].map((x, i) => (
        <path key={x} d={`M${x - 7} ${-30 + Math.abs(i - 1) * 6}q8 30 0 ${60 - Math.abs(i - 1) * 12}h14q-8-30 0-${60 - Math.abs(i - 1) * 12}z`}
          fill="#FFFFFF" stroke={glow ? '#FFE066' : '#1B1B1B'} strokeWidth={glow ? 5 : 2.5} />
      ))}
      <path d="M-10 -32q20-20 40 0z" fill="#FF7A1A" stroke="#1B1B1B" strokeWidth="2.5" />
      <circle cx="44" cy="-8" r="7" fill="#FFFFFF" /><circle cx="46" cy="-8" r="4" fill="#111" />
    </g>
  )
}

export default function Clownfish({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = (d: number) => (still ? { duration: 0 } : { duration: d, repeat: Infinity, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="小丑魚住在海葵裡 A clownfish in its sea anemone">
      <rect width="640" height="420" fill="#1E7FB2" />
      <rect width="640" height="80" fill="#55B3E3" />
      <path d="M0 360q160-20 320-6t320 0v66H0z" fill="#E6D3A0" />
      <path d="M60 360q10-60 40-70q20 30 10 70zM520 360q20-80 60-80q10 50-10 80z" fill="#FF8FB1" />
      <ellipse cx="320" cy="342" rx="110" ry="26" fill="#B5446E" />
      {ARMS.map(({ x, y }, i) => (
        <motion.path key={i} d={`M320 334Q${(320 + x) / 2} ${y + 40} ${x} ${y}`} stroke="#F48FB1" strokeWidth="14" fill="none" strokeLinecap="round"
          animate={still ? {} : { d: [`M320 334Q${(320 + x) / 2} ${y + 40} ${x} ${y}`, `M320 334Q${(320 + x) / 2 + 10} ${y + 34} ${x + 8} ${y + 4}`, `M320 334Q${(320 + x) / 2} ${y + 40} ${x} ${y}`] }}
          transition={{ ...loop(3), delay: still ? 0 : i * 0.1 }} />
      ))}
      {ARMS.map(({ x, y }, i) => <circle key={`t${i}`} cx={x} cy={y} r="8" fill="#FFC1D9" />)}
      <motion.g animate={still ? { x: 330, y: 230 } : { x: [300, 360, 300], y: [232, 222, 232] }} transition={loop(6)}>
        {focus === 'mucus' && (
          <motion.ellipse cx="-6" cy="0" rx="86" ry="48" fill="#BFF4FF" opacity="0.35" stroke="#E6FBFF" strokeWidth="4"
            initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 0.45 }} transition={{ duration: still ? 0 : 0.6 }} />
        )}
        <Fish glow={focus === 'stripes'} />
      </motion.g>
      {focus === 'mucus' && <text x="320" y="60" textAnchor="middle" className="label">一層黏液保護牠 A coat of slime</text>}
      {focus === 'partners' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d="M470 150q40 60-10 130" stroke="#FFE066" strokeWidth="6" fill="none" markerEnd="url(#cf-arrow)" />
          <path d="M170 280q-40-60 10-130" stroke="#FFE066" strokeWidth="6" fill="none" markerEnd="url(#cf-arrow)" />
          <defs><marker id="cf-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#FFE066" /></marker></defs>
          <text x="520" y="120" textAnchor="middle" className="label">保護 Safety</text>
          <text x="130" y="120" textAnchor="middle" className="label">清潔 Cleaning</text>
        </motion.g>
      )}
      {focus === 'stripes' && (
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: still ? 0 : 0.5 }}>
          <path d="M240 150h170M240 142v16M410 142v16" stroke="#FFFFFF" strokeWidth="4" />
          <text x="325" y="130" textAnchor="middle" className="label">三條白條紋，約 11 公分 3 white bands, about 11 cm</text>
        </motion.g>
      )}
    </svg>
  )
}
