// 廚房's scenes, one per topic (see ../registry.ts).
import type { Scene } from '../types.ts'
import Fridge from './Fridge.tsx'
import Microwave from './Microwave.tsx'
import AirFryer from './AirFryer.tsx'
import InductionStove from './InductionStove.tsx'
import KitchenKnife from './KitchenKnife.tsx'
import PressureCooker from './PressureCooker.tsx'
import RiceCooker from './RiceCooker.tsx'
import Thermos from './Thermos.tsx'
import Dissolving from './Dissolving.tsx'

export const SCENES: Record<string, Scene> = {
  fridge: {
    flat: Fridge,
    focus: ['refrigerant', 'outside', 'food'],
    label: '冰箱剖面：架子上的牛奶和水果、裡面的藍色冷媒管、底下的壓縮機和背後的散熱管，旁邊有溫度計和細菌 A fridge cut open: milk and fruit on the shelves, a blue refrigerant pipe inside, the compressor at the bottom and the coils at the back, with a thermometer and sleepy germs beside it',
  },
  microwave: {
    flat: Microwave,
    focus: ['waves', 'water', 'safe'],
    label: '微波爐剖面：旁邊的磁控管、金屬箱子裡的一碗飯和盤子、控制面板，旁邊有放大的水分子、開門就停的小微波爐和不放金屬湯匙的標誌 A microwave oven cut open: the magnetron at the side, a bowl of rice on a plate in the metal box and the control panel, with water molecules up close, a small oven that stops when its door opens and a no-metal-spoon sign',
  },
  'rice-cooker': {
    flat: RiceCooker,
    focus: ['steam', 'water', 'switch'],
    label: '電鍋剖面：外鍋底的水、架子上的一鍋飯、蓋子上的出氣孔、鍋底的加熱器和開關，旁邊有溫度計和放大的感溫開關 A rice cooker cut open: water in the outer pot, a pot of rice on a rack, a steam hole in the lid, the heater and the switch under the pot, with a thermometer and a close-up of the heat switch',
  },
  'induction-stove': {
    flat: InductionStove,
    focus: ['coil', 'pot', 'magnet'],
    label: '電磁爐剖面：黑色玻璃面板上放著一個裝水的鐵鍋，面板下面有銅線圈，旁邊有磁場、渦電流的放大圖，還有一個鐵鍋和一個鋁鍋 An induction stove cut open: an iron pot of water on the black glass top, a copper coil under the glass, with the magnetic field, a close-up of eddy currents, and an iron pot beside an aluminium pot',
  },
  thermos: {
    flat: Thermos,
    focus: ['vacuum', 'walls', 'shiny'],
    label: '保溫瓶剖面：裡面有熱飲，內牆和外牆中間是真空，兩層牆只在瓶口相連，旁邊有放大圖和反射回去的紅外線 A thermos cut open: a hot drink inside, a vacuum between the inner and outer walls, the walls joined only at the neck, with a close-up and infrared rays bouncing back in',
  },
  'pressure-cooker': {
    flat: PressureCooker,
    focus: ['lid', 'boil', 'valve'],
    label: '壓力鍋剖面：電熱爐上的鍋子，裡面有水和紅蘿蔔，鍋蓋上有夾子、洩氣閥和壓力指示器，旁邊有壓力錶、兩支溫度計和時鐘 A pressure cooker cut open: a pot on an electric hot plate with water and a carrot inside, clips, a valve and a pressure pin on the lid, with a pressure gauge, two thermometers and clocks',
  },
  'air-fryer': {
    flat: AirFryer,
    focus: ['fan', 'water', 'oil'],
    label: '氣炸鍋剖面：上面有風扇和加熱器，下面的籃子裡有薯條，旁邊有放大的薯條、一鍋熱油和比較熱量的長條圖 An air fryer cut open: a fan and a heater at the top and a basket of fries below, with a fry up close, a pot of hot oil and a bar chart comparing the heat',
  },
  'kitchen-knife': {
    flat: KitchenKnife,
    focus: ['wedge', 'edge', 'tomato'],
    label: '一把大人用的菜刀放在木頭砧板上，旁邊有切開的番茄，還有刀刃的剖面、壓奶油的手和放大的番茄細胞 A grown-up\'s kitchen knife lying on a wooden board beside a cut tomato, with the blade\'s cross-section, hands pressing butter and tomato cells up close',
  },
  dissolving: {
    flat: Dissolving,
    focus: ['pieces', 'sweet', 'warm'],
    label: '一杯透明的水和一匙糖，糖散成很小的碎片，旁邊有放大圖；還有冷水和溫水兩杯比賽 A clear cup of water and a spoon of sugar breaking into tiny pieces, with a close-up, and a cold cup racing a warm cup',
  },
}
