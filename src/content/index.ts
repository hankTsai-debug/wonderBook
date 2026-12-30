// All topics, one file per category. Each fact is written by us from the page in its `source`.
import { TOPICS as animals } from './animals.ts'
import { TOPICS as body } from './body.ts'
import { TOPICS as construction } from './construction.ts'
import { TOPICS as dinosaurs } from './dinosaurs.ts'
import { TOPICS as earth } from './earth.ts'
import { TOPICS as kitchen } from './kitchen.ts'
import { TOPICS as ocean } from './ocean.ts'
import { TOPICS as plants } from './plants.ts'
import { TOPICS as physics } from './physics.ts'
import { TOPICS as space } from './space.ts'
import { TOPICS as tech } from './tech.ts'
import type { CategoryId } from './types.ts'
import { TOPICS as weather } from './weather.ts'

export * from './types.ts'
export { CARD_PAGES, cardPagesIn, cardRoute, findCardPage } from './cards.ts'

export const TOPICS = [...space, ...ocean, ...animals, ...plants, ...weather, ...dinosaurs, ...body, ...physics, ...earth, ...tech, ...kitchen, ...construction]

/** The topics on a shelf, and in its 3D world: not the ones inside another topic. */
export const topicsIn = (category: CategoryId) => TOPICS.filter((t) => t.category === category && !t.inside)
/** The topics inside a topic, shown as tiles on its page (太空站's sleeping, toilet, ...). */
export const topicsInside = (parentId: string) => TOPICS.filter((t) => t.inside === parentId)
export const findTopic = (id: string) => TOPICS.find((t) => t.id === id)
