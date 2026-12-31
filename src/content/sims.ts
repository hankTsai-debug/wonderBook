// PhET simulations on five physics topics (Hank, 2026-12-30: option C of the 2026-12-29 proposal in
// docs/research). Each is our own copy of PhET's last build under CC BY 4.0 (PhET's later builds are
// CC BY-NC), in public/phet/. It loads only after a tap, in Chinese, with PhET's analytics and update
// check off (yotta=false) and no links out of the sim (allowLinks=false): it contacts no other server.
// Shown at 中 and 大 (ages 7–12). PhET's rules: keep the PhET logo visible and unchanged, and show the
// credit line below next to the sim. Do not use the PhET name or logo to promote the app.

export type Sim = {
  /** The file in public/phet/, without .html; a picture with the same name and .jpg is its poster. */
  file: string
  title: { zh: string; en: string }
  /** Which of the sim's screens to open (1-based; PhET's own query parameter). */
  screen: number
  /** Show only that screen, for a sim whose other screens are about something else. */
  onlyScreen?: boolean
}

export const SIMS: Record<string, Sim> = {
  magnets: { file: 'magnet-and-compass-1.0.5', title: { zh: '磁鐵與羅盤', en: 'Magnet and Compass' }, screen: 1 },
  sound: { file: 'waves-intro-1.1.21', title: { zh: '波的介紹：聲音', en: 'Waves Intro: Sound' }, screen: 2, onlyScreen: true },
  'float-sink': { file: 'density-1.2.8', title: { zh: '密度', en: 'Density' }, screen: 1 },
  electricity: { file: 'balloons-and-static-electricity-1.5.21', title: { zh: '氣球和靜電', en: 'Balloons and Static Electricity' }, screen: 1 },
  'simple-machines': { file: 'balancing-act-1.3.5', title: { zh: '平衡動作', en: 'Balancing Act' }, screen: 1 },
}

/** PhET's required credit for these builds, word for word (phet.colorado.edu/en/licensing/html). */
export const PHET_CREDIT = 'Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY 4.0 (https://phet.colorado.edu).'

/** The sim's address: Chinese, no analytics or update check, no links out, straight into its screen. */
export function simUrl(sim: Sim, base = '/'): string {
  const screens = sim.onlyScreen ? `screens=${sim.screen}` : `initialScreen=${sim.screen}`
  return `${base}phet/${sim.file}.html?locale=zh_TW&yotta=false&allowLinks=false&${screens}`
}
