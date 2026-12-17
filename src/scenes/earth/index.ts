import type { Scene } from '../types.ts'
import Earthquake from './Earthquake.tsx'
import InsideEarth from './InsideEarth.tsx'
import Mountains from './Mountains.tsx'
import OceansContinents from './OceansContinents.tsx'
import Rivers from './Rivers.tsx'
import Rocks from './Rocks.tsx'
import Volcano from './Volcano.tsx'

export const SCENES: Record<string, Scene> = {
  volcano: { flat: Volcano, focus: ['magma', 'lava', 'taiwan'], label: '剖開的火山：岩漿、通道和熔岩 A volcano cut open: magma, its pipe and lava' },
  earthquake: {
    flat: Earthquake,
    focus: ['plates', 'slip', 'safety'],
    label: '地底的板塊和上面的房間，孩子躲在桌子下 Plates under the ground and a room above, with a child under a table',
  },
  rocks: { flat: Rocks, focus: ['igneous', 'sedimentary', 'cycle'], label: '火成岩、沉積岩和變質岩的岩石循環 The rock cycle: igneous, sedimentary and metamorphic rock' },
  mountains: { flat: Mountains, focus: ['push', 'yushan', 'cold'], label: '玉山和地底互相擠壓的板塊 Yushan and the plates pushing together under it' },
  'oceans-continents': {
    flat: OceansContinents,
    focus: ['ocean', 'five-oceans', 'continents'],
    label: '世界地圖：七大洲和五大洋 A world map: seven continents and five oceans',
  },
  'inside-earth': { flat: InsideEarth, focus: ['crust', 'mantle', 'core'], label: '切開的地球：地殼、地函和地核 The Earth cut open: crust, mantle and core' },
  rivers: { flat: Rivers, focus: ['downhill', 'valley', 'sea'], label: '從高山流到大海的河流 A river flowing from the mountains to the sea' },
}
