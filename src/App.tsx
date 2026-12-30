import { lazy, Suspense, useEffect, useState } from 'react'
import { cardPagesIn, cardRoute, CATEGORIES, findTopic, LEVEL_NAMES, LEVELS, topicsIn, type Category, type Level } from './content/index.ts'
import CardsPage from './CardsPage.tsx'
import { hasLevel, loadLevel, saveLevel } from './level.ts'
import LevelPicker from './LevelPicker.tsx'
import Tile from './Tile.tsx'
import TopicPage from './TopicPage.tsx'
import { hasWorld, type NAMES, tileName, TOURS } from './scenes/worldNames.ts'
import { canSay, onClips, say } from './speech.ts'
import { ASK_AGE } from './voice/lines.ts'

// Some shelves open on a 3D world: a street for 生活科技, a solar system for 宇宙, a sea for 海洋,
// a valley long ago for 恐龍, a globe for 地球, a town under a big sky for 天氣,
// a see-through kid for 人體, an animal park for 動物, a science room for 物理.
// three.js downloads only when such a shelf is opened.
const WORLDS = {
  tech: lazy(() => import('./scenes/tech/Street3D.tsx')),
  space: lazy(() => import('./scenes/space/Space3D.tsx')),
  ocean: lazy(() => import('./scenes/ocean/Ocean3D.tsx')),
  dinosaurs: lazy(() => import('./scenes/dinosaurs/Dino3D.tsx')),
  earth: lazy(() => import('./scenes/earth/Earth3D.tsx')),
  weather: lazy(() => import('./scenes/weather/Weather3D.tsx')),
  body: lazy(() => import('./scenes/body/Body3D.tsx')),
  animals: lazy(() => import('./scenes/animals/Animals3D.tsx')),
  physics: lazy(() => import('./scenes/physics/Physics3D.tsx')),
  kitchen: lazy(() => import('./scenes/kitchen/Kitchen3D.tsx')),
  construction: lazy(() => import('./scenes/construction/Site3D.tsx')),
  plants: lazy(() => import('./scenes/plants/Garden3D.tsx')),
} satisfies Record<keyof typeof NAMES, unknown>

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'))
  } catch {
    return false
  }
}

// Routes: no hash is home, #<category id> lists its topics, #<topic id> opens a topic, and
// #<card page id> opens a page of picture cards (#fish-tank-friends). #<card page id>/<card id> opens
// that page at one card, for links from other apps: #fish-tank-friends/goldfish. Ids never hold a
// `/`, so a card link never matches a topic or a category.

const readHash = () => decodeURIComponent(location.hash.slice(1))

