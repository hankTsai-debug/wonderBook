// 植物's scenes, one per topic (see ../registry.ts).
import type { Scene } from '../types.ts'
import SeedSprout from './SeedSprout.tsx'
import Photosynthesis from './Photosynthesis.tsx'
import RootsWater from './RootsWater.tsx'
import FlowersBees from './FlowersBees.tsx'
import LeafColor from './LeafColor.tsx'
import SeedsTravel from './SeedsTravel.tsx'
import TouchMeNot from './TouchMeNot.tsx'
import TreeRings from './TreeRings.tsx'

export const SCENES: Record<string, Scene> = {
  'seed-sprout': {
    flat: SeedSprout,
    focus: ['water', 'root', 'shoot'],
    label: '透明杯子裡，一顆豆子靠著濕紙巾，吸水變大、種皮裂開，根往下長，芽往上長，打開兩片子葉，右上角有太陽 A bean in a clear cup against a wet paper towel: it soaks up water and its coat cracks, the root grows down, the shoot grows up and opens two seed leaves, with the sun at the top right',
  },
  photosynthesis: {
    flat: Photosynthesis,
    focus: ['sun', 'air', 'sugar'],
    label: '太陽照著一株小植物的大葉子，二氧化碳飄進葉子、氧氣飄出來，水從根沿著莖往上，糖從葉子送到根和紅色的果實，旁邊有放大的葉綠體和氣孔 The sun shines on a young plant\'s big leaf: carbon dioxide drifts in and oxygen drifts out, water rises from the roots, and sugar goes from the leaf to the roots and a red fruit, with close-ups of chloroplasts and a stoma',
  },
  'roots-water': {
    flat: RootsWater,
    focus: ['roots', 'tubes', 'leaves'],
    label: '一株植物剖開：土裡的根吸水，莖裡的細管子把水往上送，葉子的氣孔冒出水蒸氣，右邊有一杯色水裡的芹菜、放大的根和氣孔 A plant cut open: roots drink from the soil, tiny tubes in the stem carry water up and water vapour leaves through the stomata, with celery in a glass of coloured water and close-ups of a root and a stoma',
  },
  'flowers-bees': {
    flat: FlowersBees,
    focus: ['petals', 'pollen', 'seeds'],
    label: '草地上有一朵藍色的花和一朵黃色的花，一隻毛茸茸的熊蜂從藍花飛到黃花，身上沾著花粉，旁邊有花在紫外線下的樣子、一朵灰灰的紅花和花裡長出來的種子 A blue flower and a yellow flower on a meadow, and a fuzzy bumblebee flying from one to the other with pollen on it, with a flower seen in ultraviolet, a greyed red flower and seeds growing in a flower',
  },
  'seeds-travel': {
    flat: SeedsTravel,
    focus: ['wind', 'water', 'animals'],
    label: '草地分成三塊：左邊是風，有楓樹和蒲公英；中間是水，有椰子樹和小溪；右邊是動物，有身上黏著種子的兔子、果子樹叢和小鳥 A meadow in three parts: wind on the left with a maple tree and a dandelion, water in the middle with a coconut palm and a stream, and animals on the right with a rabbit carrying burrs, a berry bush and a bird',
  },
  'touch-me-not': {
    flat: TouchMeNot,
    focus: ['touch', 'water', 'reopen'],
    label: '一盆含羞草，頂上有粉紅色的毛球花，一片大葉子分成兩邊，上面有一對一對的小葉子，旁邊有手指、細胞的放大圖和時鐘 A sensitive plant in a pot with a pink puff-ball flower, one big leaf in two feather-like parts covered in pairs of small leaflets, with a fingertip, a close-up of its cells and a clock',
  },
  'leaf-color': {
    flat: LeafColor,
    focus: ['green', 'fade', 'red'],
    label: '一片大葉子掛在樹枝上，旁邊有太陽、白天長短的長條、溫度計和一棵會變色的樹 One big leaf hanging from a twig, with a sun, a bar for the length of the day, a thermometer and a tree whose leaves change colour',
  },
  'tree-rings': {
    flat: TreeRings,
    focus: ['ring', 'lightdark', 'width'],
    label: '草地上一個很久以前留下的樹樁，旁邊是樹樁頂面的放大圖：八圈年輪，每圈有寬寬的淺色木頭和窄窄的深色木頭，外面是樹皮 A tree stump left in the grass long ago, beside a close-up of its top: eight rings, each with wide light wood and thin dark wood, inside the bark',
  },
}
