import type { Scene } from '../types.ts'
import Brain from './Brain.tsx'
import Heart from './Heart.tsx'
import Lungs from './Lungs.tsx'
import Skeleton from './Skeleton.tsx'
import Teeth from './Teeth.tsx'
import Sleep from './Sleep.tsx'
import Blinking from './Blinking.tsx'

export const SCENES: Record<string, Scene> = {
  heart: { flat: Heart, focus: ['beat', 'chambers', 'exercise'], label: '身體裡跳動的心臟 A heart beating inside the body' },
  skeleton: { flat: Skeleton, focus: ['count', 'protect', 'marrow'], label: '身體裡的骨頭 The bones inside a body' },
  teeth: { flat: Teeth, focus: ['baby-teeth', 'enamel', 'brushing'], label: '笑開的嘴巴和牙齒 A smiling mouth full of teeth' },
  brain: { flat: Brain, focus: ['messages', 'cerebellum', 'skull'], label: '頭裡的大腦 The brain inside the head' },
  lungs: { flat: Lungs, focus: ['oxygen', 'diaphragm', 'alveoli'], label: '胸口裡的兩個肺 Two lungs inside the chest' },
  sleep: { flat: Sleep, focus: ['hours', 'memory', 'grow'], label: '晚上在床上睡覺的小朋友 A child asleep in bed at night' },
  blinking: { flat: Blinking, focus: ['tears', 'count', 'auto'], label: '近看一張臉和會眨的眼睛 A close-up face with blinking eyes' },
}
