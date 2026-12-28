import type { CardPage } from './types.ts'

// Pages of picture cards (see CardPage in types.ts). Hank approved this text on 2026-12-28.
//
// 魚缸裡的朋友 Fish-tank friends: one card for each animal and plant a child can put in the fish tank
// of My Little Places (我的小天地). The card ids are that app's shop item ids, so its fact card can
// link straight to a card here: https://wonder-book-kids.pages.dev/#fish-tank-friends/<card id>.
// Keep these ids as they are; the other app's links depend on them.

const NG = 'https://www.nationalgeographic.com/animals/fish/facts/'

export const CARD_PAGES: CardPage[] = [
  {
    id: 'fish-tank-friends',
    category: 'animals',
    title: { zh: '魚缸裡的朋友', en: 'Fish-tank friends' },
    seeAlso: ['fish-tank', 'clownfish', 'seahorse', 'sea-turtle', 'coral-reef'],
    cards: [
      {
        id: 'goldfish',
        name: { zh: '金魚', en: 'Goldfish' },
        source: `${NG}goldfish`,
        text: {
          little: { zh: '金魚的祖先是灰綠色的魚。', en: 'Goldfish come from a grey-green wild fish.' },
          middle: { zh: '金魚的祖先是一種灰綠色的野生魚。橘色、紅色和黃色的金魚，是人慢慢養出來的。', en: 'Goldfish come from a dull grey-green wild fish. People slowly bred the orange, red and yellow ones.' },
          big: { zh: '金魚的祖先是一種灰綠色的鯽魚。一千多年前，中國人開始把牠養在池子和魚缸裡。橘色、紅色和黃色，是後來慢慢變出來，再由人一代一代挑選養大的。', en: 'Goldfish come from the Prussian carp, a dull grey-green fish. People in China began keeping them in ponds more than 1,000 years ago. The orange, red and yellow colours came later, through changes and careful breeding.' },
        },
      },
      {
        id: 'guppy',
        name: { zh: '孔雀魚', en: 'Guppy' },
        source: 'https://dlnr.hawaii.gov/ais/other-ais/guppies/',
        text: {
          little: { zh: '孔雀魚爸爸身上有很多顏色。', en: 'A guppy dad is very colourful.' },
          middle: { zh: '孔雀魚爸爸身上有很多種顏色和花紋。孔雀魚媽媽和寶寶，全身都是銀色的。', en: 'Guppy dads come in many colours and patterns. Mums and babies are all silver.' },
          big: { zh: '孔雀魚爸爸的顏色和花紋，每一條都不太一樣。媽媽和小魚卻全身銀色。所以魚缸裡最花俏的孔雀魚，通常是爸爸。', en: 'Male guppies have many different colours and patterns. Females and young guppies are plain silver. So the fanciest guppy in a tank is usually a dad.' },
        },
      },
      {
        id: 'angelfish',
        name: { zh: '神仙魚', en: 'Angelfish' },
        source: 'https://fishesoftexas.org/taxa/pterophyllum-scalare',
        text: {
          little: { zh: '神仙魚爸爸媽媽一起顧蛋。', en: 'Angelfish mums and dads guard their eggs together.' },
          middle: { zh: '神仙魚媽媽把蛋黏在水草上。爸爸和媽媽會一起守著這些蛋。', en: 'An angelfish mum sticks her eggs onto water plants. Mum and dad guard them together.' },
          big: { zh: '神仙魚住在亞馬遜河邊水草很多的沼澤裡。媽媽把蛋黏在水草上，爸爸媽媽一起守護。牠的身體扁扁圓圓的，像一個盤子。', en: 'Angelfish live in Amazon swamps that are thick with water plants. The mother sticks her eggs to the plants, and both parents guard them. Their body is flat and round, like a disc.' },
        },
      },
      {
        id: 'pufferfish',
        name: { zh: '河豚', en: 'Pufferfish' },
        source: `${NG}pufferfish`,
        text: {
          little: { zh: '河豚的牙齒長在一起，像鳥嘴。', en: 'A pufferfish’s teeth grow together, like a beak.' },
          middle: { zh: '河豚有四顆牙齒，連在一起像鳥的嘴。牠吃小動物，也吃藻類。', en: 'A pufferfish has four teeth joined together into a beak. It eats small animals and algae.' },
          // The last sentence is Hank's N3: one calm safety line, at 大 only.
          big: { zh: '河豚的四顆牙齒連在一起，像一張硬硬的鳥嘴。大一點的河豚，能用這張嘴咬開蛤蜊和貝類來吃。幾乎所有河豚身上都有毒，所以千萬不要自己抓來吃。', en: 'A pufferfish’s four teeth are joined into a hard beak. Large pufferfish can crack open clams and mussels with it. Almost all pufferfish carry a strong poison, so never catch one to eat.' },
        },
      },
      {
        id: 'betta',
        name: { zh: '鬥魚', en: 'Betta' },
        source: `${NG}betta-fish`,
        text: {
          little: { zh: '鬥魚爸爸會吹泡泡做窩。', en: 'A betta dad blows bubbles to make a nest.' },
          middle: { zh: '鬥魚爸爸在水面吹出很多泡泡，做成泡泡窩。牠把魚蛋放進窩裡，好好守著。', en: 'A betta dad blows bubbles at the water’s surface to make a nest. He puts the eggs in it and guards them.' },
          big: { zh: '鬥魚爸爸會花好幾個小時，在水面吹出黏黏的泡泡窩。牠把蛋吐進窩裡，一直守到小魚孵出來。', en: 'A male betta spends hours blowing sticky bubbles at the surface to build a nest. He spits the eggs into it and watches over them until they hatch.' },
        },
      },
      {
        id: 'shrimp',
        name: { zh: '小蝦', en: 'Shrimp' },
        source: 'https://ask.ifas.ufl.edu/publication/IN1301',
        text: {
          little: { zh: '小蝦長大時，會脫掉舊的殼。', en: 'A shrimp sheds its old shell to grow.' },
          middle: { zh: '小蝦要脫掉舊殼，才能長大。脫下來的舊殼，牠還會吃掉！', en: 'A shrimp must shed its old shell to grow. Then it eats the old shell!' },
          big: { zh: '小蝦靠脫殼長大，還會吃掉舊殼，把裡面的養分吃回來。魚缸裡常見的小紅蝦，老家就在臺灣的溪流裡。', en: 'A shrimp grows by shedding its shell, then eats the old one to get its nutrients back. The little red shrimp in many tanks first came from streams in Taiwan.' },
        },
      },
      {
        id: 'water-snail',
        name: { zh: '螺', en: 'Water snail' },
        source: 'https://nhm.org/stories/microscopic-look-snail-jaws',
        text: {
          little: { zh: '螺的舌頭上有好幾千顆小牙齒。', en: 'A snail’s tongue has thousands of tiny teeth.' },
          middle: { zh: '螺的嘴裡有一條像帶子的舌頭。上面有好幾千顆很小的牙齒，可以把食物刮下來。', en: 'A snail has a tongue like a ribbon. It has thousands of tiny teeth that scrape up food.' },
          big: { zh: '螺的嘴裡有一條軟軟的帶子，叫做「齒舌」。上面排著好幾千顆牙齒，小到要用顯微鏡才看得到。螺用它把食物刮下來吃。', en: 'A snail has a bendy ribbon in its mouth called a radula. It holds thousands of teeth, too small to see without a microscope. The snail uses it to scrape up its food.' },
        },
      },
      {
        id: 'crab',
        name: { zh: '小螃蟹', en: 'Little crab' },
        source: 'https://nhm.org/stories/ancient-odyssey-crabs',
        text: {
          little: { zh: '有的螃蟹有鰓，也有肺！', en: 'Some crabs have gills and lungs!' },
          middle: { zh: '螃蟹住在海裡，也住在淡水和陸地上。有些螃蟹有鰓也有肺，適合在陸地上生活。', en: 'Crabs live in the sea, in fresh water and on land. Some crabs have both gills and lungs for life on land.' },
          big: { zh: '螃蟹的祖先住在海裡。科學家發現，螃蟹離開大海、搬到淡水或陸地上，可能多達 17 次。像招潮蟹，就同時有鰓和肺。', en: 'Crabs first lived in the sea. Scientists found that crabs moved out of the sea into fresh water or onto land as many as 17 times. Fiddler crabs even have both gills and lungs.' },
        },
      },
      {
        id: 'water-plant',
        name: { zh: '水草', en: 'Water plant' },
        source: 'https://soils.ifas.ufl.edu/florida-wetlands-extension-program/about-wetlands/wetland-vegetation/',
        text: {
          little: { zh: '水草的身體裡藏著空氣！', en: 'Water plants have air hidden inside them!' },
          middle: { zh: '水草的莖和葉子裡，有像海綿一樣的小空間。裡面裝著空氣，讓水草浮起來。', en: 'Water plants have spongy spaces in their stems and leaves. The air inside helps them float.' },
          big: { zh: '很多水草的根、莖和葉子裡，都有像海綿一樣的組織。裡面的空氣讓水草浮起來，也幫它存一些氧氣。', en: 'The roots, stems and leaves of many water plants have spongy tissue full of air. This air helps the plant float and stores oxygen for it.' },
        },
      },
    ],
  },
]

/** The card pages on a shelf, after its topics. */
export const cardPagesIn = (category: string) => CARD_PAGES.filter((p) => p.category === category)
export const findCardPage = (id: string) => CARD_PAGES.find((p) => p.id === id)

/**
 * Reads a route: `fish-tank-friends/goldfish` is that page, opened at the goldfish card. A topic id
 * never has a `/`, so this never takes a topic's route. An unknown card id still opens the page.
 */
export function cardRoute(hash: string): { page: CardPage; card?: string } | undefined {
  const [id, card] = hash.split('/')
  const page = findCardPage(id)
  if (!page) return undefined
  return { page, card: page.cards.some((c) => c.id === card) ? card : undefined }
}
