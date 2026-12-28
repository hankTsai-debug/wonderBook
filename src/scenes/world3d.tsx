import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { createContext, type MouseEvent as TapEvent, type PointerEvent as FingerEvent, type ReactNode, type RefObject, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Box3, Color, type Group, type Material, type Mesh, type Object3D, type PerspectiveCamera, Shape, Sphere, Vector3 } from 'three'
import { loadLevel } from '../level.ts'
import { say } from '../speech.ts'
import { dotOf } from './worldNames.ts'

// Parts shared by the 3D shelf worlds (the 生活科技 street, the 宇宙 solar system, ...).
// Each thing in a world is a topic: a child taps the thing or its bubble to open the topic.

export type Pins = RefObject<Record<string, HTMLAnchorElement | null>>
export type Spots = RefObject<Record<string, Group | null>>
export type V3 = [number, number, number]

/** A box whose position is its bottom centre, so things stand on the ground. */
export function B({ s, p = [0, 0, 0], c, glow }: { s: V3; p?: V3; c: string; glow?: string }) {
  return (
    <mesh position={[p[0], p[1] + s[1] / 2, p[2]]} castShadow receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={0.75} emissive={glow ?? '#000000'} emissiveIntensity={glow ? 0.6 : 0} />
    </mesh>
  )
}

export function Cyl({ r, h, p, c }: { r: number; h: number; p: V3; c: string }) {
  return (
    <mesh position={[p[0], p[1] + h / 2, p[2]]} castShadow>
      <cylinderGeometry args={[r, r, h, 40]} />
      <meshStandardMaterial color={c} roughness={0.75} />
    </mesh>
  )
}

// How a child sees which things can be tapped, on any screen:
// - a glint: every few seconds a spotlight lights three things, one after another, left to right.
//   The next glint lights three other things, so in time every thing gets a turn. It repeats until the
//   child taps a thing; after that it comes back only when the world has been left alone for a while.
//   It waits while a finger is on the world.
// - a mouse or a pen hovering over a thing makes it glow (a finger has no hover).

const GOLD = new Color('#FFB400')
/** How brightly a thing under the mouse or pen glows. */
export const HOVER_GLOW = 0.55
/** How brightly a thing glows at the top of a glint. */
export const GLINT_GLOW = 0.7

type Glowing = Material & { emissive?: Color; emissiveIntensity?: number; userData: { own?: [Color, number] } }

/** Makes a thing glow gold by amount (0 gives it back its own glow). A lamp keeps its own colour and gets brighter. */
export function glow(g: Object3D | null, amount: number) {
  g?.traverse((o) => {
    const all = (o as Mesh).material as Glowing | Glowing[] | undefined
    for (const m of Array.isArray(all) ? all : all ? [all] : []) {
      if (!m.emissive) continue
      if (amount > 0) {
        // Its own glow is kept when it starts to glow, so a world that changes it (a flash) is not undone for long.
        const [c, i] = m.userData.own ??= [m.emissive.clone(), m.emissiveIntensity ?? 0]
        m.emissive.copy(c).lerp(GOLD, amount / (amount + i))
        m.emissiveIntensity = i + amount
      } else if (m.userData.own) {
        m.emissive.copy(m.userData.own[0])
        m.emissiveIntensity = m.userData.own[1]
        delete m.userData.own
      }
    }
  })
}

/** In a glint each of its things glows this long, one after another; with reduced motion they glow together, slowly, for CALM. */
export const SLOT = 1.2
const CALM = 2.4, PICK = 3, START = 0.2
/** Before the first tap, a glint every EVERY seconds; after it, only once the world is left alone for IDLE seconds. */
export const GLINT_TIMES = { first: 2, every: 8, idle: 20 }

export type Glint = {
  /** How brightly thing id glows now. x: where it is on the screen, from -1 at the left to 1 at the right; NaN when it is off the screen. */
  shine: (id: string, x: number) => number
  /** The things the glint lights in this glint, in order (shown on the canvas as data-glint, for tests). */
  lit: () => string[]
  /** A child tapped a thing. */
  tapped: () => void
  /** A finger (or a mouse button) is on the world, or has let go. */
  touch: (on: boolean) => void
}
const GlintCtx = createContext<Glint | null>(null)

