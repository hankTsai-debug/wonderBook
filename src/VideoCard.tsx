import { useState } from 'react'
import type { Video } from './content/videos.ts'
import { hush } from './speech.ts'
import type { Lang } from './voice/key.ts'

const LANG_NAMES: Record<Lang, string> = { zh: '中文', en: 'English' }

const length = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

// The player loads only after a tap: until then the page shows our own copy of the thumbnail and
// contacts no YouTube server. It plays in YouTube's privacy-enhanced mode (youtube-nocookie.com),
// with related videos limited to the same channel (rel=0).
export const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`

export default function VideoCard({ videos }: { videos: Partial<Record<Lang, Video>> }) {
  const langs = (['zh', 'en'] as const).filter((l) => videos[l])
  const [lang, setLang] = useState<Lang>(langs[0])
  const [playing, setPlaying] = useState(false)
  const v = videos[lang]
  if (!v) return null
  const pick = (l: Lang) => {
    setLang(l)
    setPlaying(false)
  }
  const play = () => {
    hush()
    setPlaying(true)
  }

  return (
    <section className="video" aria-label="看影片 Watch a video">
      <div className="video-head">
        <h2>看影片 Watch a video</h2>
        {langs.length > 1 && (
          <div className="switch" role="group" aria-label="影片語言 Video language">
            {langs.map((l) => (
              <button key={l} type="button" aria-pressed={l === lang} onClick={() => pick(l)}>{LANG_NAMES[l]}</button>
            ))}
          </div>
        )}
      </div>
      <div className="player">
        {playing ? (
          <iframe src={embedUrl(v.id)} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button type="button" className="poster" onClick={play} aria-label={`播放 Play: ${v.title}`}>
            <img src={`${import.meta.env.BASE_URL}video/${v.id}.jpg`} alt="" />
            <span className="play-icon" aria-hidden="true" />
            <span className="video-length">{length(v.seconds)}</span>
          </button>
        )}
      </div>
      <p className="video-title">{v.title}</p>
      <p className="video-note">{v.channel} · 影片由 YouTube 播放，按下播放後才會連到 YouTube。Played by YouTube; nothing loads from YouTube until you tap play.</p>
    </section>
  )
}
