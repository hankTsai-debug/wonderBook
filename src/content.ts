// Everything the app teaches. Each fact names the part of the scene it is about (`focus`), so the
// scene can move that part while the fact is shown, and a source a grown-up can check.

export type Text = { zh: string; en: string }

/** Reading levels: 小小 4–6, 中 7–9, 大 10–12. */
export const LEVELS = ['little', 'middle', 'big'] as const
export type Level = (typeof LEVELS)[number]
export const LEVEL_NAMES: Record<Level, Text & { ages: string }> = {
  little: { zh: '小小', en: 'Little', ages: '4–6' },
  middle: { zh: '中', en: 'Middle', ages: '7–9' },
  big: { zh: '大', en: 'Big', ages: '10–12' },
}

export type Fact = {
  /** The part of the scene this fact is about. The scene highlights it. */
  focus: string
  /** A page that supports every level of the fact. */
  source: string
  /** The same fact, written for each reading level. */
  text: Record<Level, Text>
}

export type SceneId = 'solar-system' | 'blue-whale'

export type Topic = {
  id: string
  category: CategoryId
  title: Text
  scene: SceneId
  /** The topic also has a 3D scene. */
  has3D: boolean
  facts: Fact[]
  quiz: { question: Text; answers: Text[]; correct: number }
}

export type CategoryId = 'space' | 'ocean' | 'animals' | 'weather' | 'dinosaurs' | 'body'

export type Category = { id: CategoryId; name: Text; color: string; tint: string }

export const CATEGORIES: Category[] = [
  { id: 'space', name: { zh: '宇宙', en: 'Space' }, color: '#2457C5', tint: '#DCE6FB' },
  { id: 'ocean', name: { zh: '海洋', en: 'Ocean' }, color: '#0F6E7C', tint: '#D5F0F2' },
  { id: 'animals', name: { zh: '動物', en: 'Animals' }, color: '#B33F00', tint: '#FDE3D2' },
  { id: 'weather', name: { zh: '天氣', en: 'Weather' }, color: '#5B4BB0', tint: '#E6E1FA' },
  { id: 'dinosaurs', name: { zh: '恐龍', en: 'Dinosaurs' }, color: '#3D7A2E', tint: '#E1F1D8' },
  { id: 'body', name: { zh: '人體', en: 'Body' }, color: '#A3324F', tint: '#FBE0E7' },
]

export const TOPICS: Topic[] = [
  {
    id: 'solar-system',
    category: 'space',
    title: { zh: '太陽和行星', en: 'The Sun and the planets' },
    scene: 'solar-system',
    has3D: true,
    facts: [
      {
        focus: 'sun',
        source: 'https://science.nasa.gov/sun/facts/',
        text: {
          little: { zh: '太陽比地球大很多很多。', en: 'The Sun is much, much bigger than Earth.' },
          middle: { zh: '太陽好大！裡面可以放進大約 130 萬個地球。', en: 'The Sun is huge. About 1.3 million Earths could fit inside it.' },
          big: {
            zh: '太陽裡面可以放進大約 130 萬個地球。要超過 33 萬個地球，才會和太陽一樣重。',
            en: 'About 1.3 million Earths could fit inside the Sun. It would take more than 330,000 Earths to weigh as much as the Sun.',
          },
        },
      },
      {
        focus: 'earth',
        source: 'https://science.nasa.gov/earth/facts/',
        text: {
          little: { zh: '地球一直繞著太陽轉圈圈。', en: 'Earth keeps going around the Sun.' },
          middle: { zh: '地球繞太陽一圈，大約要 365 天，也就是一年。', en: 'Earth takes about 365 days, one year, to go around the Sun.' },
          big: {
            zh: '地球繞太陽一圈，其實要 365 天又四分之一天。月曆一年只算 365 天，所以會在閏年多加一天。',
            en: 'Earth really takes 365 and a quarter days to go around the Sun. Our calendar counts 365 days, so a leap year adds an extra day.',
          },
        },
      },
      {
        focus: 'mercury',
        source: 'https://science.nasa.gov/mercury/facts/',
        text: {
          little: { zh: '水星離太陽最近。', en: 'Mercury is the closest planet to the Sun.' },
          middle: { zh: '水星是離太陽最近的行星，也是最小的行星。', en: 'Mercury is the planet closest to the Sun. It is also the smallest planet.' },
          big: {
            zh: '水星是最小、也離太陽最近的行星。它跑得最快，繞太陽一圈只要 88 天。',
            en: 'Mercury is the smallest planet and the closest to the Sun. It is the fastest planet, going around the Sun every 88 days.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '地球繞太陽一圈要多久？', en: 'How long does Earth take to go around the Sun?' },
      answers: [
        { zh: '一天', en: 'One day' },
        { zh: '一年', en: 'One year' },
      ],
      correct: 1,
    },
  },
  {
    id: 'blue-whale',
    category: 'ocean',
    title: { zh: '藍鯨', en: 'The blue whale' },
    scene: 'blue-whale',
    has3D: false,
    facts: [
      {
        focus: 'size',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
        text: {
          little: { zh: '藍鯨是最大的動物！', en: 'The blue whale is the biggest animal!' },
          middle: { zh: '藍鯨是地球上最大的動物，最長可以長到大約 33 公尺。', en: 'The blue whale is the largest animal on Earth. It can grow up to about 33 metres (110 feet) long.' },
          big: {
            zh: '藍鯨是地球上最大的動物，最長大約 33 公尺。最重的藍鯨，大約有 15 萬公斤。',
            en: 'The blue whale is the largest animal on Earth, up to about 33 metres long. The heaviest can weigh about 150,000 kilograms (330,000 pounds).',
          },
        },
      },
      {
        focus: 'mammal',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
        text: {
          little: { zh: '藍鯨不是魚喔！', en: 'A blue whale is not a fish!' },
          middle: { zh: '藍鯨住在海裡，但牠不是魚，是哺乳動物。', en: 'Blue whales live in the sea, but they are not fish. They are mammals.' },
          big: {
            zh: '藍鯨住在海裡，但科學家把牠分在「哺乳綱」，不是魚類。',
            en: 'Blue whales live in the sea, but scientists place them in the class Mammalia, not with the fish.',
          },
        },
      },
      {
        focus: 'food',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
        text: {
          little: { zh: '藍鯨吃很小很小的磷蝦。', en: 'Blue whales eat tiny krill.' },
          middle: { zh: '藍鯨幾乎只吃很小的磷蝦。', en: 'Blue whales eat almost nothing but tiny krill.' },
          big: {
            zh: '藍鯨幾乎只吃磷蝦。牠吞進海水，再用像篩子的鯨鬚把磷蝦留下來。最大的藍鯨一天可以吃大約 6 噸。',
            en: 'Blue whales eat almost only krill. They gulp sea water and keep the krill with baleen plates that work like a sieve. The biggest can eat up to 6 tons a day.',
          },
        },
      },
    ],
    quiz: {
      question: { zh: '藍鯨是魚嗎？', en: 'Is a blue whale a fish?' },
      answers: [
        { zh: '是魚', en: 'Yes, a fish' },
        { zh: '是哺乳動物', en: 'No, a mammal' },
      ],
      correct: 1,
    },
  },
]

export const topicsIn = (category: CategoryId) => TOPICS.filter((t) => t.category === category)
export const findTopic = (id: string) => TOPICS.find((t) => t.id === id)