/** The glint's clock, for one world. now is in seconds. */
export function glintClock(world: string, still: boolean, now: () => number, among: () => Set<string> | null = () => null): Glint {
  const key = `glint:${world}`
  let tapped = sessionStorage.getItem(key) === '1'
  const opened = now()
  let last = opened, down = false, wave: number | null = null, waved = -Infinity, turn = 0
  // Where each thing was on the screen when it last asked, and the things this glint lights, in order.
  const where = new Map<string, number>()
  let picks: string[] = []
  const length = () => (still ? CALM : START + picks.length * SLOT)
  const due = () => tapped
    ? Math.max(last + GLINT_TIMES.idle, waved + GLINT_TIMES.every)
    : Math.max(opened + GLINT_TIMES.first, waved + GLINT_TIMES.every, last + 2)
  // Three things spread over the screen: the things on the screen, from left to right, are cut into
  // three runs, and the glint takes one thing from each run. The next glint takes the next one in each
  // run, so every thing has a turn before any thing has a second one.
  const pick = () => {
    const only = among()
    const seen = [...where].filter(([id, x]) => Math.abs(x) <= 1 && (!only || only.has(id))).sort((p, q) => p[1] - q[1]).map(([id]) => id)
    const run = Math.ceil(seen.length / PICK)
    // With ten things the runs are 4, 4 and 2 long, so a glint now and then lights only two.
    picks = run ? [...Array(PICK)].map((_, j) => seen[j * run + (turn % run)]).filter((id): id is string => Boolean(id)) : []
    turn++
  }
  const end = () => { if (wave !== null) waved = wave; wave = null; picks = [] }
  return {
    shine: (id, x) => {
      where.set(id, x)
      const t = now()
      if (down) return 0
      if (wave === null || t - wave > length()) {
        end()
        if (t < due()) return 0
        wave = t
        pick()
      }
      const i = picks.indexOf(id)
      if (i < 0) return 0
      const at = t - wave
      if (still) return GLINT_GLOW * 0.7 * Math.sin((Math.PI * Math.min(at, CALM)) / CALM)
      // Each thing glows for SLOT seconds, in turn: softly up, then down.
      const k = (at - START - i * SLOT) / SLOT
      return k > 0 && k < 1 ? GLINT_GLOW * Math.sin(Math.PI * k) : 0
    },
    lit: () => picks,
    tapped: () => {
      tapped = true
      last = now()
      sessionStorage.setItem(key, '1')
    },
    touch: (on) => {
      down = on
      last = now()
      if (on) end()
    },
  }
}

/** Gives the world's things their glint. Put it inside the Canvas, round the world.
 * among: when given, only these things glint (the zone of the street a child picked). */
export function Glints({ world, still, among = null, children }: { world: string; still: boolean; among?: Set<string> | null; children: ReactNode }) {
  const el = useThree((s) => s.gl.domElement)
  const amongNow = useRef(among)
  useEffect(() => { amongNow.current = among }, [among])
  const glint = useMemo(() => glintClock(world, still, () => performance.now() / 1000, () => amongNow.current), [world, still])
  useEffect(() => {
    const down = () => glint.touch(true)
    const up = () => glint.touch(false)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('pointerleave', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('pointerleave', up)
    }
  }, [el, glint])
  // The things the glint lights just now, on the canvas as data-glint, written only when they change.
  useFrame(() => {
    const lit = glint.lit().join(' ')
    if ((el.dataset.glint ?? '') !== lit) el.dataset.glint = lit
  })
  return <GlintCtx.Provider value={glint}>{children}</GlintCtx.Provider>
}

/**
 * Whether a thing's glow must be written again. Small changes are skipped, but the end of a glow never
 * is: a thing must get its own colour back exactly (a red lamp that kept a little gold lights up amber).
 */
export function glowChanged(was: number, amount: number) {
  return amount === 0 ? was !== 0 : Math.abs(amount - was) >= 0.004
}

/**
 * A thing's own glow: the glint and the hover glow, put on its group each frame. off: the thing
 * glows another way just now (a picked part, the thing a tour visits), so it is left alone.
 * Returns what to call when a pointer comes over it or leaves, and when it is tapped.
 */
export function useGlow(id: string, g: RefObject<Group | null>, live: boolean, off = false) {
  const glint = useContext(GlintCtx)
  const hot = useRef(false)
  // The mouse is on the thing's bubble (set by the thing, see Spot): the thing lights up as if pointed at.
  const pinHot = useRef(false)
  const was = useRef(0)
  const at = useRef(new Vector3())
  useEffect(() => {
    const own = g.current
    return () => glow(own, 0)
  }, [g])
  useFrame(({ camera }) => {
    if (!g.current) return
    if (off) {
      if (was.current) glow(g.current, 0)
      was.current = 0
      return
    }
    let amount = 0
    if (live) {
      // A thing behind the camera is off the screen.
      const p = glint ? g.current.getWorldPosition(at.current).project(camera) : null
      const x = p && p.z < 1 ? p.x : NaN
      amount = Math.max(hot.current || pinHot.current ? HOVER_GLOW : 0, glint?.shine(id, x) ?? 0)
    }
    if (!glowChanged(was.current, amount)) return
    glow(g.current, amount)
    was.current = amount
  })
  return {
    hot,
    pinHot,
    /** Only a mouse or a pen hovers; a finger's "over" comes with its tap and would stay lit. */
    over: (on: boolean, pointer: string) => { hot.current = on && live && pointer !== 'touch' },
    tapped: () => glint?.tapped(),
  }
}

