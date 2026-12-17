// Everything the app teaches. Each fact names the part of the scene it is about (`focus`), so the
// scene can move that part while the fact is shown, and a source a grown-up can check.

export type Text = { zh: string; en: string }

export type Fact = Text & {
  /** The part of the scene this fact is about. The scene highlights it. */
  focus: string
  /** A page that supports the fact. */
  source: string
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
        zh: '太陽好大！裡面可以放進大約 130 萬個地球。',
        en: 'The Sun is huge. About 1.3 million Earths could fit inside it.',
        focus: 'sun',
        source: 'https://science.nasa.gov/sun/facts/',
      },
      {
        zh: '地球繞太陽一圈，大約要 365 天，也就是一年。',
        en: 'Earth takes about 365 days, one year, to go around the Sun.',
        focus: 'earth',
        source: 'https://science.nasa.gov/earth/facts/',
      },
      {
        zh: '水星是離太陽最近的行星，也是最小的行星。',
        en: 'Mercury is the planet closest to the Sun. It is also the smallest planet.',
        focus: 'mercury',
        source: 'https://science.nasa.gov/mercury/facts/',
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
        zh: '藍鯨是地球上最大的動物，最長可以長到大約 33 公尺。',
        en: 'The blue whale is the largest animal on Earth. It can grow up to about 33 metres (110 feet) long.',
        focus: 'size',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
      },
      {
        zh: '藍鯨住在海裡，但牠不是魚，是哺乳動物。',
        en: 'Blue whales live in the sea, but they are not fish. They are mammals.',
        focus: 'mammal',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
      },
      {
        zh: '藍鯨幾乎只吃很小的磷蝦。',
        en: 'Blue whales eat almost nothing but tiny krill.',
        focus: 'food',
        source: 'https://www.fisheries.noaa.gov/species/blue-whale',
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
