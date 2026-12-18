import { useState } from 'react'
import { motion, useAnimationFrame, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Three views, one for each fact, that fade into each other. `subway`: a city street cut open, cars
// on the road and an MRT train in its own tunnel under the ground. `tbm`: a tunnel boring machine
// seen from the side, its cutter turning, dirt riding a conveyor belt back, and concrete rings lining
// the tunnel behind it, with a close-up of the cutter seen from the front. `mountain`: a car drives
// from the Taipei side through Hsuehshan Tunnel to the Yilan side, with the 國道5號 and 12.9 km signs
// (from SUBWAY_SNOW_FREEWAY). One clock moves everything; with reduced motion it stops.

const HIGHLIGHT = '#E8A33A'
const SKY = '#CFE3F5'
const SOIL = '#C49A6C'
const INK = '#33475B'
const LABELS: Record<string, string> = {
  subway: '捷運走自己的路 The MRT has its own path',
  tbm: '刀頭會轉，挖出隧道 The cutter spins and digs',
  mountain: '穿過大山 Right through the mountains',
}

function Car({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={-14} width={46} height={12} rx={4} fill={color} />
      <path d="M9 -14 L14 -24 H32 L38 -14Z" fill={color} />
      <path d="M15 -15 L18 -22 H30 L34 -15Z" fill="#DDEFFB" />
      <circle cx={11} cy={-2} r={5} fill="#2E3A48" />
      <circle cx={35} cy={-2} r={5} fill="#2E3A48" />
    </g>
  )
}

function Subway({ time, on }: { time: number; on: boolean }) {
  const fade = { duration: 0.5 }
  const trainX = ((time * 110) % 1000) - 330
  const carA = ((time * 70) % 760) - 60
  const carB = 700 - ((time * 55 + 300) % 760)
  return (
    <g>
      <rect width="640" height="122" fill={SKY} />
      {/* Buildings along the street. */}
      {[
        [16, 40, 90], [118, 66, 60], [200, 20, 70], [430, 50, 80], [524, 30, 96],
      ].map(([x, y, w]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={122 - y} fill="#9DAFC4" />
          {Array.from({ length: Math.floor((112 - y) / 18) }, (_, r) =>
            Array.from({ length: Math.floor((w - 8) / 18) }, (_, c) => (
              <rect key={`${r}-${c}`} x={x + 8 + c * 18} y={y + 8 + r * 18} width={10} height={10} fill="#F4F1EA" />
            )),
          )}
        </g>
      ))}
      {/* The road and its cars. */}
      <rect y={118} width="640" height={24} fill="#5B6573" />
      <path d="M0 130H640" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="16 14" />
      <Car x={carA} y={128} color="#E0463A" />
      <Car x={carB} y={140} color="#2F6FD6" />
      <text x={330} y={110} fontSize="14" fontWeight="800" fill={INK}>馬路 Road</text>
      {/* The ground, cut open. */}
      <rect y={142} width="640" height={232} fill={SOIL} />
      <rect y={176} width="640" height={14} fill="#B78A5C" />
      <rect y={330} width="640" height={18} fill="#B78A5C" />
      {/* The MRT tunnel: a tube with its rings, and a train running inside. */}
      <motion.rect x={-10} y={222} width={660} height={92} rx={8} fill="#EDE8DE" strokeWidth="5" initial={false}
        animate={{ stroke: on ? HIGHLIGHT : '#8A8478' }} transition={fade} />
      {Array.from({ length: 22 }, (_, k) => (
        <line key={k} x1={k * 30} x2={k * 30} y1={224} y2={312} stroke="#CFC8BA" strokeWidth="2" />
      ))}
      <rect y={300} width="640" height={6} fill="#8A8478" />
      <g transform={`translate(${trainX} 0)`}>
        {[0, 1, 2].map((k) => (
          <g key={k} transform={`translate(${k * 112} 0)`}>
            <rect x={0} y={244} width={106} height={54} rx={10} fill="#F4F6F8" stroke="#6B7785" strokeWidth="2" />
            <rect x={0} y={282} width={106} height={7} fill="#2F6FD6" />
            {[10, 40, 70].map((w) => (
              <rect key={w} x={w} y={254} width={24} height={18} rx={3} fill="#9FC8EA" />
            ))}
          </g>
        ))}
      </g>
      <text x={320} y={210} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>捷運隧道 MRT tunnel</text>
    </g>
  )
}

function Boring({ time, on }: { time: number; on: boolean }) {
  const fade = { duration: 0.5 }
  const spin = time * 40
  const belt = -(time * 30)
  // A new ring goes in every 3 seconds, and lights up while it does.
  const ringFlash = on && time % 3 < 1.2
  return (
    <g>
      <rect width="640" height="34" fill={SKY} />
      <rect y={30} width="640" height={16} fill="#5B6573" />
      <Car x={((time * 60) % 760) - 60} y={40} color="#E0463A" />
      <rect y={46} width="640" height={328} fill={SOIL} />
      <rect y={340} width="640" height={14} fill="#B78A5C" />
      {/* The finished tunnel: concrete rings behind the machine. */}
      <rect x={0} y={182} width={300} height={116} fill="#EDE8DE" />
      {Array.from({ length: 12 }, (_, k) => (
        <g key={k}>
          <rect x={k * 25} y={176} width={25} height={10} fill="#B9B4AA" stroke="#8A8478" />
          <rect x={k * 25} y={294} width={25} height={10} fill="#B9B4AA" stroke="#8A8478" />
        </g>
      ))}
      <motion.g initial={false} animate={{ opacity: ringFlash ? 1 : 0 }} transition={{ duration: 0.3 }}>
        <rect x={275} y={176} width={25} height={10} fill={HIGHLIGHT} />
        <rect x={275} y={294} width={25} height={10} fill={HIGHLIGHT} />
      </motion.g>
      <text x={150} y={168} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK}>水泥圓環 Concrete rings</text>
      {/* The machine: a long tube with the cutter at the front. */}
      <motion.rect x={300} y={170} width={236} height={140} rx={6} strokeWidth="3" stroke="#3E4C5C" initial={false}
        animate={{ fill: on ? '#F2C230' : '#9AA7B8' }} transition={fade} />
      <rect x={312} y={196} width={140} height={56} rx={4} fill="#FFFFFF" opacity={0.35} />
      <motion.rect x={536} y={162} width={18} height={156} rx={4} initial={false}
        animate={{ fill: on ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      {/* Teeth on the cutter. They slide down and round, so the cutter seems to turn. */}
      <clipPath id="subway-teeth">
        <rect x={552} y={162} width={14} height={156} />
      </clipPath>
      <g clipPath="url(#subway-teeth)">
        {Array.from({ length: 9 }, (_, k) => {
          const y = 162 + ((k * 20 + time * 30) % 180)
          return <path key={k} d={`M554 ${y}l10 6l-10 6z`} fill="#4A4A4A" />
        })}
      </g>
      <text x={418} y={156} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK}>潛盾機 Tunnel boring machine</text>
      {/* The conveyor belt carries dirt back from the cutter. */}
      <path d="M530 268H20" stroke="#3E4C5C" strokeWidth="5" strokeDasharray="10 6" strokeDashoffset={-belt} />
      {Array.from({ length: 10 }, (_, k) => {
        const x = 520 - ((k * 52 + time * 30) % 500)
        return <ellipse key={k} cx={x} cy={262} rx={8} ry={5} fill="#8B5E34" />
      })}
      <text x={150} y={288} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>輸送帶 Conveyor</text>
      {/* Close-up: the cutter seen from the front. */}
      <motion.g initial={false} animate={{ opacity: on ? 1 : 0 }} transition={fade}>
        <rect x={24} y={56} width={250} height={96} rx={14} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
        <g transform={`rotate(${spin} 76 104)`}>
          <circle cx={76} cy={104} r={40} fill="#6B7785" stroke={HIGHLIGHT} strokeWidth="4" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <g key={a} transform={`rotate(${a} 76 104)`}>
              <rect x={73} y={66} width={6} height={36} fill="#3E4C5C" />
              <circle cx={76} cy={76} r={4} fill="#D4DAE2" />
            </g>
          ))}
          <circle cx={76} cy={104} r={8} fill="#D4DAE2" />
        </g>
        <text x={196} y={98} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK}>會轉的刀頭</text>
        <text x={196} y={118} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Spinning cutter</text>
      </motion.g>
    </g>
  )
}

