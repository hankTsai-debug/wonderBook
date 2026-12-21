import { describe, expect, it } from 'vitest'
import { TOPICS } from './index.ts'
import { answerOrder } from './quizOrder.ts'

describe('quiz answer order', () => {
  it('shows every answer exactly once', () => {
    for (const t of TOPICS) expect([...answerOrder(t)].sort()).toEqual(t.quiz.answers.map((_, i) => i))
  })

  it('is the same on every visit', () => {
    for (const t of TOPICS) expect(answerOrder(t)).toEqual(answerOrder(t))
  })

  it('does not put the right answer first most of the time', () => {
    const first = TOPICS.filter((t) => answerOrder(t)[0] === t.quiz.correct).length
    const share = first / TOPICS.length
    expect(share).toBeGreaterThanOrEqual(0.4)
    expect(share).toBeLessThanOrEqual(0.6)
  })
})
