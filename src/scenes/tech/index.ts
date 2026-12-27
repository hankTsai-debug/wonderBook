import type { Scene } from '../types.ts'
import Elevator from './Elevator.tsx'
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
import BeamBridge from './bridges/BeamBridge.tsx'
import ArchBridge from './bridges/ArchBridge.tsx'
import SuspensionBridge from './bridges/SuspensionBridge.tsx'
import CableStayedBridge from './bridges/CableStayedBridge.tsx'
import TrussBridge from './bridges/TrussBridge.tsx'
import CantileverBridge from './bridges/CantileverBridge.tsx'
import MovableBridge from './bridges/MovableBridge.tsx'

export const SCENES: Record<string, Scene> = {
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
  'beam-bridge': {
    flat: BeamBridge,
    focus: ['pier', 'girder', 'viaduct'],
    label: '樑橋：河谷上一排橋墩，撐著一段接一段的樑，兩個橋墩之間大約80公尺；樑切開來是I字形或空心的箱型樑；高鐵的彰化高雄高架橋穿過田野，上面有四個車站，列車滑過去 A beam bridge: a row of piers across a valley holds up one beam after another, about 80 m between two piers; a beam cut open is an I-shape or a hollow box girder; the high-speed rail viaduct crosses the fields with four stations on top, and a train glides along',
  },
  'arch-bridge': {
    flat: ArchBridge,
    focus: ['abutment', 'keystone', 'deck'],
    label: '拱橋：小溪上的石拱橋，楔形石塊排成半圓，兩頭的橋台把拱頂住，沒有橋台拱腳就會張開；蓋的時候先搭木頭拱架，最後放進最上面的拱心石；淡水河上的關渡大橋有紅色鋼拱，車子從拱中間開過 An arch bridge: a stone arch over a stream, wedge-shaped stones in a half circle, with abutments holding its two ends, and without them the feet spread apart; a wooden centring frame holds the stones while it is built, and the keystone goes in last at the top; Guandu Bridge over the Tamsui River has red steel arches that cars drive through',
  },
  'suspension-bridge': {
    flat: SuspensionBridge,
    focus: ['cable', 'anchorage', 'tower'],
    label: '吊橋：海灣上兩座高塔，主纜跨過塔頂、在中間垂下來，路面吊在下面；放大主纜，裡面是27572條細鋼絲；主纜兩頭鑽進岸上的混凝土錨碇，主纜壓著塔；新店溪上的碧潭吊橋有兩座橋塔，只有行人在走 A suspension bridge: two towers over a bay, a main cable over the tower tops that sags between them, and the road hanging below; zoomed in, the main cable holds 27,572 thin wires; both cable ends go into concrete anchorages on the shore, and the cable presses on the towers; Bitan Suspension Bridge over the Xindian River has two towers and only people walking',
  },
  'cable-stayed-bridge': {
    flat: CableStayedBridge,
    focus: ['tower', 'stay', 'deck'],
    label: '斜張橋：夕陽下淡水河口的淡江大橋，只有一座約211公尺高的白色橋塔，直直的鋼索從塔拉住路面；鋼索可以排成豎琴式或扇式；蓋橋時路面從塔往兩邊一段段長出去，每段都有一條新鋼索 A cable-stayed bridge: Danjiang Bridge at the mouth of the Tamsui River at sunset, with one white tower about 211 m tall and straight cables from the tower holding the road; the cables can make a harp or a fan; the road is built out from the tower piece by piece, each piece with a new cable',
  },
  'truss-bridge': {
    flat: TrussBridge,
    focus: ['triangle', 'member', 'deck'],
    label: '桁架橋：桌上用棍子做的四邊形一推就歪掉，三角形推了也不變形，四邊形加一根斜棍就穩了；鋼桁架橋用很多根鋼條拼成三角形，卡車開過時有的鋼條被壓、有的被拉；路面可以在桁架上面（上承式），也可以在桁架中間（下承式） A truss bridge: on a table, a square of sticks folds when pushed, a triangle keeps its shape, and a diagonal stick makes the square firm; a steel truss bridge is built of straight bars in triangles, and as a truck crosses some bars are pushed and some are pulled; the road can sit on top of the truss (a deck truss) or run through it (a through truss)',
  },
  'cantilever-bridge': {
    flat: CantileverBridge,
    focus: ['arm', 'center-span', 'pier'],
    label: '懸臂橋：很深的峽谷上一座紅色鋼橋，像福斯橋；兩座橋墩各往兩邊伸出硬硬的手臂，像跳水板；兩隻手臂一起抬著中間短短的一段橋，火車開過；水裡不用搭支架，兩邊的手臂像蹺蹺板一樣平衡 A cantilever bridge: a red steel bridge over a deep gorge, like the Forth Bridge; stiff arms reach out both ways from each of two piers, like diving boards; two arms hold up a short middle span, and a train crosses; no props stand in the water, and the arms on each side balance like a seesaw',
  },
  'movable-bridge': {
    flat: MovableBridge,
    focus: ['bascule', 'swing', 'lift'],
    label: '會打開的橋：倫敦塔橋的兩片路面翹到82度，橋墩裡的配重往下擺，大船開過去；從上面看高雄的大港橋，白色橋面轉開，小船開過；升降橋兩頭有塔，整段路面直直升高，配重往下降，船從下面開過 Bridges that open: Tower Bridge\'s two road halves tip up to 82 degrees while counterweights swing down inside the piers, and a ship passes; Kaohsiung\'s Great Harbour Bridge seen from above, its white deck turning aside for a small boat; a lift bridge with a tower at each end, its whole deck rising straight up while counterweights go down, and a ship passing under',
  },
}
