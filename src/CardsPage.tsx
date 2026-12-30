import { useEffect, useState } from 'react'
import { CATEGORIES, findTopic, type CardPage, type Level } from './content/index.ts'
import LevelPicker from './LevelPicker.tsx'
import { FriendPicture, FriendsBanner } from './scenes/animals/TankFriends.tsx'
import { canSay, hush, onClips, say } from './speech.ts'
import { ZhuyinButton, Zy } from './zhuyin/Zy.tsx'

// A page of picture cards (CardPage in src/content/types.ts), such as 魚缸裡的朋友 Fish-tank friends.
// Each card shows its picture, its name and its one fact at the child's reading level, with a
// speaker button when the voice clips exist and the fact's source.
//
// Links: `#<page id>` opens the page at the top. `#<page id>/<card id>` opens it at that card: the
// page scrolls the card into view and rings it in gold, and at 小小 reads it aloud. My Little Places
// links its fish-tank fact cards here, for example #fish-tank-friends/goldfish (see cards.ts).

const cardParts = (c: CardPage['cards'][number], level: Level) => [
  { text: c.name.zh, lang: 'zh' as const }, { text: c.text[level].zh, lang: 'zh' as const },
  { text: c.name.en, lang: 'en' as const }, { text: c.text[level].en, lang: 'en' as const },
]

export const cardElementId = (cardId: string) => `card-${cardId}`

// The card already read aloud in this history entry, kept in history.state (which Back and reload restore).
const READ_KEY = 'wonderBookCardRead'
const readHere = (): unknown => (history.state as Record<string, unknown> | null)?.[READ_KEY]
const markRead = (cardId: string) => history.replaceState({ ...(history.state as object | null), [READ_KEY]: cardId }, '')

export default function CardsPage({ page, card, level, onLevel }: { page: CardPage; card?: string; level: Level; onLevel: (l: Level) => void }) {
  const category = CATEGORIES.find((c) => c.id === page.category)!
  const [, setClipsLoaded] = useState(0)
  // True when the browser refused to read the linked card aloud by itself: its Listen button pulses.
  const [nudge, setNudge] = useState(false)
  useEffect(() => {
    const off = onClips(() => setClipsLoaded((n) => n + 1))
    return () => {
      off()
      hush()
    }
  }, [])
  // A link to one card brings it into view and gives it the keyboard focus, so Tab goes on from it.
  // App.tsx scrolls to the top on every new link first.
  useEffect(() => {
    if (!card) return
    const el = document.getElementById(cardElementId(card))
    if (!el) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' })
    el.focus({ preventScroll: true })
  }, [card])
  // At 小小 (4–6) the linked card is read aloud as it opens, as a topic's fact is: once per link
  // followed. The history entry remembers that it was read, so going Back (or reloading) to it is quiet.
  const linked = page.cards.find((c) => c.id === card)
  const linkedIn = linked ? canSay(cardParts(linked, level)) : false
  useEffect(() => {
    setNudge(false)
    if (level !== 'little' || !linked || !linkedIn || readHere() === linked.id) return
    // Started a moment later, so React's dev mode (which runs an effect, cleans it up and runs it
    // again) still reads it once.
    const start = setTimeout(() => {
      markRead(linked.id)
      say(cardParts(linked, level), () => setNudge(true))
    })
    return () => {
      clearTimeout(start)
      hush()
    }
  }, [linked, level, linkedIn])
  const seeAlso = page.seeAlso.map(findTopic).filter((t) => t !== undefined)

  return (
    <main className="topic cards-page">
      <div className="topic-bar">
        <a className="back" href={`#${category.id}`}>← {category.name.zh} {category.name.en}</a>
        <ZhuyinButton level={level} />
        <LevelPicker level={level} onPick={onLevel} compact />
      </div>
      <h1 className="cards-title"><span className="kicker" style={{ color: category.color }}>{category.name.zh} · {category.name.en}</span><Zy text={page.title.zh} level={level} /> <span>{page.title.en}</span></h1>
      <div className="cards-stage">
        <FriendsBanner label={`${page.title.zh} ${page.title.en}`} />
      </div>
      <div className="cards-grid">
        {page.cards.map((c) => {
          const t = c.text[level]
          const parts = cardParts(c, level)
          const on = c.id === card
          return (
            <article key={c.id} id={cardElementId(c.id)} tabIndex={-1} className={on ? 'friend picked' : 'friend'} aria-labelledby={`${cardElementId(c.id)}-name`}
              aria-current={on ? 'true' : undefined}>
              <FriendPicture id={c.id} />
              <div className="fact-head">
                <h2 id={`${cardElementId(c.id)}-name`}><Zy text={c.name.zh} level={level} /> <span>{c.name.en}</span></h2>
                {canSay(parts) && (
                  <button type="button" className={on && nudge ? 'listen nudge' : 'listen'} aria-label={`聽一聽 ${c.name.zh} Listen: ${c.name.en}`}
                    onClick={() => { setNudge(false); say(parts) }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /></svg>
                    聽一聽
                  </button>
                )}
              </div>
              <p className="fact-zh"><Zy text={t.zh} level={level} /></p>
              <p className="fact-en">{t.en}</p>
              <a className="source" href={c.source} target="_blank" rel="noreferrer">資料來源 Source</a>
            </article>
          )
        })}
      </div>
      {seeAlso.length > 0 && (
        <nav className="related" aria-label="也看看 See also">
          <p className="quiz-title">也看看 See also</p>
          <div className="related-list">
            {seeAlso.map((r) => {
              const c = CATEGORIES.find((x) => x.id === r.category)!
              return <a key={r.id} href={`#${r.id}`} style={{ background: c.tint, color: c.color }}>{r.title.zh} <span>{r.title.en}</span></a>
            })}
          </div>
        </nav>
      )}
    </main>
  )
}
