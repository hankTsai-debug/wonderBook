import type { Scene } from '../types.ts'
import BlueWhale from './BlueWhale.tsx'
import CoralReef from './CoralReef.tsx'
import Octopus from './Octopus.tsx'
import SeaTurtle from './SeaTurtle.tsx'
import Shark from './Shark.tsx'

export const SCENES: Record<string, Scene> = {
  'blue-whale': { flat: BlueWhale, focus: ['size', 'mammal', 'food'], label: '藍鯨在海裡游 A blue whale swimming' },
  octopus: { flat: Octopus, focus: ['arms', 'hearts', 'color'], label: '章魚在海底 An octopus on the sea floor' },
  'coral-reef': { flat: CoralReef, focus: ['polyps', 'algae', 'reef'], label: '珊瑚礁和魚 A coral reef with fish' },
  'sea-turtle': { flat: SeaTurtle, focus: ['breath', 'food', 'nest'], label: '綠蠵龜在海裡游 A green sea turtle swimming' },
  shark: { flat: Shark, focus: ['belly', 'size', 'teeth'], label: '大白鯊在海裡游 A white shark swimming' },
}
