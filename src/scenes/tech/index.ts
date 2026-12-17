import type { Scene } from '../types.ts'
import Elevator from './Elevator.tsx'

export const SCENES: Record<string, Scene> = {
  elevator: {
    flat: Elevator,
    focus: ['motor', 'counterweight', 'safety'],
    label: '大樓剖面：機房裡的馬達和輪子、電梯車廂、配重、軌道和安全煞車，旁邊是台北101和樓梯標誌 A building cut open: a motor and wheel in the machine room, the elevator car, the counterweight, rails and a safety brake, with Taipei 101 and a stairs sign beside it',
  },
}
