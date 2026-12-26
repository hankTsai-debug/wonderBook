import type { Scene } from '../types.ts'
import Clouds from './Clouds.tsx'
import CloudTypes from './CloudTypes.tsx'
import ColdAirMass from './ColdAirMass.tsx'
import Lightning from './Lightning.tsx'
import Rainbow from './Rainbow.tsx'
import RaindropShape from './RaindropShape.tsx'
import Seasons from './Seasons.tsx'
import SkyColor from './SkyColor.tsx'
import Tornado from './Tornado.tsx'
import Typhoon from './Typhoon.tsx'
import WaterCycle from './WaterCycle.tsx'
import Aurora from './Aurora.tsx'
import Fog from './Fog.tsx'
import Hail from './Hail.tsx'
import Snowflake from './Snowflake.tsx'
import Wind from './Wind.tsx'

export const SCENES: Record<string, Scene> = {
  'water-cycle': {
    flat: WaterCycle,
    focus: ['evaporation', 'condensation', 'precipitation'],
    label: '水的循環：蒸發、凝結和下雨 The water cycle: evaporation, condensation and rain',
  },
  lightning: { flat: Lightning, focus: ['spark', 'thunder', 'safety'], label: '雷雨雲、閃電和房子 A storm cloud, lightning and a house' },
  rainbow: { flat: Rainbow, focus: ['colors', 'drops', 'double'], label: '雨後的彩虹 A rainbow after the rain' },
  clouds: { flat: Clouds, focus: ['droplets', 'seeds', 'white'], label: '天空裡的卷雲、積雲和層雲 Cirrus, cumulus and stratus clouds in the sky' },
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
  wind: { flat: Wind, focus: ['moving-air', 'pressure', 'sea-breeze'], label: '海邊的風、旗子、風向袋和風速計 Wind at the seaside, with a flag, a windsock and an anemometer' },
  fog: { flat: Fog, focus: ['droplets', 'forms', 'safety'], label: '起霧的港口、燈塔和開著近光燈的車 A foggy harbour with a lighthouse, and a car with low beams on' },
  hail: { flat: Hail, focus: ['updraft', 'falls', 'size'], label: '雷雨雲裡長大的冰雹，掉到車子上 Hail growing inside a thunderstorm and falling onto a car' },
  'cold-air-mass': {
    flat: ColdAirMass,
    focus: ['flow', 'monsoon', 'levels'],
    label: '冬天的冷空氣從亞洲大陸吹到臺灣 Winter\'s cold air blowing from the land of Asia to Taiwan',
  },
  'raindrop-shape': {
    flat: RaindropShape,
    focus: ['round', 'bun', 'break'],
    label: '放大的雨滴：小的圓圓的，大的像漢堡麵包，太大的會破掉 Raindrops seen big: small ones are round, bigger ones look like a bun, very big ones break',
  },
  'sky-color': { flat: SkyColor, focus: ['white-light', 'blue', 'sunset'], label: '陽光、藍色的天空和紅色的夕陽 Sunlight, a blue sky and a red sunset' },
  'cloud-types': {
    flat: CloudTypes,
    focus: ['cumulus', 'layers', 'cumulonimbus'],
    label: '不同高度的層雲、積雲、卷雲和積雨雲 Stratus, cumulus, cirrus and a cumulonimbus at their own heights',
  },
  snowflake: { flat: Snowflake, focus: ['seed', 'six-arms', 'unique'], label: '一片有六隻手臂的大雪花，和飄下來的小雪花 One big snowflake with six arms, and small snowflakes falling' },
}
