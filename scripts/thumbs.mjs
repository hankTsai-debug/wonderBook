#!/usr/bin/env node
// Takes a still picture of every topic's scene, every page of cards and every shelf's 3D world, for the tiles on the
// home and shelf pages (a child who can't read yet finds a topic by its picture). Run it after a
// scene changes. It needs a dev server and Chrome, and macOS `sips` to shrink the pictures:
//
//   npx vite --port 5371 --strictPort &   then   node scripts/thumbs.mjs [ids…]
//
// Pictures go to public/thumb/<id>.jpg, 360 px wide. Reduced motion is on, so scenes stand still.

import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'thumb')
const base = process.env.BASE ?? 'http://localhost:5371/'
mkdirSync(out, { recursive: true })

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 760, height: 900 }, reducedMotion: 'reduce' })
await page.addInitScript(() => localStorage.setItem('wonder-book.level', 'middle'))
const errors = []
page.on('pageerror', (e) => errors.push(e.message))

// The shelves and their topics, read from the home and shelf pages themselves.
await page.goto(base)
const shelves = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href').slice(1)))
const only = process.argv.slice(2)
async function shoot(id, locator, wait) {
  if (only.length && !only.includes(id)) return
  await locator.waitFor({ timeout: 30_000 })
  await page.waitForTimeout(wait)
  const png = join(out, `${id}.png`)
  // The world's name bubbles are too small to read on a tile, so they are left out.
  await page.addStyleTag({ content: '.street-pins { visibility: hidden !important; }' })
  await locator.screenshot({ path: png, animations: 'disabled' })
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '62', '--resampleWidth', '360', png, '--out', join(out, `${id}.jpg`)], { stdio: 'ignore' })
  rmSync(png)
  console.log(id)
}
for (const shelf of shelves) {
  await page.goto(`${base}#${shelf}`)
  const topics = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href').slice(1)))
  // A shelf's own picture is its 3D world, once the hand that shows how to use it has gone.
  const world = page.locator('.street3d')
  if (await world.waitFor({ timeout: 20_000 }).then(() => true, () => false)) await shoot(shelf, world, 5000)
  else console.warn(`${shelf}: no 3D world, so no shelf picture`)
  // A topic page can list topics inside it (太空站裡面): those are not on the shelf, so they are
  // found here and shot too.
  for (let i = 0; i < topics.length; i++) {
    const t = topics[i]
    await page.goto(`${base}#${t}`)
    await shoot(t, page.locator('.stage'), 900)
    await page.locator('.stage').waitFor({ timeout: 30_000 })
    const inside = await page.locator('nav.inside a.tile').evaluateAll((as) => as.map((a) => a.getAttribute('href').slice(1)))
    for (const id of inside) if (!topics.includes(id)) topics.push(id)
  }
  // A page of picture cards (魚缸裡的朋友) shows its banner on its tile.
  await page.goto(`${base}#${shelf}`)
  const cardPages = await page.locator('nav.card-pages a.tile').evaluateAll((as) => as.map((a) => a.getAttribute('href').slice(1)))
  for (const id of cardPages) {
    await page.goto(`${base}#${id}`)
    await shoot(id, page.locator('.cards-stage'), 900)
  }
}
await browser.close()
if (errors.length) {
  console.error('Page errors:', errors)
  process.exit(1)
}