/** One topic's thing. Tapping it opens the topic, when the topic exists. */
/** pin: false for a second, decorative part of a topic (the long pipes); it opens the topic but carries no bubble. */
export function Spot({ id, live, at, spots, pin = true, children }: { id: string; live: boolean; at: V3; spots: Spots; pin?: boolean; children: ReactNode }) {
  const g = useRef<Group>(null)
  const tour = useContext(TourCtx)
  const shine = useGlow(id, g, live, tour?.at === id)
  // The thing's bubble: pointing at the thing lights the bubble, and pointing at the bubble lights the thing.
  const bubble = useRef<HTMLElement | null>(null)
  // A world with no bubbles (the phone tour) is looked at once a second at most, not on every frame.
  const looked = useRef(-Infinity)
  const pinOf = () => {
    if (bubble.current || performance.now() - looked.current < 1000) return bubble.current
    looked.current = performance.now()
    return (bubble.current = document.querySelector<HTMLElement>(`.street-pin[href="#${id}"]`))
  }
  useEffect(() => () => bubble.current?.classList.remove('hot'), [])
  useEffect(() => {
    if (!pin) return
    const all = spots.current
    all[id] = g.current
    return () => { all[id] = null }
  }, [id, spots, pin])
  useFrame(({ clock }, dt) => {
    if (!g.current) return
    // The bubbles are drawn after the world, so the bubble is looked up until it exists.
    shine.pinHot.current = live && pinOf()?.dataset.hover === '1'
    // On a tour, the thing the camera visits gently grows and shrinks, so a child sees which one it is.
    const big = tour?.at === id ? 1.04 + Math.sin(clock.elapsedTime * 4) * 0.04 : shine.hot.current || shine.pinHot.current ? 1.08 : 1
    const s = g.current.scale.x + (big - g.current.scale.x) * Math.min(1, dt * 10)
    g.current.scale.setScalar(s)
  })
  const open = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    // A drag that turns the view is not a tap.
    if (!live || e.delta >= 8) return
    shine.tapped()
    // On a tour, a tap on another thing flies to it; a tap on the thing it visits opens it.
    if (tour && tour.at !== id) tour.go(id)
    else window.location.hash = id
  }
  const over = (on: boolean) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    shine.over(on, e.pointerType)
    pinOf()?.classList.toggle('hot', shine.hot.current)
    document.body.style.cursor = on && live ? 'pointer' : ''
  }
  return (
    <group ref={g} position={at} onClick={open} onPointerOver={over(true)} onPointerOut={over(false)}>
      {children}
    </group>
  )
}

/**
 * Puts each bubble above its thing, then moves a bubble up while it overlaps one below it.
 * Mount it after the world, so things have moved before their bubbles follow.
 * lift: how far above the top of its thing a bubble starts (default 1).
 * anchor: a fixed point in the spot's own space, for long things such as tracks, or a point inside
 * something that turns (the cut in a globe).
 * follow: things that move around; their bubbles follow them every frame and are placed last,
 * so they never push a still bubble. Other bubbles are measured once, so small moving parts
 * (music notes, a hovered thing growing) do not shake them and make them hard to tap.
 * behind: says when a bubble's point is round the back of something (the far side of a globe),
 * from the point and the camera's position; such a bubble hides.
 * fan: bubbles of small things crowded round one point (the Moon and the space station round the
 * Earth) sit at a fixed place on the screen, this many px from their anchor point (x right, y down,
 * to the bubble's arrow), and a thin line joins each bubble to its thing. Only the line follows the
 * thing as it goes round, so the bubble does not jump about and does not cover the thing.
 * named: a zone of the street: only these things show, with their names; the others hide. Empty: the
 * whole street, every thing a dot.
 * ceiling: room kept free at the top of the world, for buttons there.
 * small: bubbles with smaller names.
 * A bubble pushed to another place by its neighbours glides there, so it never jumps.
 */
