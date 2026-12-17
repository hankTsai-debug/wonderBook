import { lazy, Suspense, useState, type ComponentType } from 'react'
import { CATEGORIES, type Level, type SceneId, type Topic } from './content.ts'
import LevelPicker from './LevelPicker.tsx'
import BlueWhaleSvg from './scenes/BlueWhaleSvg.tsx'
import SolarSystemSvg from './scenes/SolarSystemSvg.tsx'
import type { SceneProps } from './scenes/types.ts'

const FLAT: Record<SceneId, ComponentType<SceneProps>> = {
  'solar-system': SolarSystemSvg,
  'blue-whale': BlueWhaleSvg,
}
// three.js is large, so the 3D scenes download only when a child picks 3D.
const DEEP: Partial<Record<SceneId, ComponentType<SceneProps>>> = {
  'solar-system': lazy(() => import('./scenes/SolarSystem3D.tsx')),
}

export default function TopicPage({ topic, level, onLevel }: { topic: Topic; level: Level; onLevel: (l: Level) => void }) {
  const [fact, setFact] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [deep, setDeep] = useState(false)
  const category = CATEGORIES.find((c) => c.id === topic.category)!
  const f = topic.facts[fact]
  const t = f.text[level]
  const Deep = DEEP[topic.scene]
  const Scene = deep && Deep ? Deep : FLAT[topic.scene]
  const right = answer === topic.quiz.correct

  return (
    <main className="topic">
      <a className="back" href="#">← 回首頁 Home</a>
      <div className="topic-grid">
        <section className="stage" aria-label="動畫 Animation">
          <Suspense fallback={<p className="loading">3D 載入中… Loading 3D…</p>}>
            <Scene focus={f.focus} />
          </Suspense>
          {Deep && (
            <div className="switch" role="group" aria-label="畫面 View">
              <button type="button" aria-pressed={!deep} onClick={() => setDeep(false)}>2D</button>
              <button type="button" aria-pressed={deep} onClick={() => setDeep(true)}>3D</button>
            </div>
          )}
        </section>

        <section className="card" aria-label="小知識 Facts">
          <p className="kicker" style={{ color: category.color }}>{category.name.zh} · {category.name.en}</p>
          <h1>{topic.title.zh}<br /><span>{topic.title.en}</span></h1>
          <LevelPicker level={level} onPick={onLevel} compact />
          <div className="fact" aria-live="polite">
            <p className="count">你知道嗎？Did you know? · {fact + 1} / {topic.facts.length}</p>
            <p className="fact-zh">{t.zh}</p>
            <p className="fact-en">{t.en}</p>
            <a className="source" href={f.source} target="_blank" rel="noreferrer">資料來源 Source</a>
          </div>
          <div className="row">
            <button type="button" className="ghost" disabled={fact === 0} onClick={() => setFact(fact - 1)}>← 上一個 Back</button>
            <button type="button" className="primary" disabled={fact === topic.facts.length - 1} onClick={() => setFact(fact + 1)}>下一個 Next →</button>
          </div>

          <div className="quiz">
            <p className="quiz-title">小測驗 Quick quiz</p>
            <p>{topic.quiz.question.zh}<br />{topic.quiz.question.en}</p>
            <div className="row">
              {topic.quiz.answers.map((a, i) => (
                <button key={i} type="button" onClick={() => setAnswer(i)}
                  className={answer === i ? (i === topic.quiz.correct ? 'answer good' : 'answer bad') : 'answer'}>
                  {a.zh} {a.en}
                </button>
              ))}
            </div>
            {answer !== null && (
              <p className={right ? 'result good' : 'result bad'} role="status">
                {right ? '答對了！太棒了！Correct, great job!' : '再想想看！Try again!'}
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
