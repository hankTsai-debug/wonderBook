import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A winter sky with one big snowflake in the middle and small flakes falling. `seed` rings the speck of
// dust at the centre that the snowflake grew on, `six-arms` lights the six arms one after another, and
// `unique` sets three different flakes side by side: a needle, a flat plate and a branchy star.
// With reduced motion nothing falls or turns.

const FALL = Array.from({ length: 10 }, (_, i) => i)

/** One arm of a branchy flake, pointing up from (0, 0). */
const ARM = 'M0 0V-96M0 -34l-18-18M0 -34l18-18M0 -62l-14-14M0 -62l14-14M0 -84l-8-8M0 -84l8-8'

export default function Snowflake({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const seed = focus === 'seed'
  const arms = focus === 'six-arms'
  const unique = focus === 'unique'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一片有六隻手臂的大雪花，和飄下來的小雪花 One big snowflake with six arms, and small snowflakes falling">
      <rect width="640" height="420" fill="#2E4A7A" />
      <path d="M0 370c120-20 260-20 400-6s180 6 240-4v60H0z" fill="#F4F8FC" />
      {/* Small flakes falling. */}
      {FALL.map((i) => (
        <motion.circle key={i} r={3 + (i % 3)} fill="#FFFFFF"
          animate={still ? { cx: 30 + i * 62, cy: 60 + (i % 4) * 70 } : { cx: [30 + i * 62, 40 + i * 62, 30 + i * 62], cy: [-10, 380] }}
          transition={still ? { duration: 0 } : { duration: 6 + (i % 3), delay: i * 0.6, repeat: Infinity, ease: 'linear' }} />
      ))}
      {/* The big flake: six arms round a speck of dust. */}
      <motion.g animate={{ opacity: unique ? 0 : 1 }} transition={{ duration: 0.4 }}>
        <motion.g style={{ originX: 0.5, originY: 0.5 }}
          animate={still ? { rotate: 0 } : { rotate: 360 }} transition={still ? { duration: 0 } : { duration: 40, repeat: Infinity, ease: 'linear' }}>
          {/* An invisible ring centred on the flake, so the group turns round its centre. */}
          <circle cx="320" cy="190" r="110" fill="none" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <motion.path key={k} d={ARM} transform={`translate(320 190) rotate(${k * 60})`} fill="none" strokeLinecap="round" strokeWidth="8"
              animate={{ stroke: arms ? ['#DDF2FF', '#FFD76A', '#DDF2FF'] : '#DDF2FF' }}
              transition={arms && !still ? { duration: 3, delay: k * 0.5, repeat: Infinity } : { duration: 0.3 }} />
          ))}
          <path d="M320 168l19 11v22l-19 11-19-11v-22z" fill="#BFE6FA" />
        </motion.g>
        <circle cx="320" cy="190" r="6" fill="#8A6A4A" />
        <motion.circle cx="320" cy="190" r="20" fill="none" stroke="#FFD76A" strokeWidth="4"
          animate={{ opacity: seed ? 1 : 0 }} transition={{ duration: 0.4 }} />
      </motion.g>
      {/* Three different flakes: a needle, a flat plate and a branchy star. */}
      <motion.g animate={{ opacity: unique ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <rect x="104" y="150" width="12" height="90" rx="4" fill="#DDF2FF" />
        <path d="M320 150l40 23v46l-40 23-40-23v-46z" fill="#DDF2FF" />
        <path d="M320 168l24 14v28l-24 14-24-14v-28z" fill="none" stroke="#9CCBEB" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <path key={k} d={ARM} transform={`translate(520 195) rotate(${k * 60}) scale(0.55)`} fill="none" stroke="#DDF2FF" strokeWidth="12" strokeLinecap="round" />
        ))}
        <text x={110} y={280} textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">零下 5 度 −5 °C</text>
        <text x={320} y={280} textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">零下 15 度 −15 °C</text>
      </motion.g>
      {seed && <text x={320} y={330} textAnchor="middle" className="label">一粒灰塵 A speck of dust</text>}
      {arms && <text x={320} y={330} textAnchor="middle" className="label">六隻手臂 Six arms</text>}
      {unique && <text x={320} y={330} textAnchor="middle" className="label">每片都不一樣 Each one is different</text>}
    </svg>
  )
}
