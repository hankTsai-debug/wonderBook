// Every sentence the app reads aloud, for making voice clips (scripts/gen-voice.mjs).
import { CARD_PAGES, CATEGORIES, LEVELS, TOPICS } from '../content/index.ts'
import { tileName } from '../scenes/worldNames.ts'
import { type Lang, sentences } from './key.ts'

/** Said after a quiz answer. Shown on screen too. */
export const PRAISE = { zh: '答對了！太棒了！', en: 'Correct, great job!' }
export const RETRY = { zh: '再想想看！', en: 'Try again!' }
/** The first visit asks for the child's age (see Welcome in App.tsx). */
export const ASK_AGE = { zh: '你幾歲？', en: 'How old are you?' }
/** Said by the hand that shows how to use a 3D world, at the little level. */
export const TAP_TO_SEE = { zh: '點點看！', en: 'Tap to see!' }

export function spokenLines(lang: Lang): string[] {
  const texts: string[] = [PRAISE[lang], RETRY[lang], ASK_AGE[lang], TAP_TO_SEE[lang]]
  for (const c of CATEGORIES) texts.push(c.name[lang])
  for (const topic of TOPICS) {
    texts.push(topic.title[lang], tileName(topic)[lang], topic.quiz.question[lang], ...topic.quiz.answers.map((a) => a[lang]))
    for (const fact of topic.facts) for (const level of LEVELS) texts.push(fact.text[level][lang])
    if (topic.deeper) texts.push(topic.deeper.text[lang])
  }
  for (const page of CARD_PAGES) {
    texts.push(page.title[lang])
    for (const card of page.cards) texts.push(card.name[lang], ...LEVELS.map((level) => card.text[level][lang]))
  }
  return [...new Set(texts.flatMap(sentences))]
}
