import { Suspense, useEffect, useRef, useState } from 'react'
import { CATEGORIES, factsFor, findTopic, topicsIn, topicsInside, type Level, type Topic } from './content/index.ts'
import LevelPicker from './LevelPicker.tsx'
import { answerOrder } from './content/quizOrder.ts'
import { relatedTo } from './content/related.ts'
import { SIMS } from './content/sims.ts'
import { VIDEOS } from './content/videos.ts'
import { SCENES } from './scenes/registry.ts'
import { tileName } from './scenes/worldNames.ts'
import { musicOn, setMusicOn, startMusic, stopMusic, TUNES } from './music.ts'
import { canSay, hush, onClips, say } from './speech.ts'
import Tile from './Tile.tsx'
import SimCard from './SimCard.tsx'
import VideoCard from './VideoCard.tsx'
import { PRAISE, RETRY } from './voice/lines.ts'
import { ZhuyinButton, Zy } from './zhuyin/Zy.tsx'

export default function TopicPage({ topic, level, onLevel }: { topic: Topic; level: Level; onLevel: (l: Level) => void }) {
  const facts = factsFor(topic, level)
  const [picked, setFact] = useState(0)
  // 大 has a 4th fact; moving to another level from it shows that level's last fact.
  const fact = Math.min(picked, facts.length - 1)
  const [answer, setAnswer] = useState<number | null>(null)
  const [deep, setDeep] = useState(false)
  const category = CATEGORIES.find((c) => c.id === topic.category)!
  const f = facts[fact]
  const t = f.text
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
    const words = facts[i].text
    say([{ text: words.zh, lang: 'zh' }, { text: words.en, lang: 'en' }], onBlocked)
  }
  // The little level (4–6) can't read yet, so each new fact is read aloud as soon as it is tapped.
  const goTo = (i: number) => {
    setFact(i)
    setNudge(false)
    if (level === 'little') readFact(i)
  }
  // The quiz is read aloud too: the question, then each answer in the order shown, Chinese first.
  // A child who can't read yet can then answer it.
  const quizRef = useRef<HTMLElement>(null)
  const order = answerOrder(topic)
  const quizWords = (lang: 'zh' | 'en') => [topic.quiz.question, ...order.map((i) => topic.quiz.answers[i])].map((w) => ({ text: w[lang], lang }))
  const quizParts = [...quizWords('zh'), ...quizWords('en')]
  const canListenQuiz = canSay(quizParts)
  const readQuiz = () => say(quizParts)
  // After the last fact, Next becomes "Quiz time": it brings the quiz into view, and at 小小 reads it.
  const toQuiz = () => {
    const q = quizRef.current
    if (!q) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    q.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' })
    q.focus({ preventScroll: true })
    if (level === 'little') readQuiz()
    else hush()
  }
  const last = fact === facts.length - 1
  const choose = (i: number) => {
    setAnswer(i)
    const reply = i === topic.quiz.correct ? PRAISE : RETRY
    say([{ text: reply.zh, lang: 'zh' }, { text: reply.en, lang: 'en' }])
  }
  const canListen = canSay([{ text: t.zh, lang: 'zh' }, { text: t.en, lang: 'en' }])
  // The little level (4–6) can't read yet, so the current fact is read aloud as the page opens, and
  // when a child switches to 小小: only a new topic, a new level or the clips arriving start a
  // reading, not a new fact. Leaving the level stops the reading. A topic with its own tune (the
  // garbage truck's 給愛麗絲) lets the tune play instead, and the Listen button pulses for the fact.
  const first = facts[0].text
  const clipsIn = canSay([{ text: first.zh, lang: 'zh' }, { text: first.en, lang: 'en' }])
  useEffect(() => {
    if (level !== 'little' || !clipsIn) return
    if (hasTune && musicOn()) setNudge(true)
    else readFact(fact, () => setNudge(true))
    return hush
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.id, level, clipsIn])
  // A topic inside another (太空睡覺 inside 太空站) goes back to that topic, and its next topic is
  // the next one inside it. A topic with topics inside shows them as picture tiles under the quiz.
  const parent = topic.inside ? findTopic(topic.inside) : undefined
  const back = parent ? { href: `#${parent.id}`, name: tileName(parent) } : { href: `#${category.id}`, name: category.name }
  const siblings = parent ? topicsInside(parent.id) : topicsIn(topic.category)
  const inside = topicsInside(topic.id)
  const here = tileName(topic)
  const insideTitle = topic.insideTitle ?? { zh: `${here.zh}裡面`, en: `Inside the ${here.en.toLowerCase()}` }
  const nextTopic = siblings[(siblings.indexOf(topic) + 1) % siblings.length]
  const related = relatedTo(topic.id)
  const quizName = topic.quiz.tip ? '安全小提醒 Safety tip' : '小測驗 Quick quiz'

  return (
    <main className="topic">
      <div className="topic-bar">
        <a className="back" href={back.href}>← {back.name.zh} {back.name.en}</a>
        {hasTune && (
          <button type="button" className="music" aria-pressed={music} onClick={toggleMusic}>
            {music ? '♪ 聲音 開 Sound on' : '♪ 聲音 關 Sound off'}
          </button>
        )}
        <ZhuyinButton level={level} />
        <LevelPicker level={level} onPick={onLevel} compact />
      </div>
      <div className={inside.length > 0 ? 'topic-grid has-inside' : 'topic-grid'}>
        <section className="stage" aria-label="動畫 Animation">
          <Suspense fallback={<p className="loading">3D 載入中… Loading 3D…</p>}>
            <Scene focus={f.focus} deeper={f === topic.deeper} />
          </Suspense>
          {Deep && (
            <div className="switch" role="group" aria-label="畫面 View">
              <button type="button" aria-pressed={!deep} onClick={() => setDeep(false)}>2D</button>
              <button type="button" aria-pressed={deep} onClick={() => setDeep(true)}>3D</button>
            </div>
          )}
        </section>

        <section className="card" aria-label="小知識 Facts">
          <h1><span className="kicker" style={{ color: category.color }}>{category.name.zh} · {category.name.en}</span><Zy text={topic.title.zh} level={level} /> <span>{topic.title.en}</span></h1>
          <div className="fact" aria-live="polite">
            <div className="fact-head">
              <p className="count">你知道嗎？Did you know?</p>
              <div className="fact-dots" role="group" aria-label={`第 ${fact + 1} 個，共 ${facts.length} 個 Fact ${fact + 1} of ${facts.length}`}>
                {facts.map((_, i) => (
                  <button key={i} type="button" aria-pressed={i === fact} aria-label={`${i + 1}`} onClick={() => goTo(i)} />
                ))}
              </div>
              {canListen && (
                <button type="button" className={nudge ? 'listen nudge' : 'listen'} onClick={() => { setNudge(false); readFact(fact) }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /></svg>
                  聽一聽 Listen
                </button>
              )}
            </div>
            <p className="fact-zh"><Zy text={t.zh} level={level} /></p>
            <p className="fact-en">{t.en}</p>
            <a className="source" href={f.source} target="_blank" rel="noreferrer">資料來源 Source</a>
          </div>
          <div className="row">
            <button type="button" className="ghost" disabled={fact === 0} onClick={() => goTo(fact - 1)}>← 上一個 Back</button>
            {last ? (
              <button type="button" className="primary to-quiz" onClick={toQuiz}>
                {topic.quiz.tip ? '小提醒 Tip ↓' : '考考你 Quiz ↓'}
              </button>
            ) : (
              <button type="button" className="primary" onClick={() => goTo(fact + 1)}>下一個 Next →</button>
            )}
          </div>
        </section>

        {/* The topics inside this one (太空站裡面) sit right under the scene on a wide screen, and under the facts on a phone (owner's request, 2026-12-27). */}
        {inside.length > 0 && (
          <nav className="inside" aria-label={`${insideTitle.zh} ${insideTitle.en}`}>
            <p className="quiz-title">{insideTitle.zh} <span>{insideTitle.en}</span></p>
            <div className="tiles inside-tiles">
              {inside.map((t) => (
                <Tile key={t.id} id={t.id} name={tileName(t)} level={level} topic style={{ background: category.tint, color: category.color }} />
              ))}
            </div>
          </nav>
        )}

        <div className="more">
          <section className="quiz" aria-label={quizName} ref={quizRef} tabIndex={-1}>
            <div className="fact-head">
              <p className="quiz-title">{quizName}</p>
              {canListenQuiz && (
                <button type="button" className="listen" onClick={readQuiz}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /></svg>
                  聽一聽 Listen
                </button>
              )}
            </div>
            <p className="quiz-q"><Zy text={topic.quiz.question.zh} level={level} /><br /><span>{topic.quiz.question.en}</span></p>
            <div className="row">
              {order.map((i) => (
                <button key={i} type="button" onClick={() => choose(i)}
                  className={answer === i ? (i === topic.quiz.correct ? 'answer good' : 'answer bad') : 'answer'}>
                  <Zy text={topic.quiz.answers[i].zh} level={level} /> {topic.quiz.answers[i].en}
                </button>
              ))}
            </div>
            {answer !== null && (
              <p className={right ? 'result good' : 'result bad'} role="status">
                <span aria-hidden="true">{right ? '✓ ' : '↻ '}</span>
                {right ? <><Zy text={PRAISE.zh} level={level} />{PRAISE.en}</> : <><Zy text={RETRY.zh} level={level} />{RETRY.en}</>}
              </p>
            )}
            {right && nextTopic !== topic && (
              <a className="next-big" href={`#${nextTopic.id}`}>下一個主題 Next topic：{nextTopic.title.zh} →</a>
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
          {nextTopic !== topic && !right && (
            <a className="next-topic" href={`#${nextTopic.id}`}>下一個主題 Next topic：{nextTopic.title.zh} →</a>
          )}
          {VIDEOS[topic.id] && <VideoCard videos={VIDEOS[topic.id]} />}
          {/* PhET sims are for ages 7–12, so 小小 does not show them (Hank, 2026-12-30). */}
          {SIMS[topic.id] && level !== 'little' && <SimCard sim={SIMS[topic.id]} />}
        </div>
      </div>
    </main>
  )
}
