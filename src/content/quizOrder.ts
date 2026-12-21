import type { Topic } from './index.ts'

/** A small fixed hash of a topic id, so each topic always shows its answers in the same order. */
function hash(id: string): number {
  let h = 2166136261
  for (const ch of id) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619) >>> 0
  return h
}

/**
 * The order to show a quiz's answers in, as indexes into `quiz.answers`.
 * Most quizzes were written with the right answer first, so a child could learn to tap the first
 * button. The right answer goes to a place picked from the topic's id: the same on every visit,
 * and about evenly spread over all topics. The other answers keep their written order.
 */
export function answerOrder(topic: Topic): number[] {
  const { answers, correct } = topic.quiz
  const others = answers.map((_, i) => i).filter((i) => i !== correct)
  const place = hash(topic.id) % answers.length
  return [...others.slice(0, place), correct, ...others.slice(place)]
}
