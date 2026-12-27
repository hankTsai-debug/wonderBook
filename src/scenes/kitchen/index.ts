// 廚房's scenes, one per topic (see ../registry.ts).
import type { Scene } from '../types.ts'
import Fridge from './Fridge.tsx'
import Microwave from './Microwave.tsx'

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
}