export function Bubbles({ spots, live, pins, lift = {}, anchor = {}, follow = new Set<string>(), behind, fan = {}, named, ceiling = 0, small }: {
  spots: Spots; live: Set<string>; pins: Pins; lift?: Record<string, number>; anchor?: Record<string, V3>; follow?: Set<string>
  behind?: (at: Vector3, eye: Vector3) => boolean
  fan?: Record<string, [number, number]>; named?: Set<string> | null; ceiling?: number; small?: Set<string>
}) {
  const { camera, size, gl } = useThree()
  // Where each label is drawn, as an offset from the point it belongs to, and whether it is a bubble
  // or a dot: a label moving to another place glides there (see put).
  const glide = useRef<Record<string, { dx: number; dy: number; dot: boolean }>>({})
  // The thin lines from fanned bubbles to their things, in one SVG under the bubbles.
  const lines = useRef<SVGSVGElement | null>(null)
  const fanIds = Object.keys(fan).join(' ')
  useEffect(() => {
    if (!fanIds) return
    const layer = gl.domElement.closest('.street3d')?.querySelector('.street-pins')
    if (!layer) return
    const NS = 'http://www.w3.org/2000/svg'
    const svg = document.createElementNS(NS, 'svg')
    svg.setAttribute('class', 'street-lines')
    svg.setAttribute('aria-hidden', 'true')
    for (const id of fanIds.split(' ')) {
      const g = document.createElementNS(NS, 'g')
      g.dataset.id = id
      g.style.visibility = 'hidden'
      g.append(document.createElementNS(NS, 'line'), document.createElementNS(NS, 'circle'))
      g.lastElementChild!.setAttribute('r', '3')
      svg.append(g)
    }
    layer.prepend(svg)
    lines.current = svg
    return () => { svg.remove(); lines.current = null }
  }, [fanIds, gl])
  const box = useRef(new Box3())
  const anchors = useRef<Record<string, Vector3>>({})
  // The middle of each thing, which a dot keeps clear of.
  const middles = useRef<Record<string, Vector3>>({})
  // Each bubble's own size, kept while it is shown as a dot (a dot measures 44 × 44).
  const sizes = useRef<Record<string, { w: number; h: number }>>({})
  // The top of the hint bar, measured again only when the world changes size.
  const floorAt = useRef({ width: 0, height: 0, floor: 0 })
  // Where each dot was last placed: a tapped dot grows into its full bubble there.
  const dotAt = useRef<Record<string, { x: number; y: number }>>({})
  /** Draws label el for point (ax, ay) at (x, y): a label that was already shown there as the same
   * kind (bubble or dot) glides to its new place; one just shown, or turned into a dot, goes there at once. */
  const put = (id: string, el: HTMLElement, ax: number, ay: number, x: number, y: number, dot: boolean, dt: number) => {
    let at = glide.current[id]
    if (!at || at.dot !== dot || el.style.visibility === 'hidden') at = glide.current[id] = { dx: x - ax, dy: y - ay, dot }
    else {
      const k = Math.min(1, dt * 6)
      at.dx += (x - ax - at.dx) * k
      at.dy += (y - ay - at.dy) * k
      if (Math.abs(x - ax - at.dx) < 0.5) at.dx = x - ax
      if (Math.abs(y - ay - at.dy) < 0.5) at.dy = y - ay
    }
    el.style.visibility = ''
    const where = `translate(${ax + at.dx}px, ${ay + at.dy}px) translate(-50%, ${dot ? '-50%' : '-100%'})`
    if (el.style.transform !== where) el.style.transform = where
    return { x: ax + at.dx, y: ay + at.dy }
  }
  useFrame((_, dt) => {
    for (const id of small ?? []) { const el = pins.current[id]; if (el && !el.classList.contains('small')) el.classList.add('small') }
    // On a phone every thing shows as a dot, so labels never flash between a bubble and a dot as
    // things move. A tapped dot grows into its full name (see BubbleLinks).
    // A phone held sideways is wide but short, so it gets dots too.
    const compact = size.width < 560 || size.height < 420
    const placed: { x: number; y: number; w: number; h: number }[] = []
    const order = Object.entries(spots.current)
      .filter(([id, g]) => g && live.has(id) && pins.current[id])
      .map(([id, g]) => {
        let at = anchors.current[id]
        if (!at || follow.has(id)) {
          if (anchor[id]) middles.current[id] = at = g!.localToWorld(new Vector3(...anchor[id]))
          else {
            box.current.setFromObject(g!)
            middles.current[id] = box.current.getCenter(new Vector3())
            at = middles.current[id].clone()
            at.y = box.current.max.y + (lift[id] ?? 1)
          }
          anchors.current[id] = at
        }
        const p = at.clone().project(camera)
        // A thing off the frame gets an edge dot instead of a half-cut bubble (see below).
        const back = p.z > 1 || Boolean(behind?.(at, camera.position))
        const out = Math.abs(p.x) > 1 || Math.abs(p.y) > 1
        // Which edge the thing is past; none for a thing on the picture whose bubble had no room.
        const side = p.x < -1 ? 'left' : p.x > 1 ? 'right' : p.y > 1 ? 'top' : p.y < -1 ? 'bottom' : ''
        const m = middles.current[id].clone().project(camera)
        // A fanned bubble sits off its point by its own offset, a little closer on a small screen;
        // its line goes to the middle of the thing itself.
        const f = fan[id], k = Math.min(1, Math.max(0.6, size.width / 1150))
        let thing: { x: number; y: number } | undefined
        if (f) {
          const c = box.current.setFromObject(g!).getCenter(new Vector3()).project(camera)
          thing = { x: ((c.x + 1) / 2) * size.width, y: ((1 - c.y) / 2) * size.height }
        }
        const x = ((p.x + 1) / 2) * size.width + (f ? f[0] * k : 0), y = ((1 - p.y) / 2) * size.height + (f ? f[1] * k : 0)
        return { id, x, y, mx: ((m.x + 1) / 2) * size.width, my: ((1 - m.y) / 2) * size.height, off: back || out, back, side, thing }
      })
      // Lowest first; moving things' bubbles go last.
      .sort((a, b) => Number(follow.has(a.id)) - Number(follow.has(b.id)) || b.y - a.y)
    const dots: typeof order = []
    // Bubbles and dots stay above the hint bar at the bottom of the world; on a phone it wraps onto
    // two or three lines, so its real top is measured.
    if (floorAt.current.width !== size.width || floorAt.current.height !== size.height) {
      const first = Object.values(pins.current).find(Boolean)
      const hint = first?.closest('.street3d')?.querySelector<HTMLElement>('.scene-hint')
      floorAt.current = { width: size.width, height: size.height, floor: hint ? hint.offsetTop - 6 : size.height - 44 }
    }
    const floor = floorAt.current.floor
    // A dot shows 30 px wide; its link stays 44 px, a safe size for a small finger. D is the room
    // one dot takes, with a small gap.
    const D = 34, half = D / 2
    // A grown dot is placed first, where its dot was, so the other dots keep clear of it.
    const grown = order.find((o) => pins.current[o.id]!.classList.contains('grown'))
    if (grown?.back) pins.current[grown.id]!.classList.remove('grown')
    else if (grown) {
      const el = pins.current[grown.id]!
      if (el.classList.contains('edge')) el.classList.remove('edge')
      const { w, h } = sizes.current[grown.id] ??= { w: el.offsetWidth, h: el.offsetHeight }
      const at = dotAt.current[grown.id] ?? { x: grown.x, y: grown.y - half }
      const x = Math.min(Math.max(at.x, w / 2 + 4), size.width - w / 2 - 4)
      const y = Math.min(Math.max(at.y + h / 2, h + 4 + ceiling), floor)
      placed.push({ x, y, w, h })
      el.style.visibility = ''
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`
      delete glide.current[grown.id]
    }
    // Where each fanned label was drawn, for its line.
    const drawn: Record<string, { x: number; y: number; h: number; dot: boolean }> = {}
    for (const o of order) {
      const el = pins.current[o.id]!
      if (o === grown) continue
      // A thing outside the zone shown hides, even off the picture, so the zone's own names stand out.
      // An empty set is the whole street, where every thing is a dot (below).
      if (named?.size && !named.has(o.id)) {
        el.style.visibility = 'hidden'
        continue
      }
      if (o.off) {
        if (!o.back) dots.push(o)
        continue
      }
      // On a phone a thing on the picture gets a dot just above it; so does every thing on the whole street.
      if (compact || (named && !named.has(o.id))) {
        dots.push({ ...o, y: o.y - half })
        continue
      }
      // A dot turning back into a bubble is measured as a bubble, not as a dot.
      let measured = sizes.current[o.id]
      if (!measured || !el.classList.contains('edge')) {
        el.classList.remove('edge')
        measured = sizes.current[o.id] = { w: el.offsetWidth, h: el.offsetHeight }
      }
      const { w, h } = measured
      // Keep the whole bubble inside the frame.
      const x = Math.min(Math.max(o.x, w / 2 + 4), size.width - w / 2 - 4)
      const hits = (y: number) => placed.find((q) => Math.abs(x - q.x) < (w + q.w) / 2 + 4 && y > q.y - q.h - 4 && y - h < q.y + 4)
      // Move up past any bubble it would cover; with no room at the top, move down instead.
      let y = Math.max(o.y, h + 4 + ceiling)
      for (let q = hits(y), n = 0; q && n < 12; q = hits(y), n++) y = q.y - q.h - 6
      if (y - h < 4 + ceiling) {
        y = Math.max(o.y, h + 4 + ceiling)
        for (let q = hits(y), n = 0; q && n < 12; q = hits(y), n++) y = q.y + h + 6
      }
      // A bubble pushed down into the hint bar at the bottom becomes a dot.
      if (y > floor) {
        dots.push(o)
        continue
      }
      placed.push({ x, y, w, h })
      if (el.classList.contains('edge')) el.classList.remove('edge')
      drawn[o.id] = { ...put(o.id, el, o.x, o.y, x, y, false, dt), h, dot: false }
      // A fanned bubble below its thing has no arrow: its line goes up from its top instead.
      if (o.thing) { const under = o.thing.y < y - h; if (el.classList.contains('under') !== under) el.classList.toggle('under', under) }
    }
    // A thing off the picture shows as a small dot at the edge on its side, with an arrow to it, so
    // every topic can still be found in the world (a phone shows only part of it). A dot opens its
    // topic, like a bubble. Dots never cover a bubble or each other.
    // Things round the back of something hide: turning the world brings them into view.
    for (const o of order) if (o.back) pins.current[o.id]!.style.visibility = 'hidden'
    // Room above the top dots for their ▲.
    const top = half + 12 + ceiling, bottom = floor - half
    const free = (x: number, y: number) => !placed.some((q) => Math.abs(x - q.x) < (D + q.w) / 2 && y - half < q.y && y + half > q.y - q.h)
    // A dot on the picture sits next to its thing: the nearest place, in rings round the point
    // above the thing, that is inside the picture, clear of other dots and clear of the middle of
    // every thing, so dots do not cover the things themselves. With no such place, it may cover
    // a thing, but never another dot.
    const RING = [...Array(7)].flatMap((_, i) => [...Array(7)].map((_, j) => [i - 3, j - 3]))
      .sort((a, b) => Math.hypot(a[0], a[1] * 1.2) - Math.hypot(b[0], b[1] * 1.2))
    const beside = (o: (typeof order)[number]) => {
      let fallback: { x: number; y: number } | null = null
      for (const [i, j] of RING) {
        const x = o.x + i * D, y = o.y + j * D
        if (x < half + 4 || x > size.width - half - 4 || y < top || y > bottom || !free(x, y)) continue
        if (order.every((t) => t.off || Math.hypot(t.mx - x, t.my - y) > half + 4)) return { x, y }
        fallback ??= { x, y }
      }
      return fallback
    }
    for (const o of dots) {
      const el = pins.current[o.id]!
      // A dot at the left or right hugs that edge, and a full column spills into the next one,
      // further in. A dot above or below the picture tries its own place, then steps sideways.
      let spot: { x: number; y: number } | null = null, column = 0
      if (!o.side) {
        spot = beside(o)
        if (!el.classList.contains('edge')) el.classList.add('edge')
        if (el.dataset.side !== '') el.dataset.side = ''
        if (!spot) { el.style.visibility = 'hidden'; continue }
        drawn[o.id] = { ...put(o.id, el, o.x, o.y, spot.x, spot.y, true, dt), h: D, dot: true }
        dotAt.current[o.id] = spot
        placed.push({ x: spot.x, y: spot.y + half, w: D, h: D })
        continue
      }
      const tries = o.side === 'left' || o.side === 'right' ? [0, 1, 2, 3] : [0, 1, -1, 2, -2, 3, -3, 4, -4]
      for (let k = 0; k < tries.length && !spot; k++) {
        const inset = half + 16 + tries[k] * (D + 8)
        const x = o.side === 'left' ? inset : o.side === 'right' ? size.width - inset
          : Math.min(Math.max(o.x + tries[k] * (D + 8), half + 4), size.width - half - 4)
        const hits = (y: number) => placed.find((q) => Math.abs(x - q.x) < (D + q.w) / 2 + 2 && y - half < q.y + 2 && y + half > q.y - q.h - 2)
        let y = Math.min(Math.max(o.y, top), bottom)
        for (let q = hits(y), n = 0; q && n < 20; q = hits(y), n++) y = q.y + half + 4
        if (y > bottom || hits(y)) {
          y = Math.min(Math.max(o.y, top), bottom)
          for (let q = hits(y), n = 0; q && n < 20; q = hits(y), n++) y = q.y - q.h - half - 4
        }
        if (y >= top && y <= bottom && !hits(y)) { spot = { x, y }; column = tries[k] }
      }
      if (!el.classList.contains('edge')) el.classList.add('edge')
      // Only the dot nearest the edge shows its arrow: a dot further in would have its arrow
      // covered by the dot outside it.
      const side = (o.side === 'left' || o.side === 'right') && column > 0 ? '' : o.side
      if (el.dataset.side !== side) el.dataset.side = side
      if (!spot) { el.style.visibility = 'hidden'; continue }
      put(o.id, el, o.x, o.y, spot.x, spot.y, true, dt)
      dotAt.current[o.id] = spot
      // A dot is placed like a bubble whose bottom is its own bottom edge.
      placed.push({ x: spot.x, y: spot.y + half, w: D, h: D })
    }
    // Each fanned label's line, from its arrow (or a dot's middle) to the middle of its thing.
    for (const g of lines.current?.children ?? []) {
      const id = (g as SVGGElement).dataset.id!, o = order.find((t) => t.id === id), at = drawn[id]
      const show = Boolean(o?.thing && at && !o.off)
      if ((g as SVGGElement).style.visibility !== (show ? '' : 'hidden')) (g as SVGGElement).style.visibility = show ? '' : 'hidden'
      if (!show) continue
      const [line, dot] = g.children
      // From a dot's middle; from a bubble's arrow, or from its top when the thing is above it.
      const from = { x: at.x, y: at.dot ? at.y : o!.thing!.y < at.y - at.h ? at.y - at.h : at.y + 9 }
      line.setAttribute('x1', `${from.x}`)
      line.setAttribute('y1', `${from.y}`)
      line.setAttribute('x2', `${o!.thing!.x}`)
      line.setAttribute('y2', `${o!.thing!.y}`)
      dot.setAttribute('cx', `${o!.thing!.x}`)
      dot.setAttribute('cy', `${o!.thing!.y}`)
    }
  })
  return null
}

/** The bubbles themselves: plain links over the canvas, so they work with a keyboard too. */
export function BubbleLinks({ live, pins, names }: { live: Set<string>; pins: Pins; names: Record<string, [string, string]> }) {
  const shrinkLater = useRef(0)
  // A grown dot shrinks back on a tap anywhere else, or after 4 seconds.
  useEffect(() => {
    const all = pins.current
    const shrink = (e: PointerEvent) => {
      for (const a of Object.values(all)) if (a?.classList.contains('grown') && !a.contains(e.target as Node)) a.classList.remove('grown')
    }
    document.addEventListener('pointerdown', shrink, true)
    return () => { document.removeEventListener('pointerdown', shrink, true); clearTimeout(shrinkLater.current) }
  }, [pins])
  // The first tap on a dot grows it into its full name; a tap on the full name opens the topic.
  // A keyboard or screen reader "click" (detail 0) opens at once: it already reads the full name.
  const tap = (e: TapEvent<HTMLAnchorElement>) => {
    const a = e.currentTarget
    if (!a.classList.contains('edge') || e.detail === 0) return
    e.preventDefault()
    for (const p of Object.values(pins.current)) p?.classList.remove('grown')
    a.classList.add('grown')
    // A child who can't read yet hears the name too: the same short name the bubble shows.
    const name = names[a.getAttribute('href')!.slice(1)]
    if (name && loadLevel() === 'little') say([{ text: name[0], lang: 'zh' }, { text: name[1], lang: 'en' }])
    clearTimeout(shrinkLater.current)
    shrinkLater.current = window.setTimeout(() => a.classList.remove('grown'), 4000)
  }
  // A mouse or pen on a bubble lights its thing (see Spot). A finger has no hover.
  const point = (on: boolean) => (e: FingerEvent<HTMLAnchorElement>) => {
    if (on && e.pointerType !== 'touch') e.currentTarget.dataset.hover = '1'
    else delete e.currentTarget.dataset.hover
  }
  // data-dot is the one character a dot shows (see worldNames.ts).
  return (
    <div className="street-pins">
      {[...live].map((id) => (
        <a key={id} ref={(a) => { pins.current[id] = a }} className="street-pin" href={`#${id}`} data-dot={dotOf(id, names[id][0])} onClick={tap} style={{ visibility: 'hidden' }}
          onPointerEnter={point(true)} onPointerLeave={point(false)}>
          {names[id][0]}<small>{names[id][1]}</small>
        </a>
      ))}
    </div>
  )
}

