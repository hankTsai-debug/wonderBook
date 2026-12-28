import type { Scene } from '../types.ts'
import Anglerfish from './Anglerfish.tsx'
import BlueWhale from './BlueWhale.tsx'
import Clownfish from './Clownfish.tsx'
import CoralReef from './CoralReef.tsx'
import Dolphin from './Dolphin.tsx'
import Jellyfish from './Jellyfish.tsx'
import Octopus from './Octopus.tsx'
import Seahorse from './Seahorse.tsx'
import SeaTurtle from './SeaTurtle.tsx'
import Shark from './Shark.tsx'
import Waves from './Waves.tsx'

export const SCENES: Record<string, Scene> = {
  'blue-whale': { flat: BlueWhale, focus: ['size', 'mammal', 'food'], label: '藍鯨在海裡游 A blue whale swimming' },
  octopus: { flat: Octopus, focus: ['arms', 'hearts', 'color'], label: '章魚在海底 An octopus on the sea floor' },
  'coral-reef': { flat: CoralReef, focus: ['polyps', 'algae', 'reef'], label: '珊瑚礁和魚 A coral reef with fish' },
  'sea-turtle': { flat: SeaTurtle, focus: ['breath', 'food', 'nest'], label: '綠蠵龜在海裡游 A green sea turtle swimming' },
  shark: { flat: Shark, focus: ['belly', 'size', 'teeth'], label: '大白鯊在海裡游 A white shark swimming' },
  jellyfish: { flat: Jellyfish, focus: ['water', 'brain', 'tentacles'], label: '水母在海裡漂 A jellyfish drifting in the sea' },
  clownfish: { flat: Clownfish, focus: ['mucus', 'partners', 'stripes'], label: '小丑魚住在海葵裡 A clownfish in its sea anemone' },
  dolphin: { flat: Dolphin, focus: ['blowhole', 'sound', 'pod'], label: '海豚在海面游 Dolphins swimming at the surface' },
  seahorse: { flat: Seahorse, focus: ['pouch', 'tail', 'fin'], label: '海馬用尾巴抓著海草 A seahorse holding seaweed with its tail' },
  waves: { flat: Waves, focus: ['wind', 'energy', 'break'], label: '海上的風、海浪、漂浮的球和沙灘 Wind, waves, a floating ball and a beach' },
  anglerfish: { flat: Anglerfish, focus: ['lure', 'dark', 'mouth'], label: '鮟鱇魚在黑暗的深海 An anglerfish in the dark deep sea' },
}
