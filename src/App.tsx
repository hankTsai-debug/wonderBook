import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { CATEGORIES, findTopic, topicsIn, type Category, type Level } from './content/index.ts'
import { loadLevel, saveLevel } from './level.ts'
import LevelPicker from './LevelPicker.tsx'
import TopicPage from './TopicPage.tsx'
import { hasWorld, type NAMES } from './scenes/worldNames.ts'

// Some shelves open on a 3D world: a street for 生活科技, a solar system for 宇宙, a sea for 海洋,
// a valley long ago for 恐龍, a globe for 地球, a town under a big sky for 天氣,
// a see-through kid for 人體, an animal park for 動物.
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
} satisfies Record<keyof typeof NAMES, unknown>

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'))
  } catch {
    return false
  }
}

// Routes: no hash is home, #<category id> lists its topics, #<topic id> opens a topic.

const readHash = () => decodeURIComponent(location.hash.slice(1))

export default function App() {
  const [hash, setHash] = useState(readHash)
  const [level, setLevel] = useState(loadLevel)
  const pick = (l: Level) => {
    setLevel(l)
    saveLevel(l)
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
  const category = CATEGORIES.find((c) => c.id === hash)
  if (category) return <CategoryPage category={category} />
  return <Home level={level} onLevel={pick} />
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
          <a key={c.id} className="tile" href={`#${c.id}`} style={{ background: c.tint, color: c.color }}>
            <span className="zh">{c.name.zh}</span>
            <span className="en">{c.name.en}</span>
          </a>
        ))}
      </nav>
      <p className="foot"><a href="https://kidsplayground.tw">← 孩子遊樂場 Kids Playground</a></p>
    </main>
  )
}

// A phone held sideways: wide but short.
const SIDEWAYS = '(orientation: landscape) and (max-height: 500px)'
const TURN_HINT = 'wonderbook.turnHint'

/**
 * A world can fill the whole screen: with the ⤢ button, or by itself when a phone is turned
 * sideways (a phone shows only part of a world when held upright). Turning the phone again, the
 * ✕ button or Escape goes back to the page.
 */
function ShelfWorld({ id, name }: { id: keyof typeof WORLDS; name: string }) {
  const World = WORLDS[id]
  const [opened, setOpened] = useState(false)
  const [sideways, setSideways] = useState(() => matchMedia(SIDEWAYS).matches)
  const [closedSideways, setClosedSideways] = useState(false)
  const [hint, setHint] = useState(false)
  const close = useRef<HTMLButtonElement>(null)
  const big = opened || (sideways && !closedSideways)
  useEffect(() => {
    const m = matchMedia(SIDEWAYS)
    const turn = () => {
      setSideways(m.matches)
      setOpened(false)
      setClosedSideways(false)
      setHint(false)
    }
    m.addEventListener('change', turn)
    return () => m.removeEventListener('change', turn)
  }, [])
  useEffect(() => {
    if (!big) return
    document.documentElement.classList.add('world-big')
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') shut() }
    addEventListener('keydown', esc)
    return () => {
      document.documentElement.classList.remove('world-big')
      removeEventListener('keydown', esc)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [big])
  useEffect(() => {
    if (!hint) return
    const t = setTimeout(() => setHint(false), 4000)
    return () => clearTimeout(t)
  }, [hint])
  const open = () => {
    setOpened(true)
    // Held upright, say once that turning the phone shows more.
    if (!sideways && innerWidth < 600 && !localStorage.getItem(TURN_HINT)) {
      localStorage.setItem(TURN_HINT, '1')
      setHint(true)
    }
    requestAnimationFrame(() => close.current?.focus())
  }
  function shut() {
    setOpened(false)
    if (sideways) setClosedSideways(true)
    setHint(false)
  }
  return (
    <div className={big ? 'world-frame big' : 'world-frame'}>
      {big ? (
        <div className="world-bar">
          <span>{name}</span>
          <button ref={close} type="button" className="world-close" onClick={shut} aria-label="關閉全螢幕 Close full screen">✕</button>
        </div>
      ) : (
        <button type="button" className="world-open" onClick={open}>⤢ 全螢幕 Full screen</button>
      )}
      {hint && <p className="world-turn" role="status">📱↻ 轉橫看更多 Turn sideways to see more</p>}
      <Suspense fallback={<p className="loading street-loading">3D 世界載入中… Loading the 3D world…</p>}>
        <World ids={topicsIn(id).map((t) => t.id)} />
      </Suspense>
    </div>
  )
}

function CategoryPage({ category }: { category: Category }) {
  return (
    <main className="home">
      <a className="back" href="#">← 回首頁 Home</a>
      <h1 className="cat-title" style={{ color: category.color }}>{category.name.zh} <span>{category.name.en}</span></h1>
      {hasWorld(category.id) && hasWebGL() && <ShelfWorld id={category.id} name={`${category.name.zh} ${category.name.en}`} />}
      <nav className="tiles" aria-label={`${category.name.zh} ${category.name.en}`}>
        {topicsIn(category.id).map((t) => (
          <a key={t.id} className="tile topic-tile" href={`#${t.id}`} style={{ background: category.tint, color: category.color }}>
            <span className="zh">{t.title.zh}</span>
            <span className="en">{t.title.en}</span>
          </a>
        ))}
      </nav>
    </main>
  )
}
