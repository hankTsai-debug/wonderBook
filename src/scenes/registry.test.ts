import { describe, expect, it } from 'vitest'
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
import { SCENES as weather } from './weather/index.ts'

describe('scene registry', () => {
  it('has no scene key in two categories, so none silently replaces another', () => {
    const keys = [space, ocean, animals, weather, dinosaurs, body, physics, earth, tech, kitchen, construction, plants].flatMap((s) => Object.keys(s))
    expect(keys.length).toBe(new Set(keys).size)
  })
})
