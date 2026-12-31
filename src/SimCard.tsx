import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PHET_CREDIT, type Sim, simUrl } from './content/sims.ts'
import { hush } from './speech.ts'

// "試試看 Try it": a PhET simulation (src/content/sims.ts). Until a tap the card shows our own
// picture of the sim and loads nothing; the tap opens the sim over the whole page, with a Close
// button, and PhET's credit line under it. Escape closes it too, and the focus goes back to the card.
// The sim opens outside #root, and #root is inert while it is open, so the keyboard focus cannot
// leave the sim for the page behind it (review-phet F2, 2026-12-31).
export default function SimCard({ sim }: { sim: Sim }) {
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  const closer = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    closer.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    // The page under the sim stays still, and out of reach, while it is open.
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      root?.removeAttribute('inert')
      document.body.style.overflow = overflow
      opener.current?.focus()
    }
  }, [open])
  const name = `${sim.title.zh} ${sim.title.en}`

  return (
    <section className="sim" aria-label="試試看 Try it">
      <h2>試試看 Try it</h2>
      <button type="button" ref={opener} className="poster sim-poster" onClick={() => { hush(); setOpen(true) }} aria-label={`打開互動模擬 Open the simulation: ${name}`}>
        <img src={`${import.meta.env.BASE_URL}phet/${sim.file}.jpg`} alt="" />
        <span className="sim-go" aria-hidden="true">▶ 試試看 Try it</span>
      </button>
      <p className="video-title">{name}</p>
      <p className="video-note">PhET 互動模擬，按下才會載入。A PhET simulation; nothing loads until you tap.</p>
      {open && createPortal(
        <div className="sim-over" role="dialog" aria-modal="true" aria-label={`互動模擬 Simulation: ${name}`}>
          <div className="sim-bar">
            <span>試試看：{sim.title.zh} Try it: {sim.title.en}</span>
            <button type="button" ref={closer} onClick={() => setOpen(false)}>✕ 關閉 Close</button>
          </div>
          {/* On a phone held upright the sim's controls are tiny (review-phet F6); CSS shows this only then. */}
          <p className="sim-turn">📱↻ 把手機轉橫，比較好玩。Turn your phone sideways.</p>
          {/* sandbox: the sim runs in an origin of its own and cannot reach this page (public/_headers says the same). */}
          <iframe src={simUrl(sim, import.meta.env.BASE_URL)} title={name} allow="fullscreen" sandbox="allow-scripts" />
          <p className="sim-credit">{PHET_CREDIT}</p>
        </div>,
        document.body,
      )}
    </section>
  )
}
