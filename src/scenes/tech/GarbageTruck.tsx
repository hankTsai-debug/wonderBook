import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A street in the late afternoon. On the left, the yellow garbage truck; behind it, the recycling
// truck with bins; on the right, an incinerator cut open. `music` sends music notes up from the
// garbage truck while a family walks a bag to it. `recycle` lights the recycling bins and shows what
// they become: a zipper, a file folder and new paper. `burn` lights a fire in the incinerator: steam
// rises from the boiler, the turbine turns and a light bulb comes on. With reduced motion everything
// stays still at its end position.

const LABELS: Record<string, string> = {
  music: '聽到音樂，拿垃圾出來 Hear the music, bring the trash',
  recycle: '回收的東西變成新東西 Recycling becomes new things',
  burn: '燒垃圾的熱用來發電 Heat from trash makes electricity',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
// The recycling bins on the back of the recycling truck, and what each one becomes.
const BINS = [
  { x: 300, color: '#3E7CC9', zh: '紙', en: 'Paper' },
  { x: 346, color: '#2E9E6A', zh: '寶特瓶', en: 'Bottles' },
  { x: 392, color: '#8A6BC4', zh: '玻璃', en: 'Glass' },
]
// The turbine in the incinerator turns about this point.
const TURBINE = { x: 560, y: 228, r: 18 }

export default function GarbageTruck({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const music = focus === 'music'
  const recycle = focus === 'recycle'
  const burn = focus === 'burn'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="街道上有黃色垃圾車和資源回收車，旁邊是剖開的焚化廠，裡面有火、鍋爐、發電機和燈泡 A street with a yellow garbage truck and a recycling truck, next to an incinerator cut open to show the fire, boiler, generator and a light bulb">
      <rect width="640" height="420" fill="#E0E7EF" />
      {/* The road and the sidewalk. */}
      <rect y={336} width="640" height="38" fill="#9AA3AD" />
      <rect y={326} width="640" height="10" fill="#C9CFD6" />
      {[40, 140, 240, 340].map((x) => <rect key={x} x={x} y={353} width={50} height={4} rx={2} fill="#F4F1EA" />)}

      {/* Homes in the back. */}
      <rect x={14} y={120} width={110} height={206} fill="#F4F1EA" stroke="#B8C2CE" strokeWidth="3" />
      <rect x={150} y={150} width={120} height={176} fill="#F1E6D6" stroke="#B8C2CE" strokeWidth="3" />
      {[0, 1, 2].map((r) => [0, 1].map((c) => (
        <rect key={`${r}${c}`} x={30 + c * 46} y={138 + r * 40} width={30} height={22} rx={3} fill="#BFE6FF" />
      )))}
      {[0, 1].map((r) => [0, 1].map((c) => (
        <rect key={`b${r}${c}`} x={168 + c * 52} y={166 + r * 40} width={32} height={22} rx={3} fill="#BFE6FF" />
      )))}

      {/* The incinerator, cut open. */}
      <motion.rect x={448} y={160} width={170} height={166} rx={6} fill="#DCE2EA" strokeWidth="4" initial={false}
        animate={{ stroke: burn ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <rect x={598} y={40} width={22} height={120} fill="#B8C2CE" />
      <rect x={598} y={52} width={22} height={8} fill="#D2342B" />
      <text x={533} y={150} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>焚化廠 Incinerator</text>
      {/* Furnace with its fire. */}
      <rect x={460} y={260} width={70} height={56} rx={6} fill="#5B6573" />
      <motion.path d="M474 312c-4-16 8-20 6-32 10 6 14 14 12 22 4-6 4-12 2-18 12 8 16 18 12 28z" fill="#F07A2A"
        style={{ originX: 0.5, originY: 1 }} initial={false}
        animate={burn && !still ? { scaleY: [0.8, 1.1, 0.9, 1.05, 0.8], opacity: 1 } : { scaleY: 1, opacity: burn ? 1 : 0.35 }}
        transition={burn && !still ? loop(1.4) : fade} />
      <text x={495} y={254} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>火 Fire</text>
      {/* Boiler and steam pipe to the turbine. */}
      <rect x={462} y={186} width={66} height={40} rx={10} fill="#7D8FA6" />
      <text x={495} y={211} textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">鍋爐 Boiler</text>
      {/* The steam pipe from the boiler to the top of the turbine. Steam puffs run along it. */}
      <path d={`M528 200H${TURBINE.x}V${TURBINE.y - TURBINE.r}`} fill="none" stroke="#9AA7B8" strokeWidth="10" />
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cy={200} r={5} fill="#FFFFFF" initial={false}
          animate={burn && !still ? { cx: [530, TURBINE.x], opacity: [0, 1, 0] } : { cx: 534 + i * 10, opacity: burn ? 1 : 0 }}
          transition={burn && !still ? { duration: 1.5, delay: i * 0.5, repeat: Infinity, ease: 'linear' } : fade} />
      ))}
      {/* Turbine and generator. */}
      <motion.g initial={false}
        animate={burn && !still ? { rotate: 360 } : { rotate: 0 }}
        transition={burn && !still ? { duration: 1.5, repeat: Infinity, ease: 'linear' } : { duration: 0 }}>
        <motion.circle cx={TURBINE.x} cy={TURBINE.y} r={TURBINE.r} fill="#F4F1EA" strokeWidth="5" initial={false}
          animate={{ stroke: burn ? HIGHLIGHT : '#6B7785' }} transition={fade} />
        <path d={`M${TURBINE.x - 13} ${TURBINE.y}h26M${TURBINE.x} ${TURBINE.y - 13}v26`} stroke="#6B7785" strokeWidth="4" />
      </motion.g>
      <text x={TURBINE.x} y={TURBINE.y + 36} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>發電機</text>
      <text x={TURBINE.x} y={TURBINE.y + 51} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Generator</text>
      {/* A wire from the generator to a light bulb. */}
      <path d={`M${TURBINE.x + TURBINE.r} ${TURBINE.y}h14v-110h-16`} fill="none" stroke="#4A4A4A" strokeWidth="3" />
      <motion.circle cx={560} cy={106} r={26} fill="#FFE27A" initial={false}
        animate={{ opacity: burn ? (still ? 0.5 : [0.2, 0.6, 0.2]) : 0 }}
        transition={burn && !still ? { duration: 1.6, repeat: Infinity, delay: 1 } : fade} />
      <motion.circle cx={560} cy={106} r={15} stroke="#6B7785" strokeWidth="3" initial={false}
        animate={{ fill: burn ? '#FFD23F' : '#F4F1EA' }} transition={burn && !still ? { duration: 0.6, delay: 1 } : fade} />
      <rect x={553} y={120} width={14} height={10} rx={2} fill="#6B7785" />

      {/* The recycling truck: a cab and a flatbed with three bins. */}
      <rect x={286} y={278} width={150} height={12} fill="#5B6573" />
      <rect x={436} y={246} width={8} height={44} fill="#5B6573" />
      <rect x={250} y={244} width={38} height={46} rx={6} fill="#2E8B57" />
      <rect x={256} y={252} width={22} height={16} rx={3} fill="#DDF1FF" />
      {BINS.map((b, i) => (
        <motion.g key={b.x} initial={false}
          animate={recycle && !still ? { y: [0, -6, 0] } : { y: 0 }}
          transition={recycle && !still ? loop(1.2, i * 0.3) : fade}>
          <motion.rect x={b.x} y={240} width={40} height={38} rx={4} fill={b.color} strokeWidth="4" initial={false}
            animate={{ stroke: recycle ? HIGHLIGHT : b.color }} transition={fade} />
          <text x={b.x + 20} y={264} textAnchor="middle" fontSize={b.zh.length > 1 ? 11 : 14} fontWeight="900" fill="#FFFFFF">{b.zh}</text>
        </motion.g>
      ))}
      <text x={346} y={232} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>資源回收車 Recycling truck</text>
      {[264, 340, 414].map((x) => (
        <g key={x}><circle cx={x} cy={296} r={13} fill="#333" /><circle cx={x} cy={296} r={5} fill="#C9CFD6" /></g>
      ))}

      {/* Recycle: what the bins become. */}
      <motion.g initial={false} animate={{ opacity: recycle ? 1 : 0 }}
        transition={recycle && !still ? { duration: 0.6, delay: 0.8 } : fade}>
        <rect x={282} y={62} width={152} height={112} rx={12} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="3" />
        <text x={358} y={82} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>變成新東西 New things</text>
        {/* New paper. */}
        <rect x={296} y={96} width={28} height={36} rx={2} fill="#F4F1EA" stroke="#3E7CC9" strokeWidth="2" />
        <path d="M301 106h18M301 114h18M301 122h12" stroke="#9AA7B8" strokeWidth="2" />
        {/* A zipper. */}
        <rect x={350} y={94} width={10} height={40} rx={2} fill="#2E9E6A" />
        <path d="M350 100h-4M360 104h4M350 108h-4M360 112h4M350 116h-4M360 120h4M350 124h-4M360 128h4" stroke="#2E9E6A" strokeWidth="3" />
        {/* A file folder. */}
        <path d="M384 100h12l4 5h20v29h-36z" fill="#8FC7EF" stroke="#3E7CC9" strokeWidth="2" />
        <text x={310} y={150} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>新的紙</text>
        <text x={355} y={150} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>拉鍊</text>
        <text x={402} y={150} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>文具夾</text>
        <text x={310} y={165} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK}>Paper</text>
        <text x={355} y={165} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK}>Zipper</text>
        <text x={402} y={165} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK}>Folder</text>
        {BINS.map((b) => (
          <path key={b.x} d={`M${b.x + 20} 220v-36m-6 8l6-8 6 8`} fill="none" stroke={HIGHLIGHT} strokeWidth="3" strokeLinecap="round" />
        ))}
      </motion.g>

      {/* The yellow garbage truck, facing left. */}
      <motion.rect x={62} y={230} width={118} height={68} rx={8} strokeWidth="4" initial={false}
        animate={{ fill: '#F2C230', stroke: music ? HIGHLIGHT : '#C99A12' }} transition={fade} />
      <rect x={16} y={250} width={48} height={48} rx={8} fill="#F2C230" stroke="#C99A12" strokeWidth="3" />
      <rect x={24} y={258} width={28} height={18} rx={3} fill="#DDF1FF" />
      <rect x={172} y={244} width={14} height={50} rx={3} fill="#5B6573" />
      <text x={121} y={270} textAnchor="middle" fontSize="16" fontWeight="900" fill="#5B3A00">垃圾車</text>
      <text x={119} y={288} textAnchor="middle" fontSize="11" fontWeight="800" fill="#5B3A00">Garbage truck</text>
      {/* The loudspeaker on the roof. */}
      <path d="M30 250v-10h12l10-8v26l-10-8z" fill="#5B6573" />
      {[42, 100, 156].map((x) => (
        <g key={x}><circle cx={x} cy={300} r={14} fill="#333" /><circle cx={x} cy={300} r={5} fill="#C9CFD6" /></g>
      ))}

      {/* Music: notes float up from the loudspeaker. */}
      {['♪', '♫', '♪', '♫'].map((note, i) => (
        <motion.text key={i} x={52 + i * 22} fontSize="26" fontWeight="900" fill="#2457C5" initial={false}
          animate={music && !still ? { y: [236, 150], opacity: [0, 1, 0] } : { y: 200 - i * 12, opacity: music ? 1 : 0 }}
          transition={music && !still ? { ...loop(2.4, i * 0.6), ease: 'easeOut' } : fade}>{note}</motion.text>
      ))}
      <motion.g initial={false} animate={{ opacity: music ? 1 : 0 }} transition={fade}>
        <rect x={20} y={66} width={170} height={50} rx={12} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="3" />
        <text x={105} y={87} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>給愛麗絲 ♪ 少女的祈禱</text>
        <text x={105} y={106} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>Für Elise ♪ A Maiden's Prayer</text>
      </motion.g>

      {/* Music: a family walks a trash bag to the truck. */}
      <motion.g initial={false}
        animate={music && !still ? { x: [20, 0, 0, 20] } : { x: 0 }}
        transition={music && !still ? { duration: 5, times: [0, 0.4, 0.8, 1], repeat: Infinity, ease: 'easeInOut' } : fade}>
        {/* Grown-up. */}
        <circle cx={194} cy={262} r={9} fill="#F2C9A0" />
        <rect x={185} y={272} width={18} height={30} rx={6} fill="#2F6FD6" />
        <rect x={186} y={302} width={6} height={22} fill="#33475B" />
        <rect x={196} y={302} width={6} height={22} fill="#33475B" />
        <path d="M180 290l-6 6" stroke="#F2C9A0" strokeWidth="4" strokeLinecap="round" />
        <path d="M174 294c-8 0-12 8-10 18 2 8 18 8 20 0 2-10-2-18-10-18z" fill="#4C8FD6" />
        <path d="M171 296l3-5 3 5" fill="none" stroke="#2F6FD6" strokeWidth="2" />
        {/* Child. */}
        <circle cx={220} cy={284} r={7} fill="#F2C9A0" />
        <rect x={213} y={292} width={14} height={20} rx={5} fill="#E0463A" />
        <rect x={214} y={312} width={5} height={12} fill="#33475B" />
        <rect x={221} y={312} width={5} height={12} fill="#33475B" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
