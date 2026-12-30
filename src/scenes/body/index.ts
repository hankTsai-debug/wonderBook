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
import Eyes from './Eyes.tsx'
import Nose from './Nose.tsx'
import Tongue from './Tongue.tsx'
import Voice from './Voice.tsx'
import Yawn from './Yawn.tsx'
import Germs from './Germs.tsx'
import Immune from './Immune.tsx'
import Scab from './Scab.tsx'
import Sneeze from './Sneeze.tsx'
import Fart from './Fart.tsx'
import WaterBody from './WaterBody.tsx'
import Sweat from './Sweat.tsx'
import Goosebumps from './Goosebumps.tsx'
import Hiccups from './Hiccups.tsx'
import Kidneys from './Kidneys.tsx'
import Nerves from './Nerves.tsx'
import Joints from './Joints.tsx'
import Growing from './Growing.tsx'
import Fingerprints from './Fingerprints.tsx'
import BellyButton from './BellyButton.tsx'
import Numb from './Numb.tsx'
import FruitVeg from './FruitVeg.tsx'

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
  eyes: { flat: Eyes, focus: ['light', 'two', 'protect'], label: '一張臉和切開的眼睛 A face, and an eye cut open to show how we see' },
  nose: { flat: Nose, focus: ['air', 'brain', 'taste'], label: '切開的頭，看得到鼻子裡面 A head cut open to show the inside of the nose' },
  tongue: { flat: Tongue, focus: ['buds', 'five', 'muscle'], label: '張大的嘴巴和舌頭 A wide-open mouth with a big tongue' },
  voice: { flat: Voice, focus: ['folds', 'buzz', 'shape'], label: '切開的身體，看得到肺、聲帶和嘴巴 A body cut open to show the lungs, vocal folds and mouth' },
  yawn: { flat: Yawn, focus: ['stretch', 'catch', 'why'], label: '一個想睡的小朋友和朋友在打哈欠 A sleepy child and a friend yawning' },
  germs: { flat: Germs, focus: ['tiny', 'spread', 'wash'], label: '一雙沾了病菌的手和洗手台 A pair of hands with germs, and a sink' },
  immune: { flat: Immune, focus: ['white-cells', 'fever', 'vaccine'], label: '白血球保衛隊和病菌 White blood cell fighters and germs' },
  scab: { flat: Scab, focus: ['clot', 'heal', 'care'], label: '膝蓋上的小傷口和痂 A small cut and a scab on a knee' },
  sneeze: { flat: Sneeze, focus: ['mucus', 'sneeze', 'elbow'], label: '打噴嚏的小朋友和鼻子裡面 A child sneezing, and the inside of a nose' },
  fart: { flat: Fart, focus: ['air', 'bacteria', 'normal'], label: '肚子裡的腸子和氣泡 The gut inside a tummy, with gas bubbles' },
  'water-body': { flat: WaterBody, focus: ['body', 'lose', 'drink'], label: '身體裡的水 A body filled with water' },
  sweat: { flat: Sweat, focus: ['glands', 'cool', 'drink'], label: '流汗的小朋友和皮膚裡的汗腺 A sweaty child and the sweat glands in skin' },
  goosebumps: { flat: Goosebumps, focus: ['muscle', 'cold', 'fur'], label: '起雞皮疙瘩的皮膚和一隻蓬蓬的小鳥 Skin with goosebumps and a fluffy bird' },
  hiccups: { flat: Hiccups, focus: ['diaphragm', 'hic', 'fast'], label: '打嗝的小朋友，胸口裡的橫膈膜 A child with hiccups and the diaphragm in the chest' },
  kidneys: { flat: Kidneys, focus: ['filter', 'bladder', 'water'], label: '身體裡的腎臟和膀胱 The kidneys and bladder inside the body' },
  nerves: { flat: Nerves, focus: ['messages', 'reflex', 'knee'], label: '全身的神經和脊髓 Nerves and the spinal cord all through the body' },
  joints: { flat: Joints, focus: ['meet', 'kinds', 'cushion'], label: '一條腿和一隻手臂的關節 The joints of a leg and an arm' },
  growing: { flat: Growing, focus: ['plates', 'hormone', 'pace'], label: '量身高的小朋友和腿骨裡的生長板 A child measuring height, and the growth plates in a leg bone' },
  fingerprints: { flat: Fingerprints, focus: ['ridges', 'unique', 'before'], label: '放大鏡下的指紋 Fingerprints under a magnifying glass' },
  'belly-button': { flat: BellyButton, focus: ['cord', 'cut', 'shape'], label: '肚子上的肚臍 A tummy with its belly button' },
  numb: { flat: Numb, focus: ['squeeze', 'tingle', 'move'], label: '坐在腳上的小朋友和腳裡的神經 A child sitting on one foot, with the nerve in the leg' },
  'fruit-veg': { flat: FruitVeg, focus: ['colours', 'gut', 'plate'], label: '分成四格的「我的餐盤」、五種顏色的蔬果，和肚子裡的纖維 A plate in four parts like My Plate, fruit and vegetables of five colours, and fibre inside a tummy' },
}
