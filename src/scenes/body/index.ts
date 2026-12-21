import type { Scene } from '../types.ts'
import Brain from './Brain.tsx'
import Heart from './Heart.tsx'
import Lungs from './Lungs.tsx'
import Skeleton from './Skeleton.tsx'
import Teeth from './Teeth.tsx'
import Sleep from './Sleep.tsx'
import Blinking from './Blinking.tsx'
import Stomach from './Stomach.tsx'
import Muscles from './Muscles.tsx'
import Ears from './Ears.tsx'
import Blood from './Blood.tsx'
import Skin from './Skin.tsx'
import Hair from './Hair.tsx'
import SkinColor from './SkinColor.tsx'
import Stronger from './Stronger.tsx'
import Nails from './Nails.tsx'

export const SCENES: Record<string, Scene> = {
  heart: { flat: Heart, focus: ['beat', 'chambers', 'exercise'], label: '身體裡跳動的心臟 A heart beating inside the body' },
  skeleton: { flat: Skeleton, focus: ['count', 'protect', 'marrow'], label: '身體裡的骨頭 The bones inside a body' },
  teeth: { flat: Teeth, focus: ['baby-teeth', 'enamel', 'brushing'], label: '笑開的嘴巴和牙齒 A smiling mouth full of teeth' },
  brain: { flat: Brain, focus: ['messages', 'cerebellum', 'skull'], label: '頭裡的大腦 The brain inside the head' },
  lungs: { flat: Lungs, focus: ['oxygen', 'diaphragm', 'alveoli'], label: '胸口裡的兩個肺 Two lungs inside the chest' },
  sleep: { flat: Sleep, focus: ['hours', 'memory', 'grow'], label: '晚上在床上睡覺的小朋友 A child asleep in bed at night' },
  blinking: { flat: Blinking, focus: ['tears', 'count', 'auto'], label: '近看一張臉和會眨的眼睛 A close-up face with blinking eyes' },
  stomach: { flat: Stomach, focus: ['chew', 'churn', 'gut'], label: '身體裡的胃和腸子 The stomach and gut inside the body' },
  muscles: { flat: Muscles, focus: ['pull', 'tendon', 'kinds'], label: '一隻手臂舉起一顆球 An arm lifting a ball' },
  ears: { flat: Ears, focus: ['drum', 'bones', 'cochlea'], label: '切開的耳朵，聲音傳到大腦 A cut-open ear sending sound to the brain' },
  blood: { flat: Blood, focus: ['red', 'white', 'platelets'], label: '血管裡的血球 Blood cells inside a blood vessel' },
  skin: { flat: Skin, focus: ['shield', 'layers', 'sweat'], label: '切開的皮膚，看得到三層 A block of skin cut open to show three layers' },
  hair: { flat: Hair, focus: ['root', 'cut', 'guard'], label: '毛囊裡的頭髮，和有睫毛的眼睛 A hair in its follicle, and an eye with lashes' },
  nails: { flat: Nails, focus: ['plate', 'grow', 'care'], label: '切開的手指尖和指甲 A fingertip cut open to show the nail' },
  'skin-color': { flat: SkinColor, focus: ['melanin', 'same', 'sun'], label: '五個膚色不同的好朋友 Five friends with different skin colours' },
  stronger: { flat: Stronger, focus: ['play', 'food', 'rest'], label: '玩耍、吃東西和睡覺 Playing, eating and sleeping' },
}
