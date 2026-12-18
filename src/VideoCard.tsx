import { useEffect, useRef, useState } from 'react'
import type { Video } from './content/videos.ts'
import { hush } from './speech.ts'
import type { Lang } from './voice/key.ts'

const LANG_NAMES: Record<Lang, string> = { zh: '中文', en: 'English' }

const length = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

// The player loads only after a tap: until then the page shows our own copy of the thumbnail and
// contacts no YouTube server. It plays in YouTube's privacy-enhanced mode (youtube-nocookie.com),
// with related videos limited to the same channel (rel=0). enablejsapi lets the player tell us when
// the video ends, so we can close it before YouTube suggests other videos (Hank's choice, 2026-12-18).
const PLAYER = 'https://www.youtube-nocookie.com'
export const embedUrl = (id: string, origin = '') =>
  `${PLAYER}/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1${origin ? `&origin=${encodeURIComponent(origin)}` : ''}`

type PlayerNews = { ended?: boolean; time?: number; duration?: number }

/** Reads what a message from the YouTube player says: ended (state 0), the time, the length. */
export function playerNews(data: unknown): PlayerNews {
  let m: { event?: string; info?: unknown } | null = null
  try {
    m = typeof data === 'string' ? JSON.parse(data) : null
  } catch {
    return {} // Other messages on the page are not the player's; they are not for us.
  }
  if (!m) return {}
  if (m.event === 'onStateChange') return { ended: m.info === 0 }
  if (m.event !== 'infoDelivery' || typeof m.info !== 'object' || m.info === null) return {}
  const info = m.info as { playerState?: number; currentTime?: number; duration?: number }
  return { ended: info.playerState === 0, time: info.currentTime, duration: info.duration }
}

/** The video counts as over in its last 2.5 seconds: a stream can stop just short of "ended". */
export const isOver = (n: PlayerNews, duration: number) =>
  n.ended === true || (n.time !== undefined && duration > 0 && n.time >= duration - 2.5)

export default function VideoCard({ videos }: { videos: Partial<Record<Lang, Video>> }) {
  const langs = (['zh', 'en'] as const).filter((l) => videos[l])
  const [lang, setLang] = useState<Lang>(langs[0])
  const [playing, setPlaying] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  // When the video ends, go back to our own thumbnail, so no "next video" suggestions show.
  useEffect(() => {
    if (!playing) return
    let duration = 0
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== PLAYER || e.source !== frame.current?.contentWindow) return
      const news = playerNews(e.data)
      if (news.duration) duration = news.duration
      if (isOver(news, duration)) setPlaying(false)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [playing])
  // The player sends its state only after we say we are listening.
  const listen = () => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), PLAYER)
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
          <iframe ref={frame} onLoad={listen} src={embedUrl(v.id, window.location.origin)} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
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
