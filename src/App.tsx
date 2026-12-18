import { lazy, Suspense, useEffect, useState } from 'react'
import { CATEGORIES, findTopic, topicsIn, type Category, type Level } from './content/index.ts'
import { loadLevel, saveLevel } from './level.ts'
import LevelPicker from './LevelPicker.tsx'
import TopicPage from './TopicPage.tsx'

// The 生活科技 shelf opens on a 3D street. three.js downloads only when this shelf is opened.
const Street3D = lazy(() => import('./scenes/tech/Street3D.tsx'))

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

function CategoryPage({ category }: { category: Category }) {
  return (
    <main className="home">
      <a className="back" href="#">← 回首頁 Home</a>
      <h1 className="cat-title" style={{ color: category.color }}>{category.name.zh} <span>{category.name.en}</span></h1>
      {category.id === 'tech' && hasWebGL() && (
        <Suspense fallback={<p className="loading street-loading">3D 街道載入中… Loading the 3D street…</p>}>
          <Street3D ids={topicsIn('tech').map((t) => t.id)} />
        </Suspense>
      )}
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
