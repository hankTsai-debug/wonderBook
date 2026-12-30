// Every Chinese text that shows 注音 at the 小小 level (Hank, 2026-12-30): each topic's title, its
// little facts, its quiz question and answers, the quiz replies, and each page of picture cards with its
// cards' names and little facts. readings.json holds the checked reading of every 破音字 in them.
import { CARD_PAGES, TOPICS } from '../content/index.ts'
import { PRAISE, RETRY } from '../voice/lines.ts'

export function zhuyinTexts(): string[] {
  const texts: string[] = [PRAISE.zh, RETRY.zh]
  for (const topic of TOPICS) {
    texts.push(topic.title.zh, topic.quiz.question.zh, ...topic.quiz.answers.map((a) => a.zh))
    for (const fact of topic.facts) texts.push(fact.text.little.zh)
  }
  for (const page of CARD_PAGES) {
    texts.push(page.title.zh)
    for (const card of page.cards) texts.push(card.name.zh, card.text.little.zh)
  }
  return [...new Set(texts)]
}
