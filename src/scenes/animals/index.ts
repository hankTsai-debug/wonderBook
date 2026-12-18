import type { Scene } from '../types.ts'
import Butterfly from './Butterfly.tsx'
import Elephant from './Elephant.tsx'
import FlyEyes from './FlyEyes.tsx'
import Frog from './Frog.tsx'
import Honeybee from './Honeybee.tsx'
import Penguin from './Penguin.tsx'

export const SCENES: Record<string, Scene> = {
  butterfly: { flat: Butterfly, focus: ['egg', 'caterpillar', 'chrysalis'], label: '帝王斑蝶的一生 The life cycle of a monarch butterfly' },
  honeybee: { flat: Honeybee, focus: ['queen', 'workers', 'flowers'], label: '蜂窩裡和花朵上的蜜蜂 Honeybees in the hive and on flowers' },
  elephant: { flat: Elephant, focus: ['trunk', 'ears', 'food'], label: '一隻亞洲象 An Asian elephant' },
  penguin: { flat: Penguin, focus: ['home', 'egg', 'chicks'], label: '南極冰上的皇帝企鵝 An emperor penguin on the Antarctic ice' },
  frog: { flat: Frog, focus: ['eggs', 'tadpole', 'frog'], label: '青蛙的一生 The life cycle of a frog' },
  'fly-eyes': { flat: FlyEyes, focus: ['many', 'around', 'fast'], label: '蒼蠅的臉和從上面看的蒼蠅 A fly’s face up close, and a fly seen from above' },
}