/**
 * Stops a world's moving things while a mouse is over it, or a finger is on it and for a few
 * seconds after, so a small child can tap a moving thing or its bubble. Spread `props` on the
 * world's outer element and read `held.current` in useFrame.
 */
export function useHold() {
  const held = useRef(false)
  const letGo = useRef(0)
  useEffect(() => () => clearTimeout(letGo.current), [])
  const hold = (on: boolean, wait = 0) => {
    clearTimeout(letGo.current)
    if (on) held.current = true
    else letGo.current = window.setTimeout(() => { held.current = false }, wait)
  }
  const props = {
    onPointerEnter: (e: { pointerType: string }) => { if (e.pointerType === 'mouse') hold(true) },
    onPointerLeave: (e: { pointerType: string }) => { if (e.pointerType === 'mouse') hold(false) },
    onPointerDown: () => hold(true),
    onPointerUp: (e: { pointerType: string }) => { if (e.pointerType !== 'mouse') hold(false, 6000) },
  }
  return { held, props }
}

// Body parts the animal worlds share.

/** A ball stretched into an egg shape, for bodies and heads. */
export function Egg({ s, p = [0, 0, 0], c, r = [0, 0, 0] }: { s: V3; p?: V3; c: string; r?: V3 }) {
  return (
    <mesh position={p} scale={s} rotation={r} castShadow>
      <sphereGeometry args={[1, 40, 28]} />
      <meshStandardMaterial color={c} roughness={0.85} />
    </mesh>
  )
}