const PORTAL_W = 128 // the Taipei-side entrance
const PORTAL_E = 512 // the Yilan-side exit
const ROAD_Y = 334

function Mountain({ time, on }: { time: number; on: boolean }) {
  const fade = { duration: 0.5 }
  const carX = ((time * 70) % 760) - 60
  return (
    <g>
      <rect width="640" height="374" fill={SKY} />
      <rect y={ROAD_Y} width="640" height={40} fill="#8CCB6A" />
      {/* The mountains, with snow on the highest peak. */}
      <polygon points="60,338 170,150 232,196 320,64 404,160 470,112 580,338" fill="#6FA35A" />
      <polygon points="320,64 298,102 312,96 322,108 334,94 344,100" fill="#FFFFFF" />
      {/* The road, and the tunnel cut open through the mountain. */}
      <rect y={ROAD_Y - 20} width="640" height={20} fill="#5B6573" />
      <motion.rect x={PORTAL_W} y={ROAD_Y - 30} width={PORTAL_E - PORTAL_W} height={32} fill="#3A3F47" strokeWidth="4"
        initial={false} animate={{ stroke: on ? HIGHLIGHT : '#4E5A68' }} transition={fade} />
      {Array.from({ length: 13 }, (_, k) => (
        <circle key={k} cx={PORTAL_W + 15 + k * 30} cy={ROAD_Y - 24} r={2.5} fill="#F2C230" />
      ))}
      {[PORTAL_W, PORTAL_E].map((x) => (
        <path key={x} d={`M${x - 16} ${ROAD_Y} V${ROAD_Y - 30} A16 16 0 0 1 ${x + 16} ${ROAD_Y - 30} V${ROAD_Y}`}
          fill="none" stroke="#B8C2CE" strokeWidth="6" />
      ))}
      <Car x={carX} y={ROAD_Y - 4} color="#E0463A" />
      {/* How long the tunnel is. */}
      <motion.g initial={false} animate={{ opacity: on ? 1 : 0.6 }} transition={fade}>
        <path d={`M${PORTAL_W + 16} 262H${PORTAL_E - 16}`} stroke="#FFFFFF" strokeWidth="3" />
        <path d={`M${PORTAL_W + 6} 262l12 -7v14z M${PORTAL_E - 6} 262l-12 -7v14z`} fill="#FFFFFF" />
        <rect x={238} y={226} width={164} height={28} rx={8} fill={on ? HIGHLIGHT : '#4E5A68'} />
        <text x={320} y={246} textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">12.9 公里 km</text>
      </motion.g>
      {/* Signs: the freeway number, the tunnel's name and the two towns. */}
      <path d="M42 192 h52 v26 q0 14 -26 22 q-26 -8 -26 -22z" fill="#2E7D4F" stroke="#FFFFFF" strokeWidth="2" />
      <text x={68} y={210} textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">國道5號</text>
      <text x={68} y={226} textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">No. 5</text>
      <rect x={10} y={254} width={116} height={36} rx={5} fill="#2E7D4F" stroke="#FFFFFF" strokeWidth="2" />
      <text x={68} y={269} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">雪山隧道</text>
      <text x={68} y={284} textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">Hsuehshan Tunnel</text>
      <text x={14} y={364} fontSize="14" fontWeight="800" fill={INK}>← 臺北 Taipei</text>
      <text x={626} y={364} textAnchor="end" fontSize="14" fontWeight="800" fill={INK}>宜蘭 Yilan →</text>
    </g>
  )
}

