import { Suspense, useEffect, useRef, useState } from 'react'
import { CATEGORIES, topicsIn, type Level, type Topic } from './content/index.ts'
import LevelPicker from './LevelPicker.tsx'
import { answerOrder } from './content/quizOrder.ts'
import { relatedTo } from './content/related.ts'
import { VIDEOS } from './content/videos.ts'
import { SCENES } from './scenes/registry.ts'
import { musicOn, setMusicOn, startMusic, stopMusic, TUNES } from './music.ts'
import { canSay, hush, onClips, say } from './speech.ts'
import VideoCard from './VideoCard.tsx'
import { PRAISE, RETRY } from './voice/lines.ts'

export default function TopicPage({ topic, level, onLevel }: { topic: Topic; level: Level; onLevel: (l: Level) => void }) {
  const [fact, setFact] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [deep, setDeep] = useState(false)
  const category = CATEGORIES.find((c) => c.id === topic.category)!
  const f = topic.facts[fact]
  const t = f.text[level]
  const scene = SCENES[topic.scene]
  const Deep = scene.deep
  const Scene = deep && Deep ? Deep : scene.flat
  const right = answer === topic.quiz.correct
  const [, setClipsLoaded] = useState(0)
  useEffect(() => {
    const off = onClips(() => setClipsLoaded((n) => n + 1))
    return () => {
      off()
      hush()
    }
  }, [])
  // A topic with a real sound (the garbage truck's tune, the walk signal's call) plays it softly once.
  const [music, setMusic] = useState(musicOn)
  const hasTune = topic.id in TUNES
  useEffect(() => {
    startMusic(topic.id)
    return stopMusic
  }, [topic.id])
  const toggleMusic = () => {
    setMusicOn(!music)
    setMusic(!music)
    if (music) stopMusic()
    else startMusic(topic.id)
  }
  // True when the browser refused to read aloud by itself: the Listen button then pulses.
  const [nudge, setNudge] = useState(false)
  const readFact = (i: number, onBlocked?: () => void) => {
    const words = topic.facts[i].text[level]
    say([{ text: words.zh, lang: 'zh' }, { text: words.en, lang: 'en' }], onBlocked)
  }
  // The little level (4–6) can't read yet, so each new fact is read aloud as soon as it is tapped.
  const goTo = (i: number) => {
    setFact(i)
    setNudge(false)
    if (level === 'little') readFact(i)
  }
  const choose = (i: number) => {
    setAnswer(i)
    const reply = i === topic.quiz.correct ? PRAISE : RETRY
    say([{ text: reply.zh, lang: 'zh' }, { text: reply.en, lang: 'en' }])
  }
  const canListen = canSay([{ text: t.zh, lang: 'zh' }, { text: t.en, lang: 'en' }])
  // The little level (4–6) can't read yet, so the first fact is read aloud as the page opens, and
  // again when a child switches to 小小. Once per topic and level, so it doesn't repeat itself.
  // A topic with its own tune (the garbage truck's 給愛麗絲) lets the tune play instead: the voice
  // would stop it, and the Listen button pulses for the fact.
  const first = topic.facts[0].text[level]
  const clipsIn = canSay([{ text: first.zh, lang: 'zh' }, { text: first.en, lang: 'en' }])
  const readOnce = useRef('')
  useEffect(() => {
    const key = `${topic.id}/${level}`
    if (level !== 'little' || !clipsIn || !canListen || readOnce.current === key) return
    readOnce.current = key
    if (hasTune && musicOn()) setNudge(true)
    else readFact(fact, () => setNudge(true))
    // React's dev mode mounts twice and the first unmount hushes the voice: read again then.
    return () => { readOnce.current = '' }
    // Only a new topic, a new level or the clips arriving start a reading, not a new fact.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.id, level, clipsIn])
  const siblings = topicsIn(topic.category)
  const nextTopic = siblings[(siblings.indexOf(topic) + 1) % siblings.length]
  const related = relatedTo(topic.id)

  return (
    <main className="topic">
      <div className="topic-bar">
        <a className="back" href={`#${category.id}`}>← {category.name.zh} {category.name.en}</a>
        {hasTune && (
          <button type="button" className="music" aria-pressed={music} onClick={toggleMusic}>
            {music ? '♪ 聲音 開 Sound on' : '♪ 聲音 關 Sound off'}
          </button>
        )}
        <LevelPicker level={level} onPick={onLevel} compact />
      </div>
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
          <h1><span className="kicker" style={{ color: category.color }}>{category.name.zh} · {category.name.en}</span>{topic.title.zh} <span>{topic.title.en}</span></h1>
          <div className="fact" aria-live="polite">
            <div className="fact-head">
              <p className="count">你知道嗎？Did you know? · {fact + 1} / {topic.facts.length}</p>
              {canListen && (
                <button type="button" className={nudge ? 'listen nudge' : 'listen'} onClick={() => { setNudge(false); readFact(fact) }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /></svg>
                  聽一聽 Listen
                </button>
              )}
            </div>
            <p className="fact-zh">{t.zh}</p>
            <p className="fact-en">{t.en}</p>
            <a className="source" href={f.source} target="_blank" rel="noreferrer">資料來源 Source</a>
          </div>
          <div className="row">
            <button type="button" className="ghost" disabled={fact === 0} onClick={() => goTo(fact - 1)}>← 上一個 Back</button>
            <button type="button" className="primary" disabled={fact === topic.facts.length - 1} onClick={() => goTo(fact + 1)}>下一個 Next →</button>
          </div>
        </section>

        <div className="more">
          <section className="quiz" aria-label="小測驗 Quick quiz">
            <p className="quiz-title">小測驗 Quick quiz</p>
            <p>{topic.quiz.question.zh}<br />{topic.quiz.question.en}</p>
            <div className="row">
              {answerOrder(topic).map((i) => (
                <button key={i} type="button" onClick={() => choose(i)}
                  className={answer === i ? (i === topic.quiz.correct ? 'answer good' : 'answer bad') : 'answer'}>
                  {topic.quiz.answers[i].zh} {topic.quiz.answers[i].en}
                </button>
              ))}
            </div>
            {answer !== null && (
              <p className={right ? 'result good' : 'result bad'} role="status">
                {right ? `${PRAISE.zh}${PRAISE.en}` : `${RETRY.zh}${RETRY.en}`}
              </p>
            )}
          </section>
          {related.length > 0 && (
            <nav className="related" aria-label="也看看 See also">
              <p className="quiz-title">也看看 See also</p>
              <div className="related-list">
                {related.map((r) => {
                  const c = CATEGORIES.find((x) => x.id === r.category)!
                  return <a key={r.id} href={`#${r.id}`} style={{ background: c.tint, color: c.color }}>{r.title.zh} <span>{r.title.en}</span></a>
                })}
              </div>
            </nav>
          )}
          {nextTopic !== topic && (
            <a className="next-topic" href={`#${nextTopic.id}`}>下一個主題 Next topic：{nextTopic.title.zh} →</a>
          )}
          {VIDEOS[topic.id] && <VideoCard videos={VIDEOS[topic.id]} />}
        </div>
      </div>
    </main>
  )
}