/** A rod: a cylinder from its middle, tipped by rz (and ry). */
export function Rod({ p, h, r, c, rz = 0, ry = 0, r2 = r }: { p: V3; h: number; r: number; c: string; rz?: number; ry?: number; r2?: number }) {
  return (
    <mesh position={p} rotation={[0, ry, rz]} castShadow>
      <cylinderGeometry args={[r, r2, h, 20]} />
      <meshStandardMaterial color={c} roughness={0.85} />
    </mesh>
  )
}

/** A pointed thing (horn, tooth, claw, toe): a cone whose tip points along rz from straight up. */
export function Point({ p, h, r, c, rz = 0, rx = 0, ry = 0 }: { p: V3; h: number; r: number; c: string; rz?: number; rx?: number; ry?: number }) {
  return (
    <mesh position={p} rotation={[rx, ry, rz]} castShadow>
      <coneGeometry args={[r, h, 16]} />
      <meshStandardMaterial color={c} roughness={0.7} />
    </mesh>
  )
}

/** An eye: a white ball with a dark pupil looking out to the side. */
export function Eye({ p, r, side }: { p: V3; r: number; side: number }) {
  return (
    <group position={p}>
      <mesh><sphereGeometry args={[r, 20, 16]} /><meshStandardMaterial color="#FFF8E7" roughness={0.3} /></mesh>
      <mesh position={[r * 0.25, r * 0.05, side * r * 0.7]}><sphereGeometry args={[r * 0.55, 16, 12]} /><meshStandardMaterial color="#1B2238" roughness={0.2} /></mesh>
    </group>
  )
}

