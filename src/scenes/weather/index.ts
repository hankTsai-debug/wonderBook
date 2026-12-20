import type { Scene } from '../types.ts'
import Clouds from './Clouds.tsx'
import Lightning from './Lightning.tsx'
import Rainbow from './Rainbow.tsx'
import Seasons from './Seasons.tsx'
import Tornado from './Tornado.tsx'
import Typhoon from './Typhoon.tsx'
import WaterCycle from './WaterCycle.tsx'
import Aurora from './Aurora.tsx'

export const SCENES: Record<string, Scene> = {
  'water-cycle': {
    flat: WaterCycle,
    focus: ['evaporation', 'condensation', 'precipitation'],
    label: '水的循環：蒸發、凝結和下雨 The water cycle: evaporation, condensation and rain',
  },
  lightning: { flat: Lightning, focus: ['spark', 'thunder', 'safety'], label: '雷雨雲、閃電和房子 A storm cloud, lightning and a house' },
  rainbow: { flat: Rainbow, focus: ['colors', 'drops', 'double'], label: '雨後的彩虹 A rainbow after the rain' },
  clouds: { flat: Clouds, focus: ['droplets', 'seeds', 'shapes'], label: '天空裡的卷雲、積雲和層雲 Cirrus, cumulus and stratus clouds in the sky' },
  typhoon: { flat: Typhoon, focus: ['ocean', 'spin', 'eye'], label: '從天空往下看的颱風和臺灣 A typhoon and Taiwan seen from above' },
  tornado: { flat: Tornado, focus: ['funnel', 'wind', 'safety'], label: '雷雨雲下的龍捲風，和剖開的房子 A tornado under a thunderstorm, and a house cut open' },
  seasons: {
    flat: Seasons,
    focus: ['tilt', 'not-distance', 'noon-sun'],
    label: '太陽、繞著太陽的斜斜地球，和北回歸線上中午的影子 The Sun, the tilted Earth on its orbit, and noon shadows on the Tropic of Cancer',
  },
  aurora: {
    flat: Aurora,
    focus: ['magnet', 'particles', 'glow'],
    label: '太陽、有磁場的地球、南北極的光圈，和夜空裡的極光 The Sun, Earth with its magnetic field, glowing rings at the poles, and an aurora in the night sky',
  },
}
