// 蓋房子's scenes, one per topic (see ../registry.ts).
import type { Scene } from '../types.ts'
import Crane from './Crane.tsx'

export const SCENES: Record<string, Scene> = {
  crane: {
    flat: Crane,
    focus: ['balance', 'hook', 'cab'],
    label: '正在蓋的大樓旁邊的塔式起重機：塔身站在水泥底座上，右邊長手臂有小車子和吊鉤，吊著一捆鋼樑，左邊短手臂掛著水泥配重，中間是駕駛室，司機從塔身裡的梯子爬上去；左下的泡泡裡有一個蹺蹺板 A tower crane beside a building going up: the mast stands on a concrete base, the long jib on the right has a trolley and a hook carrying a bundle of steel beams, the short counter-jib on the left holds concrete counterweights, and the operator climbs a ladder inside the mast to the cab; a bubble at the bottom left shows a seesaw',
  },
}
