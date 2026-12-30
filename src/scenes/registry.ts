// Every scene, by key. Each category keeps its scenes in its own folder.
import { SCENES as animals } from './animals/index.ts'
import { SCENES as body } from './body/index.ts'
import { SCENES as construction } from './construction/index.ts'
import { SCENES as dinosaurs } from './dinosaurs/index.ts'
import { SCENES as earth } from './earth/index.ts'
import { SCENES as ocean } from './ocean/index.ts'
import { SCENES as kitchen } from './kitchen/index.ts'
import { SCENES as plants } from './plants/index.ts'
import { SCENES as physics } from './physics/index.ts'
import { SCENES as space } from './space/index.ts'
import { SCENES as tech } from './tech/index.ts'
import type { Scene } from './types.ts'
import { SCENES as weather } from './weather/index.ts'

export const SCENES: Record<string, Scene> = { ...space, ...ocean, ...animals, ...weather, ...dinosaurs, ...body, ...physics, ...earth, ...tech, ...kitchen, ...construction, ...plants }
