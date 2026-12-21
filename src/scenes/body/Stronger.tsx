import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Three pictures side by side: a child jumping by a climbing frame (play), a plate of many foods
// (food), and a child asleep under the moon (rest). The picture that matches the fact is bright;
// the other two fade back.

export default function Stronger({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const dim = (key: string) => (focus === key ? 1 : 0.3)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="玩耍、吃東西和睡覺 Playing, eating and sleeping">
      <rect width="640" height="420" fill="#3B4E7A" />
      {/* play */}
      <g opacity={dim('play')}>
        <rect x="10" y="40" width="200" height="300" rx="18" fill="#CDEBF7" />
        <rect x="10" y="290" width="200" height="50" rx="0" fill="#9ED37E" />
        {[40, 80, 120].map((x) => <rect key={x} x={x} y="120" width="8" height="170" fill="#E2554F" />)}
        {[150, 190, 230].map((y) => <rect key={y} x="40" y={y} width="88" height="7" fill="#FFB238" />)}
        <motion.g initial={{ y: 0 }} animate={still || focus !== 'play' ? { y: 0 } : { y: [0, -50, 0] }}
          transition={still ? { duration: 0 } : { duration: 0.9, repeat: Infinity, ease: 'easeOut' }}>
          <circle cx="165" cy="200" r="18" fill="#C98D60" />
          <path d="M150 196 Q165 176 180 196" fill="#2E1F16" />
          <rect x="152" y="218" width="26" height="40" rx="10" fill="#5EC8FF" />
          <path d="M152 226 L132 206 M178 226 L198 206" stroke="#C98D60" strokeWidth="7" strokeLinecap="round" />
          <path d="M158 256 L150 286 M172 256 L180 286" stroke="#3B5BDB" strokeWidth="8" strokeLinecap="round" />
        </motion.g>
      </g>
      {/* food */}
      <g opacity={dim('food')}>
        <rect x="220" y="40" width="200" height="300" rx="18" fill="#FFE7B8" />
        <ellipse cx="320" cy="210" rx="82" ry="64" fill="#FFFFFF" stroke="#E0D3BF" strokeWidth="5" />
        <circle cx="290" cy="182" r="20" fill="#E8223A" />
        <path d="M290 162 q4 -10 12 -10" stroke="#4E8A22" strokeWidth="4" fill="none" />
        <ellipse cx="350" cy="182" rx="26" ry="14" fill="#F4E04D" />
        <circle cx="300" cy="236" r="14" fill="#4E9A3A" />
        <circle cx="314" cy="244" r="12" fill="#5FB548" />
        <ellipse cx="352" cy="236" rx="22" ry="14" fill="#FFFFFF" stroke="#E8D9B0" strokeWidth="2" />
        <circle cx="352" cy="236" r="7" fill="#FFC21A" />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={268 + i * 8} cy={214 + (i % 2) * 6} rx="5" ry="4" fill="#8A4B2A" />)}
        <rect x="372" y="272" width="30" height="44" rx="6" fill="#FFFFFF" stroke="#B9D4E8" strokeWidth="3" />
        <rect x="376" y="282" width="22" height="30" fill="#F3F8FF" />
      </g>
      {/* rest */}
      <g opacity={dim('rest')}>
        <rect x="430" y="40" width="200" height="300" rx="18" fill="#2E3A6B" />
        <circle cx="590" cy="90" r="22" fill="#F3EDC8" />
        <circle cx="580" cy="84" r="22" fill="#2E3A6B" />
        {[[470, 80], [520, 120], [610, 150], [460, 160]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#FFFFFF" />)}
        <rect x="450" y="250" width="160" height="50" rx="10" fill="#8C5A3A" />
        <rect x="455" y="236" width="150" height="26" rx="10" fill="#9FC3F2" />
        <ellipse cx="478" cy="236" rx="22" ry="12" fill="#FFFFFF" />
        <circle cx="482" cy="228" r="15" fill="#EBBE98" />
        <path d="M476 230 q6 4 12 0" stroke="#7A2E2E" strokeWidth="2" fill="none" />
        {[0, 1, 2].map((i) => (
          <motion.text key={i} x={510 + i * 18} y={210 - i * 22} fontSize={16 + i * 4} fill="#C9D6FF" fontWeight="700"
            initial={{ opacity: 0 }} animate={still || focus !== 'rest' ? { opacity: 1 } : { opacity: [0, 1, 0] }}
            transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.5 }}>Z</motion.text>
        ))}
      </g>
      <text x="110" y="380" textAnchor="middle" className="label">多玩耍 Play</text>
      <text x="320" y="380" textAnchor="middle" className="label">吃得好 Eat well</text>
      <text x="530" y="380" textAnchor="middle" className="label">睡得飽 Sleep</text>
    </svg>
  )
}
