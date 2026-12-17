// Every sentence the app reads aloud, for making voice clips (scripts/gen-voice.mjs).
import { LEVELS, TOPICS } from '../content/index.ts'
import { type Lang, sentences } from './key.ts'

/** Said after a quiz answer. Shown on screen too. */
export const PRAISE = { zh: '答對了！太棒了！', en: 'Correct, great job!' }
export const RETRY = { zh: '再想想看！', en: 'Try again!' }

export function spokenLines(lang: Lang): string[] {
  const texts: string[] = [PRAISE[lang], RETRY[lang]]
  for (const topic of TOPICS) {
    texts.push(topic.title[lang], topic.quiz.question[lang], ...topic.quiz.answers.map((a) => a[lang]))
    for (const fact of topic.facts) for (const level of LEVELS) texts.push(fact.text[level][lang])
  }
  return [...new Set(texts.flatMap(sentences))]
}
