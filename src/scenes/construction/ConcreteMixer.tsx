import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A concrete mixer truck seen from the side: the cab on the left, the big striped drum on the back,
// with a hopper and a chute at the back end.
// `drum` lights the drum. The truck drives (the road lines and wheels move) and the stripes slide
// along the drum as it turns. Water, sand, stones and a cement bag drop into the hopper.
// `blade` makes the drum see-through: a spiral blade inside. First an arrow says "in" and the grey
// concrete moves to the closed front end; then the arrow flips, and the concrete moves out at the back.
// `chute` parks the truck: grey concrete slides down the chute into a wooden form on the ground. A
// small clock says "90 分鐘 min".
// On the deeper fact (大 only, focus `drum`) the truck stands still and the drum goes see-through: a
// grey lump of concrete has hardened inside it, with crack lines. Only the lump glows.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  drum: '攪拌筒一直慢慢轉 The drum keeps turning',
  blade: '筒子裡有螺旋葉片 A spiral blade inside',
  chute: '混凝土順著滑槽流出來 Down the chute it goes',
}
const DEEPER_LABEL = '混凝土在筒裡變硬了 It set hard in the drum'
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const CONCRETE = '#8F969E'
const GROUND = 336
// The drum, drawn level and then tilted so its back end is higher.
const DRUM = 'M196 214C196 170 240 160 290 158L440 168C474 170 486 190 486 206C486 222 474 240 440 244L290 256C240 256 196 254 196 214Z'
const TILT = 'rotate(-7 340 206)'

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