/** The little white shine in an eye, which makes it look alive. */
export function Shine({ p, r }: { p: V3; r: number }) {
  return <mesh position={p}><sphereGeometry args={[r, 12, 8]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
}

/** A fern frond: a long leaf with toothed edges, like a comb. */
export const FROND = (() => {
  const f = new Shape()
  f.moveTo(0, 0)
  const n = 9, L = 2.4
  for (let i = 1; i <= n; i++) {
    const x = (i / n) * L, w = 0.32 * Math.sin((i / n) * Math.PI * 0.9 + 0.2)
    f.lineTo(x - L / n / 2, w * 0.45)
    f.lineTo(x, w)
  }
  for (let i = n; i >= 1; i--) {
    const x = (i / n) * L, w = 0.32 * Math.sin((i / n) * Math.PI * 0.9 + 0.2)
    f.lineTo(x, -w)
    f.lineTo(x - L / n / 2, -w * 0.45)
  }
  return f
})()


// The tour: how a phone shows a 3D world. One finger swipe (or the ‹ › buttons) flies the camera
// to the next thing, and a big button under the world opens it. There is no turning, no
// two-finger sliding and no small dots, which a small child's finger cannot work on a phone.

/** A phone, held either way: the screens that get the tour instead of the free world. */
export const PHONE = '(max-width: 600px), (max-height: 500px)'

export function usePhone() {
  const [on, set] = useState(() => matchMedia(PHONE).matches)
  useEffect(() => {
    const m = matchMedia(PHONE)
    const turn = () => set(m.matches)
    m.addEventListener('change', turn)
    return () => m.removeEventListener('change', turn)
  }, [])
  return on
}

export type Tour = { at: string; go: (id: string) => void }
/** The tour, for the things in a world. Provide it inside the Canvas. */
export const TourCtx = createContext<Tour | null>(null)

/**
 * The tour's state for one world: the thing the camera visits (kept for the visit, so a child who
 * opens a topic and comes back is at the same thing) and the order of the things, left to right.
 */
export function useTour(world: string, ids: string[]) {
  const key = `tour:${world}`
  const [order, setOrder] = useState<string[]>([])
  const [at, setAt] = useState(() => sessionStorage.getItem(key) ?? '')
  const list = order.length ? order : ids
  const here = list.includes(at) ? at : list[0] ?? ''
  const go = (id: string) => { setAt(id); sessionStorage.setItem(key, id) }
  const step = (k: number) => go(list[(list.indexOf(here) + k + list.length) % list.length])
  // ready: the things' left-to-right order is known (TourCamera tells it once every thing is in place).
  return { at: here, order: list, setOrder, go, step, ready: order.length > 0 }
}

/**
 * A point and a radius for the camera to look at, for a thing whose whole box would be too big
 * (long tracks). The point is in the spot's own space, or in the space of a named part to ride along with (a train).
 */
export type Focus = Record<string, [V3, number, string?]>

const where = (g: Group, f?: [V3, number, string?]): [Vector3, number] => {
  if (f) return [(f[2] && g.getObjectByName(f[2]) || g).localToWorld(new Vector3(...f[0])), f[1]]
  const b = new Box3().setFromObject(g)
  return [b.getCenter(new Vector3()), b.getBoundingSphere(new Sphere()).radius]
}

/**
 * Flies the camera to the thing the tour visits, so it fills the picture, and follows it if it moves.
 * Use it in place of OrbitControls. Things under the ground are seen from the front, through the cut.
 * Once all things are in place, it gives their order, left to right.
 */
export function TourCamera({ spots, ids, at, focus = {}, still, onOrder }: {
  spots: Spots; ids: string[]; at: string; focus?: Focus; still: boolean; onOrder: (ids: string[]) => void
}) {
  const { camera } = useThree()
  const aim = useRef<Vector3 | null>(null)
  const told = useRef(false)
  const size = useRef({ id: '', r: 1 })
  const last = useRef(new Vector3())
  useFrame((_, dt) => {
    const all = spots.current
    if (!told.current && ids.every((id) => all[id])) {
      told.current = true
      // A thing's place in the order is where it stands, not where its train is just now.
      const x = (id: string) => where(all[id]!, focus[id] && [focus[id][0], focus[id][1]])[0].x
      onOrder([...ids].sort((a, b) => x(a) - x(b)))
    }
    const g = all[at]
    if (!g) return
    const [c, r] = where(g, focus[at])
    // The radius is measured once a visit, so moving parts do not make the camera shake.
    const same = size.current.id === at
    if (!same) size.current = { id: at, r }
    const cam = camera as PerspectiveCamera
    const v = (cam.fov * Math.PI) / 180, h = 2 * Math.atan(Math.tan(v / 2) * cam.aspect)
    const d = Math.max(7, (size.current.r * 1.15) / Math.sin(Math.min(v, h) / 2))
    const dir = c.y < -1 ? new Vector3(0, 0.2, 1) : new Vector3(0, 0.55, 0.84)
    const to = c.clone().add(dir.normalize().multiplyScalar(d))
    // A train that goes round to the start of the street again is met there, not chased back.
    const jump = same && last.current.distanceTo(c) > 30
    last.current.copy(c)
    const k = still || !aim.current || jump ? 1 : 1 - Math.exp(-dt * 3)
    aim.current ??= c.clone()
    cam.position.lerp(to, k)
    aim.current.lerp(c, k)
    cam.lookAt(aim.current)
  })
  return null
}

/**
 * Turns a one-finger swipe across the world into the next or the previous thing. Spread the
 * result on the world's outer element. A swipe up or down still scrolls the page.
 */
export function useSwipe(step: (k: number) => void) {
  const down = useRef<{ x: number; y: number } | null>(null)
  return {
    onPointerDown: (e: FingerEvent) => { if (e.isPrimary) down.current = { x: e.clientX, y: e.clientY } },
    onPointerUp: (e: FingerEvent) => {
      const d = down.current
      down.current = null
      if (!d) return
      const dx = e.clientX - d.x, dy = e.clientY - d.y
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1)
    },
    onPointerCancel: () => { down.current = null },
  }
}

/** The ‹ › buttons on the sides of the world. */
export function TourSteps({ step }: { step: (k: number) => void }) {
  return (
    <>
      <button type="button" className="tour-step prev" onClick={() => step(-1)} aria-label="上一個 Previous">‹</button>
      <button type="button" className="tour-step next" onClick={() => step(1)} aria-label="下一個 Next">›</button>
    </>
  )
}

/** The card under the world: the name of the thing the camera visits, and a big button that opens it. */
export function TourCard({ at, order, names, ready = true }: { at: string; order: string[]; names: Record<string, readonly [string, string]>; ready?: boolean }) {
  const n = names[at]
  if (!n) return null
  return (
    <div className="tour-card" aria-live="polite" data-ready={ready ? '1' : undefined}>
      <div className="tour-name"><b>{n[0]}</b><span>{n[1]} · {order.indexOf(at) + 1} / {order.length}</span></div>
      <a className="tour-open" href={`#${at}`}>打開 Open ›</a>
    </div>
  )
}
