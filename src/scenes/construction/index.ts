// 蓋房子's scenes, one per topic (see ../registry.ts).
import type { Scene } from '../types.ts'
import Crane from './Crane.tsx'
import Bulldozer from './Bulldozer.tsx'
import Concrete from './Concrete.tsx'
import ConcreteMixer from './ConcreteMixer.tsx'
import DumpTruck from './DumpTruck.tsx'
import Excavator from './Excavator.tsx'
import PileDriver from './PileDriver.tsx'
import RoadRoller from './RoadRoller.tsx'
import SiteFence from './SiteFence.tsx'

export const SCENES: Record<string, Scene> = {
  crane: {
    flat: Crane,
    focus: ['balance', 'hook', 'cab'],
    label: '正在蓋的大樓旁邊的塔式起重機：塔身站在水泥底座上，右邊長手臂有小車子和吊鉤，吊著一捆鋼樑，左邊短手臂掛著水泥配重，中間是駕駛室，司機從塔身裡的梯子爬上去；左下的泡泡裡有一個蹺蹺板 A tower crane beside a building going up: the mast stands on a concrete base, the long jib on the right has a trolley and a hook carrying a bundle of steel beams, the short counter-jib on the left holds concrete counterweights, and the operator climbs a ladder inside the mast to the cab; a bubble at the bottom left shows a seesaw',
  },
  excavator: {
    flat: Excavator,
    focus: ['arm', 'oil', 'turn'],
    label: '土堆旁邊的黃色挖土機：履帶上有轉盤，上半身有駕駛室、大臂、小臂和挖斗；車身裡的幫浦把油送到大臂下面的油壓缸；有時旁邊的泡泡裡，細活塞和粗活塞用油連在一起 A yellow excavator beside a dirt pile: a turntable on the tracks carries the cab, the boom, the arm and the bucket; a pump in the body sends oil to the cylinder under the boom; sometimes a bubble shows a thin piston and a fat piston joined by oil',
  },
  'dump-truck': {
    flat: DumpTruck,
    focus: ['box', 'lift', 'giant'],
    label: '砂石車：左邊是駕駛室，右邊是裝滿沙子的大車斗，車斗後面有轉軸，前面下方有會像望遠鏡一樣伸長的油壓缸，車斗翹起來，沙子從後面滑出來；還有一台很大的礦場卡車，前面遠遠站著一位工人和一台小汽車 A dump truck: the cab on the left and a big box of sand on the right, hinged at the back, with an oil cylinder under the front that slides out like a telescope; the box tips and the sand slides out behind; and a huge mining truck, with a worker and a small car standing well clear',
  },
  'concrete-mixer': {
    flat: ConcreteMixer,
    focus: ['drum', 'blade', 'chute'],
    label: '水泥攪拌車：左邊是駕駛室，後面是會轉的條紋攪拌筒，筒子後端有進料口和滑槽；筒子裡有螺旋葉片，把混凝土往裡推或往外送；混凝土順著滑槽倒進地上的木頭模板，旁邊的時鐘寫著90分鐘 A concrete mixer truck: the cab on the left and a turning striped drum on the back, with a hopper and a chute at the back end; a spiral blade inside pushes the concrete in or carries it out; concrete slides down the chute into a wooden form, and a clock says 90 minutes',
  },
  concrete: {
    flat: Concrete,
    focus: ['mix', 'harden', 'rebar'],
    label: '混凝土：水泥、水和小石頭倒進碗裡拌一拌，再倒進星星模子；放大圈裡，水泥像膠水一樣把石頭黏住，旁邊的日曆一年一年翻過去；兩根橫樑被往下壓，沒有鋼筋的裂開，有鋼筋的撐住 Concrete: cement, water and small stones are stirred in a bowl and poured into a star mould; a zoom circle shows cement gluing the stones together while a calendar turns year by year; two beams are pushed down: the plain one cracks and the one with steel bars holds',
  },
  'site-fence': {
    flat: SiteFence,
    focus: ['fence', 'gate', 'inside'],
    label: '工地圍籬：圍籬圍住整個工地，上面掛著黃色警告標示，裡面有坑洞、梯子、一堆管子、一台小挖土機和戴安全帽的工人；大門寫著無關人員禁止進入，交通引導員揮旗讓卡車開進去；傍晚工人蓋好坑洞、鎖好機器，一個小朋友牽著大人的手，在圍籬外面從透明窗往裡看 A site fence: a fence with yellow warning signs goes all round a building site with a hole, a ladder, a stack of pipes, a small digger and a worker in a hard hat; the gate says No entry, and a traffic guide waves a truck in; in the evening the hole is covered and the digger locked, while a child holds a grown-up\'s hand and looks in through a clear window from outside the fence',
  },
  bulldozer: {
    flat: Bulldozer,
    focus: ['blade', 'tracks', 'ripper'],
    label: '推土機：黃色推土機有長長的履帶，前面的大鏟刀把一堆土往前推，鏟刀底部有用螺栓鎖上的鋼刃；泡泡裡，窄窄的輪子陷得很深，長長的履帶陷得很淺；後面的鬆土器插進硬土，往前開時把地弄裂 A bulldozer: a yellow bulldozer on long tracks pushes a pile of dirt with its big blade, which has a steel cutting edge bolted on; a bubble shows a narrow wheel sinking deep and a long track sinking only a little; the ripper at the back digs into hard ground and cracks it as the bulldozer drives ahead',
  },
  'pile-driver': {
    flat: PileDriver,
    focus: ['hammer', 'pile', 'shake'],
    label: '打樁機：履帶上的打樁機旁邊立著高高的桅桿，重鎚被吊高再掉下來，「碰」一聲把樁打進地裡；地面切開，可以看到樁往下走，把土推開；右邊有木頭、混凝土和鋼做的三種樁；震動打樁機裡兩組重塊反著轉，把樁抖進地裡 A pile driver: a machine on tracks with a tall mast; a heavy hammer is lifted and dropped, bang, knocking a pile into the ground; the ground is cut away to show the pile pushing the soil aside; on the right, piles made of wood, concrete and steel; in a vibrating head, two weights spin opposite ways and shake the pile in',
  },
  'road-roller': {
    flat: RoadRoller,
    focus: ['drum', 'shake', 'air'],
    label: '壓路機：黃色的壓路機前後各有一個大鋼滾筒，司機戴著安全帽坐在頂棚下；前面是鬆鬆的碎石，後面是壓平的黑色柏油路；前滾筒裡有偏心重塊在轉，讓滾筒一直抖；放大圈裡，石子擠緊，柏油裡的空氣被壓出來 A road roller: a yellow roller with a big steel drum at the front and the back, and a driver in a hard hat under the canopy; loose stones lie ahead and smooth dark asphalt behind; an off-centre weight spins inside the front drum to shake it; zoom circles show the stones packing tight and air squeezing out of the asphalt',
  },
}
