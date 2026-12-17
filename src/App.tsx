import { useEffect, useState } from 'react'
import { CATEGORIES, findTopic, topicsIn, type CategoryId, type Level } from './content.ts'
import { loadLevel, saveLevel } from './level.ts'
import LevelPicker from './LevelPicker.tsx'
import TopicPage from './TopicPage.tsx'

// Home shows the topic tiles. A topic opens at #<topic id>, so the back button returns home.

const readHash = () => decodeURIComponent(location.hash.slice(1))

export default function App() {
  const [hash, setHash] = useState(readHash)
  const [level, setLevel] = useState(loadLevel)
  const pick = (l: Level) => {
    setLevel(l)
    saveLevel(l)
  }
  useEffect(() => {
    const onHash = () => setHash(readHash())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const topic = findTopic(hash)
  if (topic) return <TopicPage key={topic.id} topic={topic} level={level} onLevel={pick} />
  return <Home level={level} onLevel={pick} />
}

function Home({ level, onLevel }: { level: Level; onLevel: (l: Level) => void }) {
  const open = (id: CategoryId) => {
    const first = topicsIn(id)[0]
    if (first) location.hash = first.id
  }
  return (
    <main className="home">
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
      <LevelPicker level={level} onPick={onLevel} />
      <nav className="tiles" aria-label="主題 Topics">
        {CATEGORIES.map((c) => {
          const ready = topicsIn(c.id).length > 0
          return (
            <button key={c.id} type="button" className="tile" disabled={!ready} onClick={() => open(c.id)}
              style={{ background: ready ? c.tint : undefined, color: ready ? c.color : undefined }}>
              <span className="zh">{c.name.zh}</span>
              <span className="en">{c.name.en}</span>
              {!ready && <span className="soon">即將推出 Soon</span>}
            </button>
          )
        })}
      </nav>
      <p className="foot"><a href="https://kidsplayground.tw">← 孩子遊樂場 Kids Playground</a></p>
    </main>
  )
}