export default function App() {
  const [hash, setHash] = useState(readHash)
  const [level, setLevel] = useState(loadLevel)
  const [asked, setAsked] = useState(hasLevel)
  // Speaker buttons show once the voice clip list has loaded.
  const [, setClipsIn] = useState(0)
  useEffect(() => {
    const off = onClips(() => setClipsIn((n) => n + 1))
    return () => { off() }
  }, [])
  const pick = (l: Level) => {
    setLevel(l)
    saveLevel(l)
    setAsked(true)
  }
  useEffect(() => {
    const onHash = () => {
      setHash(readHash())
      scrollTo(0, 0)
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const topic = findTopic(hash)
  if (topic) return <TopicPage key={topic.id} topic={topic} level={level} onLevel={pick} />
  const cards = cardRoute(hash)
  if (cards) return <CardsPage key={cards.page.id} page={cards.page} card={cards.card} level={level} onLevel={pick} />
  const category = CATEGORIES.find((c) => c.id === hash)
  if (category) return <CategoryPage category={category} level={level} />
  if (!asked) return <Welcome onPick={pick} />
  return <Home level={level} onLevel={pick} />
}

// The first visit asks the child's age before the home page, so a 4–6 child starts at 小小 (read
// aloud) and not at 中. Each choice is a picture of a child, small to tall. The question can be
// heard: a browser won't play sound before the first tap, so the speaker button pulses.
const KIDS: Record<Level, { h: number; shirt: string }> = {
  little: { h: 0.62, shirt: '#E8590C' },
  middle: { h: 0.8, shirt: '#2457C5' },
  big: { h: 1, shirt: '#3D7A2E' },
}

function Kid({ level }: { level: Level }) {
  const { h, shirt } = KIDS[level]
  const top = 100 - 92 * h
  const head = 9 + 4 * h
  return (
    <svg width="72" height="100" viewBox="0 0 72 100" aria-hidden="true">
      <circle cx="36" cy={top + head} r={head} fill="#F2C29B" />
      <path d={`M${36 - head} ${top + head * 0.9}a${head} ${head} 0 0 1 ${head * 2} 0c-4-5-14-6-${head * 2} 0z`} fill="#4A2F1B" />
      <rect x={36 - 7 - 6 * h} y={top + head * 2 + 2} width={14 + 12 * h} height={(100 - top - head * 2) * 0.55} rx="7" fill={shirt} />
      <rect x={36 - 3 - 6 * h} y={top + head * 2 + 2 + (100 - top - head * 2) * 0.5} width={5 + 2 * h} height={(100 - top - head * 2) * 0.48} rx="2.5" fill="#3B4252" />
      <rect x={36 + 6 * h - 4} y={top + head * 2 + 2 + (100 - top - head * 2) * 0.5} width={5 + 2 * h} height={(100 - top - head * 2) * 0.48} rx="2.5" fill="#3B4252" />
    </svg>
  )
}

function Welcome({ onPick }: { onPick: (l: Level) => void }) {
  const parts = [{ text: ASK_AGE.zh, lang: 'zh' as const }, { text: ASK_AGE.en, lang: 'en' as const }]
  return (
    <main className="home welcome">
      <Brand />
      <section className="ask" aria-labelledby="ask-title">
        <div className="ask-head">
          <h2 id="ask-title">{ASK_AGE.zh} <span>{ASK_AGE.en}</span></h2>
          {canSay(parts) && (
            <button type="button" className="listen nudge" onClick={() => say(parts)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /></svg>
              聽一聽 Listen
            </button>
          )}
        </div>
        <div className="ask-row">
          {LEVELS.map((l) => (
            <button key={l} type="button" onClick={() => onPick(l)}>
              <Kid level={l} />
              <span className="lv-name">{LEVEL_NAMES[l].zh} {LEVEL_NAMES[l].en}</span>
              <span className="lv-ages">{LEVEL_NAMES[l].ages} 歲</span>
            </button>
          ))}
        </div>
        <p className="ask-note">大人可以之後在首頁改。A grown-up can change this later on the home page.</p>
      </section>
    </main>
  )
}

function Brand() {
  return (
    <header className="brand">
      <svg width="64" height="64" viewBox="0 0 56 56" aria-hidden="true">
        <rect x="4" y="8" width="48" height="40" rx="10" fill="#2457C5" />
        <path d="M28 14v28M12 16c6 0 12 1 16 4c4-3 10-4 16-4v24c-6 0-12 1-16 4c-4-3-10-4-16-4z" fill="#FFF8EC" stroke="#2457C5" strokeWidth="2" />
        <circle cx="44" cy="12" r="6" fill="#FFB020" />
      </svg>
      <div>
        <h1>好奇百科 <span>Wonder Book</span></h1>
        <p>點一點，看動畫，認識世界。Tap, watch, and learn about the world.</p>
      </div>
    </header>
  )
}

function Home({ level, onLevel }: { level: Level; onLevel: (l: Level) => void }) {
  return (
    <main className="home">
      <Brand />
      <LevelPicker level={level} onPick={onLevel} />
      <nav className="tiles" aria-label="主題 Topics">
        {CATEGORIES.map((c) => (
          <Tile key={c.id} id={c.id} name={c.name} level={level} style={{ background: c.tint, color: c.color }} />
        ))}
      </nav>
      <p className="foot">
        <a href="https://kidsplayground.tw">← 孩子遊樂場 Kids Playground</a>
        <a href="https://id.kidsplayground.tw/privacy">隱私權通知 Privacy</a>
        <a href="https://kidsplayground.tw/parents/#feedback">意見回饋 Feedback</a>
      </p>
    </main>
  )
}

// A phone held sideways: wide but short.
const SIDEWAYS = '(orientation: landscape) and (max-height: 500px)'

/**
 * A phone held upright shows only part of a world, so turning it sideways makes the world fill
 * the screen, as wide as on a computer. Turning it upright again, the ✕ button or Escape goes
 * back to the page.
 */
function ShelfWorld({ id, name }: { id: keyof typeof WORLDS; name: string }) {
  const World = WORLDS[id]
  const [sideways, setSideways] = useState(() => matchMedia(SIDEWAYS).matches)
  const [closed, setClosed] = useState(false)
  const big = sideways && !closed
  useEffect(() => {
    const m = matchMedia(SIDEWAYS)
    const turn = () => {
      setSideways(m.matches)
      setClosed(false)
    }
    m.addEventListener('change', turn)
    return () => m.removeEventListener('change', turn)
  }, [])
  useEffect(() => {
    if (!big) return
    document.documentElement.classList.add('world-big')
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setClosed(true) }
    addEventListener('keydown', esc)
    return () => {
      document.documentElement.classList.remove('world-big')
      removeEventListener('keydown', esc)
    }
  }, [big])
  return (
    <div className={big ? 'world-frame big' : 'world-frame'}>
      {big ? (
        <div className="world-bar">
          <span>{name}</span>
          <button type="button" className="world-close" onClick={() => setClosed(true)} aria-label="關閉全螢幕 Close full screen">✕</button>
        </div>
      ) : !TOURS.has(id) && (
        <p className="world-turn">📱↻ 轉橫看全部 Turn sideways</p>
      )}
      <Suspense fallback={<p className="loading street-loading">3D 世界載入中… Loading the 3D world…</p>}>
        <World ids={topicsIn(id).map((t) => t.id)} />
      </Suspense>
    </div>
  )
}

function CategoryPage({ category, level }: { category: Category; level: Level }) {
  return (
    <main className="home">
      <a className="back" href="#">← 回首頁 Home</a>
      <h1 className="cat-title" style={{ color: category.color }}>{category.name.zh} <span>{category.name.en}</span></h1>
      {hasWorld(category.id) && hasWebGL() && <ShelfWorld id={category.id} name={`${category.name.zh} ${category.name.en}`} />}
      <nav className="tiles" aria-label={`${category.name.zh} ${category.name.en}`}>
        {topicsIn(category.id).map((t) => (
          <Tile key={t.id} id={t.id} name={tileName(t)} level={level} topic style={{ background: category.tint, color: category.color }} />
        ))}
      </nav>
      {/* Pages of picture cards (魚缸裡的朋友) come after the topics, as tiles like theirs. */}
      {cardPagesIn(category.id).length > 0 && (
        <nav className="card-pages" aria-label={`${category.name.zh}卡片 ${category.name.en} cards`}>
          <div className="tiles">
            {cardPagesIn(category.id).map((p) => (
              <Tile key={p.id} id={p.id} name={p.title} level={level} topic style={{ background: category.tint, color: category.color }} />
            ))}
          </div>
        </nav>
      )}
    </main>
  )
}
