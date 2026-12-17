import { LEVELS, LEVEL_NAMES, type Level } from './content/index.ts'

export default function LevelPicker({ level, onPick, compact = false }: { level: Level; onPick: (l: Level) => void; compact?: boolean }) {
  return (
    <div className={compact ? 'levels compact' : 'levels'} role="group" aria-label="我幾歲？ How old am I?">
      {!compact && <p className="levels-title">我幾歲？ How old am I?</p>}
      <div className="levels-row">
        {LEVELS.map((l) => (
          <button key={l} type="button" aria-pressed={level === l} onClick={() => onPick(l)}>
            <span className="lv-name">{LEVEL_NAMES[l].zh} {LEVEL_NAMES[l].en}</span>
            <span className="lv-ages">{LEVEL_NAMES[l].ages} 歲</span>
          </button>
        ))}
      </div>
    </div>
  )
}