export default function SubwayTunnel({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const view = focus === 'tbm' || focus === 'mountain' ? focus : 'subway'
  const fade = { duration: still ? 0 : 0.5 }
  // One clock for every moving part. With reduced motion it stays at a time that puts the train
  // and the cars in view.
  const [time, setTime] = useState(4)
  useAnimationFrame((t) => {
    if (!still) setTime(t / 1000)
  })

  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="地下和山裡的隧道：剖開的馬路下面有捷運在隧道裡跑；潛盾機用會轉的刀頭往前挖，輸送帶把土運走，後面是水泥圓環；車子從臺北那邊開進雪山隧道，從宜蘭那邊出來，旁邊有國道5號和12.9公里的標誌 Tunnels under a city and through a mountain: an MRT train runs in a tunnel under a street cut open; a tunnel boring machine digs with a spinning cutter while a conveyor carries the dirt back and concrete rings line the tunnel; a car drives into Hsuehshan Tunnel on the Taipei side and comes out on the Yilan side, with National Freeway 5 and 12.9 km signs">
      <rect width="640" height="420" fill="#E0E7EF" />
      {(['subway', 'tbm', 'mountain'] as const).map((v) => (
        <motion.g key={v} initial={false} animate={{ opacity: view === v ? 1 : 0 }} transition={fade}
          style={{ pointerEvents: 'none' }}>
          {v === 'subway' && <Subway time={time} on={focus === 'subway'} />}
          {v === 'tbm' && <Boring time={time} on={focus === 'tbm'} />}
          {v === 'mountain' && <Mountain time={time} on={focus === 'mountain'} />}
        </motion.g>
      ))}
      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
