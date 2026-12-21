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
import SubwayTunnel from './SubwayTunnel.tsx'
import ParkingTower from './ParkingTower.tsx'
import UtilityPipes from './UtilityPipes.tsx'
import Reservoir from './Reservoir.tsx'
import PTrap from './PTrap.tsx'
import GarbageCompactor from './GarbageCompactor.tsx'
import Pump from './Pump.tsx'
import Railway from './Railway.tsx'
import HighSpeedRail from './HighSpeedRail.tsx'
import TallBuilding from './TallBuilding.tsx'
import Bridge from './Bridge.tsx'
import Crane from './Crane.tsx'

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
  'subway-tunnel': {
    flat: SubwayTunnel,
    focus: ['subway', 'tbm', 'mountain'],
    label: '地下和山裡的隧道：剖開的馬路下面有捷運在隧道裡跑；潛盾機用會轉的刀頭往前挖，輸送帶把土運走，後面是水泥圓環；車子從臺北那邊開進雪山隧道，從宜蘭那邊出來，旁邊有國道5號和12.9公里的標誌 Tunnels under a city and through a mountain: an MRT train runs in a tunnel under a street cut open; a tunnel boring machine digs with a spinning cutter while a conveyor carries the dirt back and concrete rings line the tunnel; a car drives into Hsuehshan Tunnel on the Taipei side and comes out on the Yilan side, with National Freeway 5 and 12.9 km signs',
  },
  'parking-tower': {
    flat: ParkingTower,
    focus: ['drive-in', 'lift', 'save-space'],
    label: '停車塔剖面：中間的升降機井、兩邊一層一層停好的車、門口的車台板，旁邊有在黃線外等的一家人、書架和摩天輪，還有平面停車場和停車塔的比較 A parking tower cut open: a lift shaft in the middle, parked cars on each floor on both sides and a tray at the door, with a family waiting behind a yellow line, a bookshelf, a Ferris wheel and a flat car park next to a tower',
  },
  'utility-pipes': {
    flat: UtilityPipes,
    focus: ['pipes', 'tunnel', 'manhole'],
    label: '馬路像蛋糕一樣切開：下面一層層的電力、電信、自來水、瓦斯管和大下水道，有梯子的人孔通到下水道，右邊是放著管線架、有燈和戴安全帽工人的共同管道，天上放大了畫著魚、樹、鳥的新人孔蓋 A road cut open like a cake: layers of power and phone cables, water and gas pipes and a big sewer, a manhole with a ladder down to the sewer, a utility tunnel with racks of pipes, a lamp and a worker in a helmet, and a new manhole cover with a fish, a tree and a bird shown up close',
  },
  reservoir: {
    flat: Reservoir,
    focus: ['dam', 'store', 'release'],
    label: '山谷的剖面：下雨的雲、山上的河流進水壩後面的大湖，水壩下面的閘門和水管把水送到發電廠，河水再流到淨水場和小鎮 A valley cut open: a rain cloud, a river running down the mountain into a lake behind a dam, a gate and pipe under the dam taking water to a power plant, and the river flowing on to a water plant and a small town',
  },
  'p-trap': {
    flat: PTrap,
    focus: ['bend', 'seal', 'dry'],
    label: '浴室的剖面：洗手台下面的水管彎成 S 形，彎的底部留著一點水，下水道的臭氣和小蟲被水擋住；旁邊剖開的馬桶裡也有一樣的彎管；水乾了以後倒一杯水補回來 A bathroom cut open: the pipe under a sink bends into an S with a little water left in the bottom, which stops smelly sewer air and a bug; a toilet cut open beside it has the same bend inside; when the water dries up a cup of water fills it again',
  },
  'garbage-compactor': {
    flat: GarbageCompactor,
    focus: ['hopper', 'squeeze', 'empty'],
    label: '剖開的垃圾車後半部：車身裡壓緊的垃圾和前面的排出板，後車斗裡有開口、推板和油壓缸；在焚化廠，後車斗升起，排出板把垃圾推進垃圾貯坑 The back half of a garbage truck cut open: squeezed trash in the body with the ejector plate at its front, and the rear hopper with its opening, packer blade and hydraulic cylinder; at the incinerator the rear hopper lifts and the ejector plate pushes the trash into the trash pit',
  },
  pump: {
    flat: Pump,
    focus: ['spin', 'up', 'tank'],
    label: '公寓大樓剖面：地下的自來水管接到1樓的蓄水池，旁邊的抽水馬達把水沿著水管推上屋頂的水塔，水再往下流到每一層的水龍頭，旁邊放大的泡泡裡有會轉的葉輪 An apartment building cut open: a water main under the ground fills a ground tank on the first floor, a pump beside it pushes the water up a pipe to the roof tank, and the water flows down to a tap on every floor, with a zoom bubble showing the spinning impeller',
  },
  railway: {
    flat: Railway,
    focus: ['track', 'wheels', 'switch'],
    label: '鐵軌的側面：火車車廂停在鐵軌上，鐵軌架在枕木上，枕木下面鋪著道碴；右上放大的泡泡從前面看一對車輪，輪子內側有輪緣；右下從上面看轉轍器，尖軌移動，小火車開進旁邊的軌道 A train track from the side: a train car on the rails, the rails on sleepers and the sleepers on a bed of stones called ballast; a zoom bubble at the top right shows a pair of wheels from the front with a flange on the inside of each wheel; a panel at the bottom right shows a switch from above, where the switch rails slide and a small train takes the side track',
  },
  'high-speed-rail': {
    flat: HighSpeedRail,
    focus: ['nose', 'power', 'track'],
    label: '高架橋上的高鐵：白色車身、橘色線條和長長的車頭，車頂的集電弓碰著上面的電線，空氣順著車頭流過去，高架橋下面有道路和田；左上放大的泡泡裡，集電弓在電線下面滑動 A high-speed train on a viaduct: a white body with an orange stripe and a long nose, a pantograph on the roof touching the wire above, air flowing over the nose, and a road and fields under the viaduct; a zoom bubble at the top left shows the pantograph sliding under the wire',
  },
  'tall-building': {
    flat: TallBuilding,
    focus: ['frame', 'foundation', 'sway'],
    label: '大樓剖面：左半邊切開，看得到鋼做的柱子和樑；地底下也切開，長長的樁穿過泥土到岩石；旁邊有一間蓋在土上的小房子；地震時大樓會彎一彎，旁邊的泡泡裡有一個會彎的迴紋針 A tall building with its left half cut away to show steel columns and beams; the ground is cut open too, with long piles going down through the soil to the rock; a small house sits on the soil beside it; in an earthquake the building bends, and a bubble shows a bending paperclip',
  },
  bridge: {
    flat: Bridge,
    focus: ['beam', 'arch', 'cables'],
    label: '同一條河上的三種橋，小卡車開過去：樑橋架在兩個橋墩上，上面被擠、下面被拉；拱橋把重量沿著拱推到兩頭；吊橋的鋼索跨過兩座高塔、兩頭固定，路面吊在下面 Three bridges over one river, with a small truck driving across: a beam bridge on two piers, squeezed on top and stretched below; an arch bridge that carries the weight along its curve to the ends; a suspension bridge with cables over two towers, tied down at both ends, and the road hanging below',
  },
  crane: {
    flat: Crane,
    focus: ['balance', 'hook', 'cab'],
    label: '正在蓋的大樓旁邊的塔式起重機：塔身站在水泥底座上，右邊長手臂有小車子和吊鉤，吊著一捆鋼樑，左邊短手臂掛著水泥配重，中間是駕駛室，司機從塔身裡的梯子爬上去；左下的泡泡裡有一個蹺蹺板 A tower crane beside a building going up: the mast stands on a concrete base, the long jib on the right has a trolley and a hook carrying a bundle of steel beams, the short counter-jib on the left holds concrete counterweights, and the operator climbs a ladder inside the mast to the cab; a bubble at the bottom left shows a seesaw',
  },
}
