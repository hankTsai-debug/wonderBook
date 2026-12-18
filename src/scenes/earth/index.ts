import type { Scene } from '../types.ts'
import Earthquake from './Earthquake.tsx'
import Glaciers from './Glaciers.tsx'
import GreenSahara from './GreenSahara.tsx'
import InsideEarth from './InsideEarth.tsx'
import Mountains from './Mountains.tsx'
import NorthPole from './NorthPole.tsx'
import OceansContinents from './OceansContinents.tsx'
import Rivers from './Rivers.tsx'
import Rocks from './Rocks.tsx'
import SouthPole from './SouthPole.tsx'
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
  'north-pole': {
    flat: NorthPole,
    focus: ['sea-ice', 'animals', 'sun'],
    label: '漂在北極海上的海冰、北極熊和不下山的太陽 Sea ice floating on the Arctic Ocean, a polar bear and a Sun that does not set',
  },
  'south-pole': {
    flat: SouthPole,
    focus: ['ice-cap', 'cold', 'bear-penguin'],
    label: '切開的南極洲：厚冰下面的陸地，還有企鵝和北極熊 Antarctica cut open: land under thick ice, with penguins and a polar bear',
  },
  glaciers: {
    flat: Glaciers,
    focus: ['snow', 'flow', 'cirque'],
    label: '從山上慢慢流下來的冰河，和雪山的圈谷 A glacier moving slowly down a mountain valley, and the cirque on Xueshan',
  },
  'green-sahara': {
    flat: GreenSahara,
    focus: ['green', 'tilt', 'dust'],
    label: '亞馬遜雨林、大西洋和撒哈拉沙漠 The Amazon rainforest, the Atlantic Ocean and the Sahara Desert',
  },
}