function Wheel({ x, turning, still }: { x: number; turning: boolean; still: boolean }) {
  return (
    <g>
      <circle cx={x} cy={308} r={28} fill="#2F3843" />
      <motion.g initial={{ rotate: 0 }} animate={turning && !still ? { rotate: [0, 360] } : { rotate: 0 }}
        transition={turning && !still ? { duration: 1.2, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        style={{ transformBox: 'view-box', originX: `${x}px`, originY: '308px' }}>
        <circle cx={x} cy={308} r={13} fill="#9AA7B8" />
        <path d={`M${x - 13} 308H${x + 13}M${x} 295V321`} stroke="#4A5562" strokeWidth="3" />
      </motion.g>
    </g>
  )
}

export default function ConcreteMixer({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const drum = focus === 'drum' && !deeper
  const stuck = focus === 'drum' && deeper
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const blade = focus === 'blade'
  const chute = focus === 'chute'
  const fade = { duration: still ? 0 : 0.5 }
  const driving = drum && !still
  const mixing = blade && !still
  const pouring = chute && !still
  const spin = (d: number): Transition => ({ duration: d, repeat: Infinity, ease: 'linear' })
  // `blade`: one 6-second cycle. In for the first half, out for the second.
  const bladeT: Transition = { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.45, 0.55, 1] }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="水泥攪拌車：左邊是駕駛室，後面是會轉的條紋攪拌筒，筒子後端有進料口和滑槽；筒子裡有螺旋葉片；混凝土順著滑槽倒進地上的木頭模板 A concrete mixer truck: the cab on the left and a turning striped drum on the back, with a hopper and a chute at the back end; a spiral blade inside the drum; concrete slides down the chute into a wooden form on the ground">
      <defs>
        <clipPath id="cm-drum"><path d={DRUM} transform={TILT} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      {!drum && <circle cx={600} cy={40} r={20} fill="#F6D06B" />}
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#8A8F96" />
      <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />
      {/* Road lines: they slide left while the truck drives. */}
      <motion.g initial={{ x: 0 }} animate={driving ? { x: [0, -80] } : { x: 0 }} transition={driving ? spin(0.9) : fade}>
        {Array.from({ length: driving ? 10 : 8 }, (_, i) => <rect key={i} x={i * 80} y={352} width={44} height={6} rx={3} fill="#F4F1E8" />)}
      </motion.g>

      {/* `chute`: the wooden form on the ground, filling with concrete. */}
      {chute && (
        <g>
          <motion.rect x={540} y={312} width={80} height={20} initial={{ scaleY: 0.2 }}
            animate={pouring ? { scaleY: [0.2, 1] } : { scaleY: 1 }} fill={CONCRETE}
            transition={pouring ? { duration: 4, repeat: Infinity, ease: 'linear' } : fade}
            style={{ transformBox: 'view-box', originX: '580px', originY: '332px' }} />
          <path d="M534 304V334H626V304" fill="none" stroke="#9A6A3C" strokeWidth="7" />
          <Name x={632} y={262} zh="木頭模板" en="Wooden form" anchor="end" />
        </g>
      )}

      {/* The truck: frame, cab and wheels. */}
      <rect x={70} y={270} width={450} height={18} rx={4} fill="#4A5562" />
      <rect x={62} y={190} width={100} height={92} rx={10} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
      <path d="M76 202H146V238H76Z" fill="#9CC8E8" />
      <path d="M200 270L230 238M460 270L440 236" stroke="#4A5562" strokeWidth="8" />
      <Wheel x={118} turning={drum} still={still} />
      <Wheel x={392} turning={drum} still={still} />
      <Wheel x={454} turning={drum} still={still} />

      {/* The drum. */}
      <path d={DRUM} transform={TILT} fill={blade || stuck ? '#F4F6F8' : '#DDE3EA'} />
      <g clipPath="url(#cm-drum)">
        {!blade && !stuck && (
          <motion.g initial={{ x: 0 }} animate={driving ? { x: [0, -60] } : { x: 0 }} transition={driving ? spin(2.4) : fade}>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M${200 + i * 60} 140L${236 + i * 60} 140L${206 + i * 60} 270L${170 + i * 60} 270Z`} fill={drum ? HIGHLIGHT : '#D2694F'} />
            ))}
          </motion.g>
        )}
        {blade && (
          <g transform={TILT}>
            {/* The concrete inside: it moves to the front, then out at the back. */}
            <motion.ellipse cy={232} rx={56} ry={16} fill={CONCRETE} initial={{ cx: 420, opacity: 1 }}
              animate={mixing ? { cx: [420, 260, 260, 470], opacity: [1, 1, 1, 0.4] } : { cx: 300, opacity: 1 }}
              transition={mixing ? bladeT : fade} />
            {/* The spiral blade: curved lines that slide one way, then the other. */}
            <motion.g initial={{ x: 0 }} animate={mixing ? { x: [0, -64, -64, 0] } : { x: 0 }} transition={mixing ? bladeT : fade}>
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} d={`M${200 + i * 32} 254Q${226 + i * 32} 206 ${208 + i * 32} 160`} fill="none" stroke={HIGHLIGHT} strokeWidth="5" strokeLinecap="round" />
              ))}
            </motion.g>
          </g>
        )}
        {/* The deeper fact: a hard grey lump stuck in the drum, with cracks. */}
        {stuck && (
          <g transform={TILT}>
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M${200 + i * 32} 254Q${226 + i * 32} 206 ${208 + i * 32} 160`} fill="none" stroke="#C9CFD6" strokeWidth="4" strokeLinecap="round" />
            ))}
            <motion.path d="M236 252Q228 214 262 202Q300 184 344 196Q392 190 420 212Q440 230 430 250Z" fill="#7A8088"
              stroke={HIGHLIGHT} strokeLinejoin="round" initial={{ strokeWidth: 3 }}
              animate={still ? { strokeWidth: 5 } : { strokeWidth: [3, 6, 3] }}
              transition={still ? fade : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
            <path d="M290 200L300 222L290 240M300 222L318 230M372 196L362 216L376 236M362 216L344 220M408 214L398 234" fill="none" stroke="#3E444B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
      <path d={DRUM} transform={TILT} fill="none" stroke={drum || blade ? HIGHLIGHT : '#9AA7B8'} strokeWidth={drum || blade ? 5 : 3} />

      {/* The hopper on top of the back end, and the chute below it. */}
      <path d="M470 146L516 146L500 176H486Z" fill="#9AA7B8" stroke="#6B7785" strokeWidth="2" strokeLinejoin="round" />
      <motion.path d="M488 204Q520 224 548 278" fill="none" strokeWidth="12" strokeLinecap="round" initial={false}
        animate={{ stroke: chute ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      {chute && (
        <motion.path d="M492 208Q522 228 548 280L572 312" fill="none" stroke={CONCRETE} strokeWidth="7" strokeLinecap="round"
          strokeDasharray="14 10" initial={{ strokeDashoffset: 0 }}
          animate={pouring ? { strokeDashoffset: [0, -48] } : { strokeDashoffset: 0 }} transition={pouring ? spin(0.8) : fade} />
      )}

      {/* `drum`: water, sand, stones and a cement bag drop into the hopper. */}
      {drum && [
        { x: 420, d: 0, el: <path d="M0 -12Q10 2 0 8Q-10 2 0 -12Z" fill="#5AA9E6" /> },
        { x: 455, d: 0.5, el: <path d="M-12 8Q0 -10 12 8Z" fill="#D9B77E" /> },
        { x: 530, d: 1, el: <g fill="#7D8590"><circle cx={-6} cy={4} r={6} /><circle cx={6} cy={2} r={5} /><circle cx={0} cy={-6} r={5} /></g> },
        { x: 570, d: 1.5, el: <g><rect x={-12} y={-10} width={24} height={20} rx={3} fill="#C9C2B5" /><text y={5} textAnchor="middle" fontSize="10" fontWeight="900" fill={INK}>水泥</text></g> },
      ].map((o) => (
        <motion.g key={o.x} initial={{ x: o.x, y: 60, opacity: still ? 1 : 0 }}
          animate={still ? { x: o.x, y: 60, opacity: 1 } : { x: [o.x, o.x, 493], y: [60, 60, 156], opacity: [0, 1, 0] }}
          transition={still ? fade : { duration: 2.4, delay: o.d, repeat: Infinity, repeatDelay: 1.2, ease: 'easeIn' }}>
          {o.el}
        </motion.g>
      ))}
      {drum && <Name x={340} y={116} zh="攪拌筒" en="Drum" />}

      {/* `blade`: which way the drum turns. */}
      {blade && (
        <g>
          <motion.g initial={{ opacity: 1 }} animate={mixing ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }} transition={mixing ? bladeT : fade}>
            <path d="M380 118H290" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M302 106L286 118L302 130" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <Name x={420} y={112} zh="往裡推" en="In" anchor="start" />
          </motion.g>
          {!still && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={bladeT}>
              <path d="M290 118H380" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <path d="M368 106L384 118L368 130" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <Name x={420} y={112} zh="往外送" en="Out" anchor="start" />
            </motion.g>
          )}
          <Name x={150} y={136} zh="螺旋葉片" en="Spiral blade" />
        </g>
      )}

      {/* `chute`: a small clock. */}
      {chute && (
        <g>
          <circle cx={70} cy={74} r={34} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
          <motion.path d="M70 74V50" stroke={INK} strokeWidth="4" strokeLinecap="round"
            initial={{ rotate: 0 }} animate={pouring ? { rotate: [0, 360] } : { rotate: 0 }} transition={pouring ? spin(8) : fade}
            style={{ transformBox: 'view-box', originX: '70px', originY: '74px' }} />
          <circle cx={70} cy={74} r={4} fill={INK} />
          <text x={116} y={82} fontSize="22" fontWeight="900" fill={INK}>90 分鐘 min</text>
          <Name x={560} y={196} zh="滑槽" en="Chute" />
        </g>
      )}

      {stuck && <Name x={330} y={120} zh="變硬的混凝土" en="Hardened concrete" />}

      {label && <Label text={label} />}
    </svg>
  )
}
