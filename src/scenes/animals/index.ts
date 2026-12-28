import type { Scene } from '../types.ts'
import BlackBear from './BlackBear.tsx'
import Butterfly from './Butterfly.tsx'
import Elephant from './Elephant.tsx'
import FishTank from './FishTank.tsx'
import FlyEyes from './FlyEyes.tsx'
import Frog from './Frog.tsx'
import Giraffe from './Giraffe.tsx'
import Honeybee from './Honeybee.tsx'
import Krill from './Krill.tsx'
import LeopardCat from './LeopardCat.tsx'
import Penguin from './Penguin.tsx'
import WeddellSeal from './WeddellSeal.tsx'

export const SCENES: Record<string, Scene> = {
  butterfly: { flat: Butterfly, focus: ['egg', 'caterpillar', 'chrysalis'], label: '帝王斑蝶的一生 The life cycle of a monarch butterfly' },
  honeybee: { flat: Honeybee, focus: ['queen', 'workers', 'flowers'], label: '蜂窩裡和花朵上的蜜蜂 Honeybees in the hive and on flowers' },
  elephant: { flat: Elephant, focus: ['trunk', 'ears', 'food'], label: '一隻亞洲象 An Asian elephant' },
  penguin: { flat: Penguin, focus: ['home', 'egg', 'chicks'], label: '南極冰上的皇帝企鵝 An emperor penguin on the Antarctic ice' },
  frog: { flat: Frog, focus: ['eggs', 'tadpole', 'frog'], label: '青蛙的一生 The life cycle of a frog' },
  'fly-eyes': { flat: FlyEyes, focus: ['many', 'around', 'fast'], label: '蒼蠅的臉和從上面看的蒼蠅 A fly’s face up close, and a fly seen from above' },
  'black-bear': { flat: BlackBear, focus: ['mark', 'climb', 'food'], label: '臺灣山上森林裡的黑熊 A Formosan black bear in a Taiwan mountain forest' },
  'leopard-cat': { flat: LeopardCat, focus: ['look', 'night', 'help'], label: '淺山森林和農田邊的石虎 A leopard cat by a hill forest and a farm' },
  giraffe: { flat: Giraffe, focus: ['neck', 'tongue', 'calf'], label: '非洲草原上的長頸鹿 A giraffe on the African savanna' },
  'weddell-seal': { flat: WeddellSeal, focus: ['home', 'holes', 'dive'], label: '南極海冰上下的威德爾海豹 A Weddell seal above and below the Antarctic sea ice' },
  'fish-tank': { flat: FishTank, focus: ['bubbler', 'plant', 'rocks'], label: '家裡的魚缸：冒泡器、水草、石頭和過濾器 A home fish tank with a bubbler, a water plant, rocks and a filter' },
  krill: { flat: Krill, focus: ['body', 'swarm', 'food'], label: '南極海冰下面的磷蝦 Antarctic krill under the sea ice' },
}
