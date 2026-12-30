import type { Scene } from '../types.ts'
import BirdFlight from './BirdFlight.tsx'
import BlackBear from './BlackBear.tsx'
import Butterfly from './Butterfly.tsx'
import Camouflage from './Camouflage.tsx'
import Elephant from './Elephant.tsx'
import FlyEyes from './FlyEyes.tsx'
import FoodChain from './FoodChain.tsx'
import Frog from './Frog.tsx'
import GiantPanda from './GiantPanda.tsx'
import Giraffe from './Giraffe.tsx'
import Honeybee from './Honeybee.tsx'
import Koala from './Koala.tsx'
import LeopardCat from './LeopardCat.tsx'
import RedKangaroo from './RedKangaroo.tsx'

export const SCENES: Record<string, Scene> = {
  butterfly: { flat: Butterfly, focus: ['egg', 'caterpillar', 'chrysalis'], label: '帝王斑蝶的一生 The life cycle of a monarch butterfly' },
  honeybee: { flat: Honeybee, focus: ['queen', 'workers', 'flowers'], label: '蜂窩裡和花朵上的蜜蜂 Honeybees in the hive and on flowers' },
  elephant: { flat: Elephant, focus: ['trunk', 'ears', 'food'], label: '一隻亞洲象 An Asian elephant' },
  frog: { flat: Frog, focus: ['eggs', 'tadpole', 'frog'], label: '青蛙的一生 The life cycle of a frog' },
  'fly-eyes': { flat: FlyEyes, focus: ['many', 'around', 'fast'], label: '蒼蠅的臉和從上面看的蒼蠅 A fly’s face up close, and a fly seen from above' },
  'black-bear': { flat: BlackBear, focus: ['mark', 'climb', 'food'], label: '臺灣山上森林裡的黑熊 A Formosan black bear in a Taiwan mountain forest' },
  'leopard-cat': { flat: LeopardCat, focus: ['look', 'night', 'help'], label: '淺山森林和農田邊的石虎 A leopard cat by a hill forest and a farm' },
  giraffe: { flat: Giraffe, focus: ['neck', 'tongue', 'calf'], label: '非洲草原上的長頸鹿 A giraffe on the African savanna' },
  'giant-panda': { flat: GiantPanda, focus: ['bamboo', 'paw', 'cub'], label: '竹林裡吃竹子的大貓熊 A giant panda eating bamboo in a bamboo forest' },
  'red-kangaroo': { flat: RedKangaroo, focus: ['tail', 'pouch', 'legs'], label: '紅土草原上的紅袋鼠媽媽和育兒袋裡的寶寶 A red kangaroo mother on red earth, with a joey in her pouch' },
  koala: { flat: Koala, focus: ['leaves', 'joey', 'pouch'], label: '尤加利樹上的無尾熊媽媽和寶寶 A koala mother and her joey in a eucalyptus tree' },
  'bird-flight': { flat: BirdFlight, focus: ['wings', 'flap', 'bones'], label: '在山丘上飛的鳥：翅膀、往下推的空氣和空心的骨頭 A bird flying over hills: its wings, the air pushed down, and hollow bones' },
  'food-chain': { flat: FoodChain, focus: ['plants', 'eaters', 'ocean'], label: '陸地和海裡的兩條食物鏈 Two food chains, on land and in the sea' },
  camouflage: { flat: Camouflage, focus: ['match', 'pattern', 'twig'], label: '找找看：躲在草裡、落葉上和樹枝上的動物 Find the animals hiding in grass, on fallen leaves and on a branch' },
}
