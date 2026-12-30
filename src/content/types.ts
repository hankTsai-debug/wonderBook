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

export type Topic = {
  id: string
  category: CategoryId
  /**
   * The id of the topic this one sits inside (太空睡覺 sits inside 太空站). Such a topic is not on its
   * shelf or in its shelf's 3D world: it shows as a picture tile on its parent's topic page only.
   */
  inside?: string
  /**
   * The heading over the tiles of the topics inside this one. Without it: "<tile name>裡面 Inside the <tile
   * name>" (太空站裡面). 火星 says 在火星上 On Mars, and 火箭 更多火箭 More about rockets: "inside the rocket" would
   * mean its insides.
   */
  insideTitle?: { zh: string; en: string }
  title: Text
  /** The key of its scene in src/scenes/registry.ts. */
  scene: string
  facts: Fact[]
  /**
   * One more fact for 大 (10–12) only: a "why" or a number the three facts don't give (Hank's T-1,
   * 2026-12-24). It shows as the 4th fact at 大. Its focus is one of the topic's own focus parts.
   */
  deeper?: { focus: string; source: string; text: Text }
  /**
   * tip: a safety question the facts don't teach (keep the fridge door shut, take the stairs in a
   * fire). The page calls it a safety tip, not a quiz, so a child isn't tested on what wasn't taught.
   */
  quiz: { question: Text; answers: Text[]; correct: number; tip?: true }
}

/**
 * A page of short picture cards on a shelf, for things that each have one fact and no scene
 * (魚缸裡的朋友 Fish-tank friends, Hank's choice of 2026-12-28). It sits on its shelf after the topic
 * tiles. Each card shows its one fact at the child's reading level, like a topic's fact.
 */
export type CardPage = {
  /** Its route: `#<id>` opens the page, `#<id>/<card id>` opens it at that card (see App.tsx). */
  id: string
  category: CategoryId
  title: Text
  cards: Card[]
  /** Topic ids shown as "也看看 See also" under the cards. */
  seeAlso: string[]
}

export type Card = {
  /** Unique on its page; part of the card's link. */
  id: string
  name: Text
  /** A page that supports every level of the fact. */
  source: string
  text: Record<Level, Text>
}

export type CategoryId = 'space' | 'ocean' | 'animals' | 'weather' | 'dinosaurs' | 'body' | 'physics' | 'earth' | 'tech' | 'kitchen' | 'construction' | 'plants'

export type Category = { id: CategoryId; name: Text; color: string; tint: string }

export const CATEGORIES: Category[] = [
  { id: 'space', name: { zh: '宇宙', en: 'Space' }, color: '#2457C5', tint: '#DCE6FB' },
  { id: 'ocean', name: { zh: '海洋', en: 'Ocean' }, color: '#0F6E7C', tint: '#D5F0F2' },
  { id: 'animals', name: { zh: '動物', en: 'Animals' }, color: '#B33F00', tint: '#FDE3D2' },
  { id: 'plants', name: { zh: '植物', en: 'Plants' }, color: '#2E7550', tint: '#DDF2E4' },
  { id: 'weather', name: { zh: '天氣', en: 'Weather' }, color: '#5B4BB0', tint: '#E6E1FA' },
  { id: 'dinosaurs', name: { zh: '恐龍', en: 'Dinosaurs' }, color: '#3D7A2E', tint: '#E1F1D8' },
  { id: 'body', name: { zh: '人體', en: 'Body' }, color: '#A3324F', tint: '#FBE0E7' },
  { id: 'physics', name: { zh: '物理', en: 'Physics' }, color: '#9A5B00', tint: '#FBEBCF' },
  { id: 'earth', name: { zh: '地球', en: 'Earth' }, color: '#6D4C2F', tint: '#EFE3D6' },
  { id: 'tech', name: { zh: '生活科技', en: 'How things work' }, color: '#3F5873', tint: '#E0E7EF' },
  { id: 'kitchen', name: { zh: '廚房', en: 'Kitchen' }, color: '#A8320F', tint: '#FCE3D8' },
  { id: 'construction', name: { zh: '蓋房子', en: 'Building things' }, color: '#6E5A00', tint: '#FFF2A8' },
]

/** The facts a child at this level steps through: the three, and at 大 the deeper one too. */
export function factsFor(topic: Topic, level: Level): { focus: string; source: string; text: Text }[] {
  const facts = topic.facts.map((f) => ({ focus: f.focus, source: f.source, text: f.text[level] }))
  return level === 'big' && topic.deeper ? [...facts, topic.deeper] : facts
}
