import type { Scene } from '../types.ts'
import BirdsAreDinosaurs from './BirdsAreDinosaurs.tsx'
import DinosaurExtinction from './DinosaurExtinction.tsx'
import Fossils from './Fossils.tsx'
import Pterosaurs from './Pterosaurs.tsx'
import Triceratops from './Triceratops.tsx'
import TRex from './TRex.tsx'

export const SCENES: Record<string, Scene> = {
  't-rex': { flat: TRex, focus: ['size', 'teeth', 'arms'], label: '一隻暴龍站在草原上 A Tyrannosaurus standing on a plain' },
  triceratops: { flat: Triceratops, focus: ['horns', 'frill', 'beak'], label: '一隻三角龍站在原野上 A Triceratops standing in a field' },
  fossils: { flat: Fossils, focus: ['bones', 'layers', 'footprints'], label: '地底的岩層裡有恐龍化石 Dinosaur fossils in layers of rock underground' },
  'birds-are-dinosaurs': {
    flat: BirdsAreDinosaurs,
    focus: ['family', 'feathers', 'smaller'],
    label: '大恐龍、有羽毛的小恐龍和鴿子 A big dinosaur, a small feathered dinosaur and a pigeon',
  },
  'dinosaur-extinction': {
    flat: DinosaurExtinction,
    focus: ['asteroid', 'sky', 'survivors'],
    label: '很久以前的山谷和天空 A valley and sky long ago',
  },
  pterosaurs: {
    flat: Pterosaurs,
    focus: ['not-dino', 'big', 'first'],
    label: '一隻翼龍飛過吃植物的恐龍上空 A pterosaur flying over a plant-eating dinosaur',
  },
}
