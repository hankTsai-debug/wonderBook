import type { ComponentType } from 'react'

export type SceneProps = {
  /** The part of the scene the current fact is about. */
  focus: string
}

export type Scene = {
  /** The flat scene: SVG animated with Motion. */
  flat: ComponentType<SceneProps>
  /** Optional 3D scene. Load it with React.lazy, so three.js downloads only when a child picks 3D. */
  deep?: ComponentType<SceneProps>
  /** Every `focus` value the scene can highlight. Each fact's `focus` must be one of these. */
  focus: readonly string[]
  /** What the scene shows, for screen readers, in Chinese and English. */
  label: string
}
