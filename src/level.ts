import { LEVELS, type Level } from './content/index.ts'

// The child's reading level, remembered in this browser. Before anyone picks, the home page asks (see Welcome in App.tsx); a
// page opened from a link uses 中 (7–9) until then.

const KEY = 'wonder-book.level'
export const DEFAULT_LEVEL: Level = 'middle'

export function loadLevel(): Level {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(KEY)
  } catch {
    // Storage can be blocked (private browsing). The level then lasts only for this visit.
  }
  return (LEVELS as readonly string[]).includes(saved ?? '') ? (saved as Level) : DEFAULT_LEVEL
}

/** True once someone has picked a level in this browser; until then the first visit asks. */
export function hasLevel(): boolean {
  try {
    return (LEVELS as readonly string[]).includes(localStorage.getItem(KEY) ?? '')
  } catch {
    return false
  }
}

export function saveLevel(level: Level) {
  try {
    localStorage.setItem(KEY, level)
  } catch {
    // See loadLevel: without storage the choice is kept in memory only.
  }
}
