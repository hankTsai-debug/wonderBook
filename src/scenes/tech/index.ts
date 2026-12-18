import type { Scene } from '../types.ts'
import Microwave from './Microwave.tsx'
import Elevator from './Elevator.tsx'
import Fridge from './Fridge.tsx'
import Airplane from './Airplane.tsx'
import EasyCard from './EasyCard.tsx'
import GarbageTruck from './GarbageTruck.tsx'
import TapWater from './TapWater.tsx'
import PhoneCall from './PhoneCall.tsx'
import Escalator from './Escalator.tsx'
import Toilet from './Toilet.tsx'
import TrafficLight from './TrafficLight.tsx'

export const SCENES: Record<string, Scene> = {
  microwave: {
    flat: Microwave,
    focus: ['waves', 'water', 'safe'],
    label: '微波爐剖面：旁邊的磁控管、金屬箱子裡的一碗飯和盤子、控制面板，旁邊有放大的水分子、開門就停的小微波爐和不放金屬湯匙的標誌 A microwave oven cut open: the magnetron at the side, a bowl of rice on a plate in the metal box and the control panel, with water molecules up close, a small oven that stops when its door opens and a no-metal-spoon sign',
  },
  elevator: {
    flat: Elevator,
    focus: ['motor', 'counterweight', 'safety'],
    label: '大樓剖面：機房裡的馬達和輪子、電梯車廂、配重、軌道和安全煞車，旁邊是台北101和樓梯標誌 A building cut open: a motor and wheel in the machine room, the elevator car, the counterweight, rails and a safety brake, with Taipei 101 and a stairs sign beside it',
  },
  easycard: {
    flat: EasyCard,
    focus: ['coil', 'waves', 'talk'],
    label: '透明的悠遊卡，看得到線圈和晶片，旁邊是捷運閘門和讀卡機 A see-through EasyCard showing its coil and chip, next to an MRT gate with a card reader',
  },
  airplane: {
    flat: Airplane,
    focus: ['wing', 'engine', 'forces'],
    label: '天空和跑道：機翼把空氣往下推產生升力，飛機在跑道上加速起飛，飛機上的四個力：升力、重量、推力、阻力 The sky over a runway: a wing turns the air down to make lift, a plane speeds down the runway and takes off, and four forces on a plane: lift, weight, thrust and drag',
  },
  fridge: {
    flat: Fridge,
    focus: ['refrigerant', 'outside', 'food'],
    label: '冰箱剖面：架子上的牛奶和水果、裡面的藍色冷媒管、底下的壓縮機和背後的散熱管，旁邊有溫度計和細菌 A fridge cut open: milk and fruit on the shelves, a blue refrigerant pipe inside, the compressor at the bottom and the coils at the back, with a thermometer and sleepy germs beside it',
  },
  'garbage-truck': {
    flat: GarbageTruck,
    focus: ['music', 'recycle', 'burn'],
    label: '街道上有黃色垃圾車和資源回收車，旁邊是剖開的焚化廠，裡面有火、鍋爐、發電機和燈泡 A street with a yellow garbage truck and a recycling truck, next to an incinerator cut open to show the fire, boiler, generator and a light bulb',
  },
  'tap-water': {
    flat: TapWater,
    focus: ['source', 'clean', 'pipes'],
    label: '自來水的旅程：下雨的山、河流、翡翠水庫的大壩、淨水場的沉澱池、過濾池和清水池、抽水機、地下水管、屋頂的水塔和水龍頭 Tap water\'s trip: rain on the mountains, a river, the Feitsui Reservoir dam, a treatment plant with settling, filter and clear-water tanks, a pump, a pipe under the ground, a roof water tank and a tap',
  },
  'phone-call': {
    flat: PhoneCall,
    focus: ['mic', 'tower', 'far'],
    label: '一個小孩用手機打給朋友：麥克風把聲音變成電和數字，電波飛到基地台，兩座基地台各站在地上一格六角形的中間，地下的電纜把聲音傳到朋友那邊 A child calls a friend: the microphone turns the voice into electricity and numbers, radio waves fly to a cell tower, two towers each stand in the middle of a hexagon cell, and a cable under the ground carries the voice to the friend\'s side',
  },
  escalator: {
    flat: Escalator,
    focus: ['loop', 'flat', 'handrail'],
    label: '手扶梯剖面：階梯裝在一圈鏈條上，上面往上走，下面繞回來，兩頭有齒輪，頂上有馬達，還有一起走的扶手和黃色框框 An escalator cut open: steps on a chain loop go up on top and come back underneath, round a gear at each end, with a motor at the top, a moving handrail and a yellow box on the step',
  },
  toilet: {
    flat: Toilet,
    focus: ['flush', 'sewer', 'clean'],
    label: '馬桶的水去哪裡：剖開的房子裡有馬桶和水箱，地底下的小水管接到馬路下的大污水管，送到污水處理廠的攔污柵和微生物池，乾淨的水流進有魚的河 Where toilet water goes: a house cut open shows a toilet and its tank, small pipes under the ground join a big sewer pipe under the road, which goes to a treatment plant with a screen and a tank of microbes, and clean water flows into a river with a fish',
  },
  'traffic-light': {
    flat: TrafficLight,
    focus: ['timer', 'sensor', 'walk'],
    label: '從上面看的十字路口：大路和小路、兩組紅綠燈、有時鐘的控制器、小路上的感應器和車子，旁邊是有倒數和按鈕的行人號誌 A crossroads seen from above: a big road and a small road, two traffic lights, a controller with a clock, a sensor and a car on the small road, and a walk signal with a countdown and a button',
  },
}
