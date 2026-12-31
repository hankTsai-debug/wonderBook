import { expect, type Page, test } from '@playwright/test'
import { type CategoryId, TOPICS, topicsIn, topicsInside } from '../src/content/index.ts'
import { TOURS } from '../src/scenes/worldNames.ts'

test('a child opens Space, steps through facts, switches to 3D and answers the quiz', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto('/')
  // The first visit asks the child's age.
  await page.getByRole('button', { name: /中 Middle/ }).click()
  await page.getByRole('link', { name: /宇宙/ }).click()
  await page.getByRole('link', { name: /太陽和行星/ }).click()
  await expect(page.getByRole('heading', { name: /太陽和行星/ })).toBeVisible()
  await expect(page.getByText('130 萬個地球')).toBeVisible()

  await page.getByRole('button', { name: /下一個/ }).click()
  await expect(page.getByText(/365 天/)).toBeVisible()

  await page.getByRole('button', { name: '3D' }).click()
  await expect(page.locator('.scene3d canvas')).toBeVisible({ timeout: 20_000 })

  await page.getByRole('button', { name: /一年/ }).click()
  await expect(page.getByRole('status')).toHaveText(/答對了/)

  await page.getByRole('link', { name: /← 宇宙/ }).click()
  await expect(page.getByRole('heading', { name: /宇宙/ })).toBeVisible()
  expect(errors).toEqual([])
})

test('a child picks 小小 once, and the app remembers it', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: /小小 Little/ })).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/#solar-system')
  await expect(page.getByText('太陽比地球大很多很多。')).toBeVisible()
  await page.getByRole('button', { name: /大 Big/ }).click()
  await expect(page.getByText(/33 萬個地球/)).toBeVisible()
})

test('the first visit asks the child\'s age once, with a picture for each level, and remembers the answer', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /你幾歲？/ })).toBeVisible()
  await expect(page.locator('nav.tiles')).toHaveCount(0)
  await expect(page.locator('.ask-row button svg')).toHaveCount(3)
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await expect(page.locator('nav.tiles a')).toHaveCount(12) // 廚房 and 蓋房子 are the 10th and 11th shelves (2026-12-27); 植物 the 12th (2026-12-29)
  await page.reload()
  await expect(page.getByRole('heading', { name: /你幾歲？/ })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /小小 Little/ })).toHaveAttribute('aria-pressed', 'true')
})

test('every topic page opens and shows its scene without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await page.getByRole('button', { name: /中 Middle/ }).click()
  const categories = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
  expect(categories.length).toBe(12)
  for (const c of categories) {
    await page.goto(`/${c}`)
    const topics = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
    // The page shows exactly the topics in src/content (the unit test checks the planned count per category).
    expect(topics, String(c)).toEqual(topicsIn(c!.slice(1) as CategoryId).map((t) => `#${t.id}`))
    // A topic page lists the topics inside it (太空站裡面); those open from there, so they are visited too.
    for (let i = 0; i < topics.length; i++) {
      const t = topics[i]!
      await page.goto(`/${t}`)
      await expect(page.locator('.stage svg.scene'), String(t)).toBeVisible()
      const inside = await page.locator('nav.inside a.tile').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
      expect(inside, String(t)).toEqual(topicsInside(t.slice(1)).map((x) => `#${x.id}`))
      topics.push(...inside)
      for (let i = 0; i < 2; i++) await page.getByRole('button', { name: /下一個 Next/ }).click()
    }
  }
  expect(errors).toEqual([])
})

test('topics inside the space station show on its page, not on the 宇宙 shelf or in its world; their back link goes to the station', async ({ page }) => {
  // 2026-12-27: 保持乾淨 and 在太空寫字 joined the station (7 inside).
  const inside = ['space-food', 'space-sleep', 'space-toilet', 'space-exercise', 'spacesuit', 'space-clean', 'space-writing']
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/#space')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await expect(page.locator('nav.tiles .tile[href="#space-station"]')).toHaveCount(1)
  await expect(page.locator('.street-pin[href="#space-station"]')).toHaveCount(1)
  for (const id of inside) {
    await expect(page.locator(`nav.tiles .tile[href="#${id}"]`), id).toHaveCount(0)
    await expect(page.locator(`.street-pin[href="#${id}"]`), id).toHaveCount(0)
  }
  await page.goto('/#space-station')
  const row = page.getByRole('navigation', { name: /太空站裡面 Inside the space station/ })
  await expect(row.locator('.tile')).toHaveCount(inside.length)
  expect(await row.locator('.tile').evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(inside.map((id) => `#${id}`))
  // Each tile has its picture, its short name, and at 小小 a speaker.
  for (const img of await row.locator('img').all()) await img.scrollIntoViewIfNeeded()
  await expect.poll(() => row.locator('img').evaluateAll((imgs) => imgs.every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))).toBe(true)
  await expect(row.locator('.tile[href="#spacesuit"] .zh')).toHaveText('太空衣')
  await expect(row.locator('.tile-say')).toHaveCount(inside.length)
  await row.locator('.tile[href="#space-sleep"]').click()
  await expect(page.getByRole('heading', { name: /在太空睡覺/ })).toBeVisible()
  // Back goes to the station, not to the shelf; the next topic is the next one inside the station.
  const back = page.locator('.topic-bar .back')
  await expect(back).toHaveAttribute('href', '#space-station')
  await expect(back).toHaveText(/太空站 Space station/)
  await expect(page.locator('.next-topic')).toHaveAttribute('href', '#space-toilet')
  await page.goto('/#spacesuit')
  await expect(page.locator('.next-topic')).toHaveAttribute('href', '#space-clean')
  await page.goto('/#space-writing')
  await expect(page.locator('.next-topic')).toHaveAttribute('href', '#space-food')
  await back.click()
  await expect(page.getByRole('heading', { name: /國際太空站/ })).toBeVisible()
  // A topic with nothing inside shows no such row; every topic inside another is found from its parent.
  await page.goto('/#stars')
  await expect(page.locator('nav.inside')).toHaveCount(0)
  expect(TOPICS.filter((t) => t.inside).map((t) => t.id).sort()).toEqual([...inside, 'mars-rover', 'reusable-rocket', 'sound-on-mars', 'beam-bridge', 'arch-bridge', 'suspension-bridge', 'cable-stayed-bridge', 'truss-bridge', 'cantilever-bridge', 'movable-bridge'].sort())
})

test('火星車 sits inside 火星, and the rockets that come back inside 火箭, each under its own heading', async ({ page }) => {
  // Hank, 2026-12-27. "Inside the mars" would be wrong, so these parents name their rows themselves.
  // 火星上的聲音 moved from 物理 into 火星 the same day; it is no longer on the 物理 shelf.
  for (const [parent, children, heading, back] of [
    ['mars', ['mars-rover', 'sound-on-mars'], /在火星上 On Mars/, /火星 Mars/],
    ['rocket', ['reusable-rocket'], /更多火箭 More about rockets/, /火箭 Rocket/],
    // Hank, 2026-12-27: seven kinds of bridges inside 橋.
    ['bridge', ['beam-bridge', 'arch-bridge', 'suspension-bridge', 'cable-stayed-bridge', 'truss-bridge', 'cantilever-bridge', 'movable-bridge'], /各種各樣的橋 Kinds of bridges/, /橋 Bridge/],
  ] as const) {
    await page.goto(`/#${parent}`)
    const row = page.getByRole('navigation', { name: heading })
    expect(await row.locator('.tile').evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(children.map((id) => `#${id}`))
    await row.locator('.tile').first().click()
    await expect(page.locator('.topic-bar .back')).toHaveAttribute('href', `#${parent}`)
    await expect(page.locator('.topic-bar .back')).toHaveText(back)
    await expect(page.locator('svg.scene').first()).toBeVisible()
  }
  await page.goto('/#physics')
  await expect(page.locator('nav.tiles .tile[href="#sound"]')).toHaveCount(1)
  await expect(page.locator('nav.tiles .tile[href="#sound-on-mars"]')).toHaveCount(0)
  await expect(page.locator('.street-pin[href="#sound-on-mars"]')).toHaveCount(0)
})

test('植物 is a shelf of its own, with a 3D garden where every plant topic has its bubble', async ({ page }) => {
  // Hank, 2026-12-29: a new 植物 shelf from the top-10 list, in a garden with My Little Places' look.
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await expect(page.locator('nav.tiles a[href="#plants"]')).toContainText('植物')
  await page.goto('/#plants')
  await expect(page.locator('.world-plants canvas')).toBeVisible({ timeout: 20_000 })
  const ids = topicsIn('plants').map((t) => t.id)
  expect(ids).toHaveLength(8)
  for (const id of ids) {
    await expect(page.locator(`nav.tiles .tile[href="#${id}"]`), id).toHaveCount(1)
    await expect(page.locator(`.street-pin[href="#${id}"]`), id).toHaveCount(1)
  }
  await page.locator('.street-pin[href="#tree-rings"]').click()
  await expect(page.locator('.topic-bar .back')).toHaveAttribute('href', '#plants')
})

test('廚房 is a shelf of its own: 冰箱 and 微波爐 live there, and the street keeps them only as props', async ({ page }) => {
  // Hank, 2026-12-27: a new 廚房 shelf with a 3D kitchen; 冰箱 and 微波爐 moved from 生活科技.
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await expect(page.locator('nav.tiles a[href="#kitchen"]')).toContainText('廚房')
  await page.goto('/#kitchen')
  await expect(page.locator('.world-kitchen canvas')).toBeVisible({ timeout: 20_000 })
  for (const id of topicsIn('kitchen').map((t) => t.id)) {
    await expect(page.locator(`nav.tiles .tile[href="#${id}"]`), id).toHaveCount(1)
    await expect(page.locator(`.street-pin[href="#${id}"]`), id).toHaveCount(1)
  }
  await page.locator('.street-pin[href="#fridge"]').click()
  await expect(page.locator('.topic-bar .back')).toHaveAttribute('href', '#kitchen')
  await page.goto('/#tech')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  for (const id of ['fridge', 'microwave']) {
    await expect(page.locator(`nav.tiles .tile[href="#${id}"]`), id).toHaveCount(0)
    await expect(page.locator(`.street-pin[href="#${id}"]`), id).toHaveCount(0)
  }
})

test('a video loads nothing from YouTube until a child taps play', async ({ page }) => {
  const youtube: string[] = []
  page.on('request', (r) => { if (/youtube|ytimg|googlevideo/.test(r.url())) youtube.push(r.url()) })
  await page.goto('/#blue-whale')
  await expect(page.getByRole('heading', { name: /看影片/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /中文/ })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('.video-title')).toHaveText(/Blue Whales/)
  expect(youtube).toEqual([])

  await page.getByRole('button', { name: /播放 Play/ }).click()
  await expect(page.locator('.player iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/GSmBYqmz4Y4/)
})

/** Puts the mouse on a corner of the 3D world, where no bubble sits. */
async function mouseOnWorld(page: Page) {
  const r = (await page.locator('.street3d').boundingBox())!
  await page.mouse.move(r.x + 8, r.y + 8)
}

/**
 * Opens a topic from its label in a 3D world. A dot (every label on a phone) first grows into the
 * full name and stays on the shelf page; the second tap opens the topic.
 */
async function openFromWorld(page: Page, id: string) {
  const pin = page.locator(`.street-pin[href="#${id}"]`)
  if (await pin.evaluate((a) => a.classList.contains('edge'))) {
    const shelf = new URL(page.url()).hash
    await pin.click({ timeout: 5000 })
    await expect(pin).toHaveClass(/grown/)
    await expect(pin).not.toHaveClass(/edge/)
    expect(new URL(page.url()).hash).toBe(shelf)
  }
  await pin.click({ timeout: 5000 })
}

test('the 生活科技 shelf opens on a 3D street, and a bubble opens its topic', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  // Bubbles are for bigger screens; a phone gets the tour (tested below).
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/#tech')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  // One bubble for each topic on the shelf, and the tile list stays under the street.
  const ids = topicsIn('tech').map((t) => `#${t.id}`)
  await expect(page.locator('.street-pin')).toHaveCount(ids.length)
  expect(await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(ids)
  await expect(page.locator('.street-pin[href="#elevator"]')).toBeVisible()
  await openFromWorld(page, 'elevator')
  await expect(page.getByRole('heading', { name: /電梯怎麼上上下下/ })).toBeVisible()
  expect(errors).toEqual([])
})

/** How gold a part of the screen looks: red and green above blue, on average over its pixels. */
async function goldIn(page: Page, clip: { x: number; y: number; width: number; height: number }) {
  const png = (await page.screenshot({ clip })).toString('base64')
  return page.evaluate(async (src) => {
    const img = new Image()
    img.src = `data:image/png;base64,${src}`
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const g = c.getContext('2d')!
    g.drawImage(img, 0, 0)
    const d = g.getImageData(0, 0, c.width, c.height).data
    let sum = 0
    for (let i = 0; i < d.length; i += 4) sum += (d[i] + d[i + 1]) / 2 - d[i + 2]
    return sum / (d.length / 4)
  }, png)
}

/** A square of the screen just under a thing's bubble, on the thing itself. */
async function underBubble(page: Page, id: string) {
  const b = (await page.locator(`.street-pin[href="#${id}"]`).boundingBox())!
  return { x: Math.round(b.x + b.width / 2 - 40), y: Math.round(b.y + b.height + 50), width: 80, height: 80 }
}

test('a mouse over a thing in a 3D world makes it glow gold', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  // The glint is over for this visit (see the test below), so only the mouse makes things glow.
  await page.addInitScript(() => sessionStorage.setItem('glint:tech', '1'))
  await page.goto('/#tech')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await mouseOnWorld(page)
  await page.waitForTimeout(1500)
  const box = await underBubble(page, 'tall-building')
  const off = await goldIn(page, box)
  const pin = page.locator('.street-pin[href="#tall-building"]')
  const before = (await pin.boundingBox())!
  await page.mouse.move(box.x + 40, box.y + 40)
  await expect.poll(() => page.evaluate(() => document.body.style.cursor)).toBe('pointer')
  await page.waitForTimeout(400)
  const on = await goldIn(page, box)
  expect(on, `gold ${off.toFixed(1)} → ${on.toFixed(1)}`).toBeGreaterThan(off + 6)
  // Its bubble lights up too, and only its bubble.
  expect(await page.locator('.street-pin.hot').evaluateAll((as) => as.map((x) => x.getAttribute('href')))).toEqual(['#tall-building'])
  // A lit bubble stays where it was, over its thing.
  const lit = (await pin.boundingBox())!
  expect(Math.abs(lit.x + lit.width / 2 - (before.x + before.width / 2))).toBeLessThan(4)
  expect(Math.abs(lit.y + lit.height - (before.y + before.height))).toBeLessThan(4)
  // The mouse leaves, and the glow goes.
  await mouseOnWorld(page)
  await page.waitForTimeout(400)
  expect(await goldIn(page, box)).toBeLessThan(off + 3)
  await expect(page.locator('.street-pin.hot')).toHaveCount(0)
  // The other way round: the mouse on the bubble lights the thing.
  await page.locator('.street-pin[href="#tall-building"]').hover()
  await page.waitForTimeout(400)
  const viaBubble = await goldIn(page, box)
  expect(viaBubble, `gold ${off.toFixed(1)} → ${viaBubble.toFixed(1)} with the mouse on the bubble`).toBeGreaterThan(off + 6)
})

test('in the body world, a mouse on a part shows its name; on the picked part, the tag says a click opens it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.addInitScript(() => sessionStorage.setItem('glint:body', '1'))
  await page.goto('/#body')
  await expect(page.locator('.body-whole canvas')).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(2500)
  const tip = page.locator('.body-tip'), tag = page.locator('.body-tag')
  // Moves the mouse down from the orange tag until it is on the picked part; returns what the tag says then.
  const pointAtPicked = async () => {
    const t = (await tag.boundingBox())!
    for (let dy = 12; dy < 200; dy += 10) for (const dx of [0, -25, 25, -50, 50, -75, 75]) {
      await page.mouse.move(t.x + t.width / 2 + dx, t.y + t.height + dy)
      await page.waitForTimeout(40)
      if (await tag.evaluate((el) => el.classList.contains('hot'))) return tag.innerText()
    }
    return tag.innerText()
  }
  await expect(tag).toHaveText('頭髮 Hair', { useInnerText: true })
  await expect(tip).toBeHidden()
  // Feel across the head until the pointer rests on a part that is not the hair.
  const r = (await page.locator('.body-whole').boundingBox())!
  let named = ''
  for (let y = r.y + 220; y < r.y + 520 && !named; y += 30) for (let x = r.x + 100; x < r.x + r.width - 100 && !named; x += 30) {
    await page.mouse.move(x, y)
    await page.waitForTimeout(200)
    if (await tip.isVisible()) named = (await tip.textContent()) ?? ''
  }
  expect(named).toMatch(/^\S+ \S/)
  expect(named).not.toContain('Hair')
  // The white bubble never covers the orange tag. With the eyes picked (in the middle of the face),
  // every part round them is pointed at in turn.
  await page.getByRole('button', { name: '下一個 Next' }).click()
  await page.getByRole('button', { name: '下一個 Next' }).click()
  await expect(tag).toHaveText('眼睛 Eyes', { useInnerText: true })
  await page.waitForTimeout(2000)
  let shown = 0
  for (let y = r.y + 160; y < r.y + 560; y += 40) for (let x = r.x + 60; x < r.x + r.width - 60; x += 40) {
    await page.mouse.move(x, y)
    await page.waitForTimeout(160)
    if (!(await tip.isVisible())) continue
    shown++
    const [a, b] = [(await tip.boundingBox())!, (await tag.boundingBox())!]
    const covers = a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
    expect(covers, `"${await tip.textContent()}" covers the tag at ${x}, ${y}`).toBe(false)
  }
  expect(shown).toBeGreaterThan(3)
  // On the picked eyes, the tag says a click opens them, and no white bubble shows.
  expect(await pointAtPicked()).toBe('眼睛 Eyes · 打開 Open ›')
  await expect(tip).toBeHidden()
  // Back to the hair, the picked part at the start.
  await page.getByRole('button', { name: '上一個 Previous' }).click()
  await page.getByRole('button', { name: '上一個 Previous' }).click()
  await page.mouse.move(r.x + 4, r.y + r.height - 4)
  await page.waitForTimeout(2000)
  // The orange tag stays on the picked part.
  await expect(tag).toHaveText('頭髮 Hair', { useInnerText: true })
  // On the hair itself: no white bubble, and the tag says a click opens it.
  expect(await pointAtPicked()).toBe('頭髮 Hair · 打開 Open ›')
  await expect(tip).toBeHidden()
})

test('in the body world, after a click turns the camera, the names follow what is now under the mouse', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.addInitScript(() => sessionStorage.setItem('glint:body', '1'))
  await page.goto('/#body')
  await expect(page.locator('.body-whole canvas')).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(2500)
  // What the names say about the mouse: the tag's "Open" and the white bubble.
  const state = () => page.evaluate(() => {
    const tip = document.querySelector<HTMLElement>('.body-tip')!
    return `${document.querySelector('.body-tag')!.classList.contains('hot')} ${tip.style.visibility === 'hidden' ? '' : tip.textContent}`
  })
  const r = (await page.locator('.body-whole').boundingBox())!
  let checked = 0
  // Click parts round the head; each click turns the camera to the new part, under a still mouse.
  for (const [fx, fy] of [[0.83, 0.52], [0.3, 0.55], [0.5, 0.75], [0.38, 0.45]]) {
    await page.mouse.move(r.x + r.width * fx, r.y + r.height * fy)
    await page.waitForTimeout(300)
    if (!(await page.evaluate(() => document.body.style.cursor === 'pointer'))) continue
    await page.mouse.down()
    await page.mouse.up()
    // The camera eases for nearly 3 s; the white bubble hides while it moves.
    await page.waitForTimeout(4000)
    const after = await state()
    // A move away and back to the same point makes the page look again at what is under the mouse.
    // (Not a 1 px move: at the edge between two parts, 1 px can rightly name the other one.)
    await page.mouse.move(r.x + r.width * fx + 1, r.y + r.height * fy)
    await page.mouse.move(r.x + r.width * fx, r.y + r.height * fy)
    await page.waitForTimeout(300)
    expect(after, `after a click at ${fx}, ${fy}`).toBe(await state())
    checked++
  }
  expect(checked).toBeGreaterThan(1)
})

test('a finger has no hover: a tap shows no white name bubble and lights no bubble', async ({ browser }) => {
  // An iPad: big enough for bubbles, with touch.
  // The project's baseURL, so the test follows the port set in playwright.config.ts.
  const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: true })
  const page = await context.newPage()
  await page.addInitScript(() => { sessionStorage.setItem('glint:body', '1'); sessionStorage.setItem('glint:space', '1') })
  await page.goto('/#body')
  await expect(page.locator('.body-whole canvas')).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(2000)
  // Tap round the head: a tap picks a part (the orange tag moves), but never shows the white bubble.
  const r = (await page.locator('.body-whole').boundingBox())!
  const tags = new Set<string>()
  for (const [fx, fy] of [[0.5, 0.45], [0.3, 0.55], [0.7, 0.55], [0.5, 0.7]]) {
    await page.touchscreen.tap(r.x + r.width * fx, r.y + r.height * fy)
    await page.waitForTimeout(700)
    await expect(page.locator('.body-tip')).toBeHidden()
    await expect(page.locator('.body-tag')).not.toHaveClass(/hot/)
    tags.add(await page.locator('.body-tag').innerText())
  }
  // The taps did reach the parts.
  expect(tags.size).toBeGreaterThan(1)
  // A finger on a bubble in another world does not mark it as pointed at.
  await page.goto('/#space')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  const pin = page.locator('.street-pin[href="#mars"]')
  await expect(pin).toBeVisible()
  await pin.dispatchEvent('pointerover', { pointerType: 'touch', bubbles: true })
  await page.waitForTimeout(300)
  expect(await pin.getAttribute('data-hover')).toBeNull()
  await expect(page.locator('.street-pin.hot')).toHaveCount(0)
  await context.close()
})

test('a 3D world glints every few seconds until a child taps a thing, three things in turn, so a child sees what can be tapped', async ({ page }) => {
  test.setTimeout(120_000)
  await page.setViewportSize({ width: 1280, height: 900 })
  const canvas = page.locator('.street3d canvas')
  // The zone 交通與建築 shows the names of its things, so we can find each thing under its name.
  const open = async () => {
    await expect(canvas).toBeVisible({ timeout: 20_000 })
    await page.getByRole('button', { name: /交通與建築/ }).click()
    await page.waitForTimeout(2500)
  }
  // Things that move would change the gold under their name by themselves.
  const moving = new Set(['airplane', 'railway', 'high-speed-rail', 'crane'])
  await page.goto('/#tech')
  await open()
  // Wait for a glint whose last thing stands still. It lights a second or more after the glint starts,
  // after the others, so its gold is measured before, while and after it glows. (Six things in two
  // runs: a glint lights three things, or two.)
  let lit: string[] = []
  for (const end = Date.now() + 40_000; Date.now() < end;) {
    lit = ((await canvas.getAttribute('data-glint')) ?? '').split(' ').filter(Boolean)
    if (lit.length >= 2 && !moving.has(lit.at(-1)!)) break
    if (lit.length) await expect(canvas).toHaveAttribute('data-glint', '', { timeout: 6000 })
    await page.waitForTimeout(50)
  }
  expect(lit.length, `a glint lights two or three things: ${lit}`).toBeGreaterThanOrEqual(2)
  expect(lit.length).toBeLessThanOrEqual(3)
  const last = lit.at(-1)!
  // Only the zone's things glint.
  for (const id of lit) expect(['railway', 'high-speed-rail', 'airplane', 'bridge', 'parking-tower', 'tall-building']).toContain(id)
  const box = await underBubble(page, last)
  const seen: number[] = []
  for (const end = Date.now() + 4000; Date.now() < end;) { seen.push(await goldIn(page, box)); await page.waitForTimeout(60) }
  const glints = Math.max(...seen) - Math.min(...seen)
  // After a tap, the world stays calm for this visit (sessionStorage), also when the page loads again.
  await page.evaluate(() => sessionStorage.setItem('glint:tech', '1'))
  await page.reload()
  await open()
  const calm: number[] = []
  for (const end = Date.now() + 11_000; Date.now() < end;) {
    expect(await canvas.getAttribute('data-glint') ?? '').toBe('')
    calm.push(await goldIn(page, box))
    await page.waitForTimeout(60)
  }
  const still = Math.max(...calm) - Math.min(...calm)
  expect(glints, `gold swing ${glints.toFixed(1)} under ${last} with the glint, ${still.toFixed(1)} after a tap`).toBeGreaterThan(still + 6)
})

test('on a computer the 生活科技 street shows dots, and a zone button shows the names of only that zone', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/#tech')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(1500)
  const shown = () => page.locator('.street-pin').evaluateAll((as) => as
    .filter((a) => (a as HTMLElement).style.visibility !== 'hidden' && !a.classList.contains('edge')).map((a) => a.getAttribute('href')).sort())
  // The whole street: 21 things, every one a dot (冰箱 and 微波爐 moved to the 廚房 shelf on 2026-12-27).
  await expect(page.getByRole('button', { name: /全部/ })).toHaveAttribute('aria-pressed', 'true')
  expect(await shown()).toEqual([])
  await page.getByRole('button', { name: /家裡/ }).click()
  await expect(page.getByRole('button', { name: /家裡/ })).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(shown).toEqual(['#p-trap', '#tap-water', '#toilet'])
  // Things outside the zone hide, even as dots, so the zone's names stand out.
  const seen = () => page.locator('.street-pin').evaluateAll((as) => as
    .filter((a) => (a as HTMLElement).style.visibility !== 'hidden').map((a) => a.getAttribute('href')).sort())
  await expect.poll(seen).toEqual(['#p-trap', '#tap-water', '#toilet'])
  // A name opens its topic at once.
  await page.locator('.street-pin[href="#toilet"]').click()
  await expect(page.getByRole('heading', { name: /馬桶/ })).toBeVisible()
  await page.goBack()
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await page.getByRole('button', { name: /地下與水/ }).click()
  await expect.poll(shown).toEqual(['#reservoir', '#subway-tunnel', '#utility-pipes'])
  await page.getByRole('button', { name: /全部/ }).click()
  await expect.poll(shown).toEqual([])
})

test('in space, the names round the Earth hold their places and never cover the Moon, the station or Webb', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/#space')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(2000)
  // The planets keep going round (no mouse on the picture). Each name, and the point of each thin line at its thing.
  const read = () => page.evaluate(() => {
    // 太空食物 is inside the station now (on its page), not in the world.
    const ids = ['the-moon', 'space-station', 'rocket', 'solar-eclipse']
    return ids.map((id) => {
      const r = document.querySelector(`.street-pin[href="#${id}"]`)!.getBoundingClientRect()
      const dot = document.querySelector(`.street-lines g[data-id="${id}"] circle`)!.getBoundingClientRect()
      return { id, x: r.x + r.width / 2, y: r.y, box: { l: r.left, r: r.right, t: r.top, b: r.bottom }, at: { x: dot.x + dot.width / 2, y: dot.y + dot.height / 2 } }
    }).concat((() => {
      // Webb's name follows it (no thin line): Webb is just below the point of its name.
      const r = document.querySelector('.street-pin[href="#space-telescopes"]')!.getBoundingClientRect()
      return [{ id: 'space-telescopes', x: r.x + r.width / 2, y: r.y, box: { l: 0, r: 0, t: 0, b: 0 }, at: { x: r.x + r.width / 2, y: r.bottom + 12 } }]
    })())
  })
  let was = await read()
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(100)
    const now = await read()
    for (const n of now) {
      const o = was.find((w) => w.id === n.id)!
      // A name glides with the Earth, a little at a time; it never jumps.
      expect(Math.hypot(n.x - o.x, n.y - o.y), `${n.id} moved`).toBeLessThan(30)
      // No name covers the Moon, the station or Webb.
      for (const thing of now.filter((t) => t.id === 'the-moon' || t.id === 'space-station' || t.id === 'space-telescopes')) {
        if (thing.id === n.id) continue
        const inside = thing.at.x > n.box.l && thing.at.x < n.box.r && thing.at.y > n.box.t && thing.at.y < n.box.b
        expect(inside, `${n.id} covers ${thing.id}`).toBe(false)
      }
    }
    was = now
  }
})

test('bubbles in the 3D worlds never cover each other', async ({ page }) => {
  // The body world has no bubbles: one name tag at a time (tested below).
  for (const shelf of ['#tech', '#space', '#ocean', '#dinosaurs', '#earth', '#weather', '#animals']) for (const size of [{ width: 1280, height: 900 }, { width: 820, height: 1180 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(size)
    await page.goto(`/${shelf}`)
    await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
    // In space the planets stop while the mouse is on the picture.
    await mouseOnWorld(page)
    await page.waitForTimeout(1500)
    const boxes = await page.locator('.street-pin').evaluateAll((as) => as
      .filter((a) => (a as HTMLElement).style.visibility !== 'hidden')
      // A dot's visible circle is 30 px, 7 px inside its 44 px link.
      .map((a) => { const r = a.getBoundingClientRect(), i = a.classList.contains('edge') ? 7 : 0; return { id: a.getAttribute('href'), l: r.left + i, r: r.right - i, t: r.top + i, b: r.bottom - i } }))
    for (const a of boxes) for (const b of boxes) {
      if (a.id! >= b.id!) continue
      const overlap = a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b
      expect(overlap, `${shelf}: ${a.id} and ${b.id} at ${size.width}px`).toBe(false)
    }
  }
})

for (const [shelf, open, heading] of [['space', 'mars', /火星/], ['ocean', 'octopus', /章魚/], ['dinosaurs', 'pterosaurs', /翼龍/], ['earth', 'volcano', /火山/],
  ['weather', 'rainbow', /彩虹/], ['animals', 'frog', /青蛙/]] as const)
test(`the ${shelf} world stops moving under the mouse, and a bubble opens its topic`, async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  // A world with a phone tour shows bubbles on bigger screens only.
  if (TOURS.has(shelf)) await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(`/#${shelf}`)
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await expect(page.locator('.street-pin')).toHaveCount(topicsIn(shelf).length)
  await mouseOnWorld(page)
  await page.waitForTimeout(1000)
  const where = () => page.locator('.street-pin').evaluateAll((as) => as.map((a) => (a as HTMLElement).style.transform))
  const before = await where()
  await page.waitForTimeout(800)
  expect(await where()).toEqual(before)
  await openFromWorld(page, open)
  await expect(page.getByRole('heading', { name: heading })).toBeVisible()
  expect(errors).toEqual([])
})

test('bubbles on the 3D street hold still, so a small child can tap them', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/#tech')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await page.waitForTimeout(1500)
  const where = () => page.locator('.street-pin:not([href="#airplane"])').evaluateAll((as) =>
    as.map((a) => `${a.getAttribute('href')} ${(a as HTMLElement).style.transform}`))
  const before = await where()
  await page.waitForTimeout(1000)
  expect(await where()).toEqual(before)
  // Playwright clicks only an element that stays still; the truck has moving music notes.
  await openFromWorld(page, 'garbage-truck')
  await expect(page.getByRole('heading', { name: /垃圾車/ })).toBeVisible()
})

test('the garbage truck plays 給愛麗絲 softly, and a child can turn the sound off', async ({ page }) => {
  // Count the notes the page starts, without hearing them.
  await page.addInitScript(() => {
    const w = window as unknown as { notes: number }
    w.notes = 0
    const start = OscillatorNode.prototype.start
    OscillatorNode.prototype.start = function (...a: Parameters<typeof start>) { w.notes++; return start.apply(this, a) }
  })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/#tech')
  await page.locator('nav.tiles a[href="#garbage-truck"]').click()
  const sound = page.getByRole('button', { name: /聲音/ })
  await expect(sound).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(() => page.evaluate(() => (window as unknown as { notes: number }).notes)).toBeGreaterThan(20)

  await sound.click()
  await expect(sound).toHaveAttribute('aria-pressed', 'false')
  await page.reload()
  await expect(page.getByRole('button', { name: /聲音/ })).toHaveAttribute('aria-pressed', 'false')
  // A topic with no real sound shows no sound button.
  await page.goto('/#fridge')
  await expect(page.getByRole('button', { name: /聲音/ })).toHaveCount(0)
  expect(errors).toEqual([])
})

test('when a video ends, the player closes, so YouTube shows no next videos', async ({ page }) => {
  // A stand-in for YouTube's player: once the page says it is listening, it reports "ended" (state 0).
  await page.route('https://www.youtube-nocookie.com/embed/**', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<script>addEventListener('message', (e) => {
      if (JSON.parse(e.data).event === 'listening') setTimeout(() => parent.postMessage(JSON.stringify({ event: 'onStateChange', info: 0 }), '*'), 300)
    })</script>`,
  }))
  await page.goto('/#garbage-truck')
  await page.locator('.poster').click()
  await expect(page.locator('.player iframe')).toHaveAttribute('src', /enablejsapi=1/)
  await expect(page.locator('.player iframe')).toHaveCount(0)
  await expect(page.locator('.poster')).toBeVisible()
})

test('a topic links to related topics, and a link opens that topic', async ({ page }) => {
  await page.goto('/#skin')
  const seeAlso = page.getByRole('navigation', { name: /也看看/ })
  await expect(seeAlso).toBeVisible()
  await seeAlso.getByRole('link', { name: /膚色/ }).click()
  await expect(page.getByRole('heading', { name: /膚色/ })).toBeVisible()
  await expect(page.getByRole('navigation', { name: /也看看/ }).getByRole('link', { name: /皮膚/ })).toBeVisible()
})

// Records every sound the page starts and every pause, so a test can see what was read aloud and
// that nothing stopped it straight away.
const recordPlays = (page: Page, refuse = false) => page.addInitScript((refuse) => {
  const w = window as unknown as { plays: string[] }
  w.plays = []
  HTMLMediaElement.prototype.pause = function () { w.plays.push('pause') }
  HTMLMediaElement.prototype.play = function () {
    w.plays.push(this.src)
    return refuse && !this.src.startsWith('data:')
      ? Promise.reject(new DOMException('No sound before a tap', 'NotAllowedError'))
      : Promise.resolve()
  }
}, refuse)
const voicePlays = (page: Page) => page.evaluate(() => (window as unknown as { plays: string[] }).plays.filter((s) => s.includes('/voice/')))

test('at 小小, a topic reads its first fact aloud as it opens', async ({ page }) => {
  await recordPlays(page)
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.getByRole('link', { name: /宇宙/ }).click()
  await page.getByRole('link', { name: /太陽和行星/ }).click()
  await expect(page.getByText('太陽比地球大很多很多。')).toBeVisible()
  await expect.poll(() => voicePlays(page)).not.toEqual([])
  // The reading is still going: the last thing that happened is a clip starting, not a pause.
  await page.waitForTimeout(800)
  expect(await page.evaluate(() => (window as unknown as { plays: string[] }).plays.at(-1))).toContain('/voice/')
  await expect(page.locator('.listen.nudge')).toHaveCount(0)
})

test('at 小小, when the browser refuses sound, the Listen button pulses instead', async ({ page }) => {
  await recordPlays(page, true)
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.goto('/#solar-system')
  await expect(page.locator('.listen.nudge')).toBeVisible()
  // The fact's Listen button (the quiz has one too).
  await page.locator('.fact .listen').click()
  await expect(page.locator('.listen.nudge')).toHaveCount(0)
})

test('after the last fact, Next becomes Quiz; at 小小 the quiz is read aloud, and a right answer offers the next topic', async ({ page }) => {
  await recordPlays(page)
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.goto('/#volcano')
  await expect(page.locator('.fact-dots button')).toHaveCount(3)
  await page.locator('.fact-dots button').nth(2).click()
  await expect(page.getByRole('button', { name: /下一個 Next/ })).toHaveCount(0)
  const before = (await voicePlays(page)).length
  await page.getByRole('button', { name: /考考你 Quiz/ }).click()
  await expect(page.locator('.quiz')).toBeFocused()
  await expect(page.locator('.quiz')).toBeInViewport()
  await expect.poll(async () => (await voicePlays(page)).length).toBeGreaterThan(before)
  await expect(page.locator('.quiz .listen')).toBeVisible()
  await page.getByRole('button', { name: /熔岩 Lava/ }).click()
  await expect(page.getByRole('status')).toHaveText(/✓/)
  await expect(page.getByRole('link', { name: /下一個主題 Next topic：地震/ })).toHaveCount(1)
})

test('every home and shelf tile has its picture; at 小小 a speaker on the tile says its name', async ({ page }) => {
  await recordPlays(page)
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  const loaded = () => page.locator('nav.tiles img').evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))
  await expect.poll(loaded).toEqual(Array(12).fill(true))
  await page.goto('/#tech')
  const tiles = page.locator('nav.tiles .tile')
  await expect(tiles).toHaveCount(topicsIn('tech').length)
  for (const img of await page.locator('nav.tiles img').all()) await img.scrollIntoViewIfNeeded()
  await expect.poll(async () => (await loaded()).every(Boolean)).toBe(true)
  // A short name on the tile; the topic page keeps the question.
  await expect(page.locator('nav.tiles .tile[href="#tap-water"] .zh')).toHaveText('自來水')
  const before = (await voicePlays(page)).length
  await page.getByRole('button', { name: /聽 自來水/ }).click()
  await expect.poll(async () => (await voicePlays(page)).length).toBeGreaterThan(before)
  await expect(page).toHaveURL(/#tech$/)
  await page.goto('/')
  await page.getByRole('button', { name: /中 Middle/ }).click()
  await expect(page.locator('.tile-say')).toHaveCount(0)
})

test('at 中 Middle, a topic does not read aloud by itself', async ({ page }) => {
  await recordPlays(page)
  await page.goto('/#solar-system')
  await expect(page.getByText('130 萬個地球')).toBeVisible()
  await page.waitForTimeout(1500)
  expect(await voicePlays(page)).toEqual([])
})

test('on a phone, every thing in a 3D world shows as a dot, and a dot grows into its name, then opens its topic', async ({ page }) => {
  // Earth is a globe: places round the back come into view as it turns, so they may hide.
  // The 生活科技 street and the body room are tours on a phone, with no dots (tested below).
  for (const shelf of ['space', 'ocean', 'dinosaurs', 'weather', 'animals', 'plants']) {
    await page.goto(`/#${shelf}`)
    await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
    await mouseOnWorld(page)
    await page.waitForTimeout(1500)
    const hidden = await page.locator('.street-pin').evaluateAll((as) => as
      .filter((a) => (a as HTMLElement).style.visibility === 'hidden').map((a) => a.getAttribute('href')))
    expect(hidden, shelf).toEqual([])
    // Each dot sits inside the picture and above the hint bar, and covers no bubble or dot.
    const world = (await page.locator('.street3d').boundingBox())!
    // The hint is a hand now, not a bar of text, except space's 不照比例 line.
    const bar = page.locator('.street3d .scene-hint')
    const hintTop = (await bar.count()) ? (await bar.boundingBox())!.y : world.y + world.height
    const boxes = await page.locator('.street-pin').evaluateAll((as) => as.map((a) => {
      // A dot's visible circle is 30 px, 7 px inside its 44 px link.
      const r = a.getBoundingClientRect(), i = a.classList.contains('edge') ? 7 : 0
      return { id: a.getAttribute('href')!, dot: a.classList.contains('edge'), l: r.left + i, r: r.right - i, t: r.top + i, b: r.bottom - i }
    }))
    // One look for every label, so none flashes between a bubble and a dot.
    expect(boxes.filter((b) => !b.dot).map((b) => b.id), `${shelf}: full bubbles`).toEqual([])
    for (const d of boxes.filter((b) => b.dot)) {
      expect(d.l >= world.x && d.r <= world.x + world.width && d.t >= world.y && d.b <= hintTop, `${shelf}: ${d.id} inside`).toBe(true)
      for (const o of boxes) if (o.id !== d.id) expect(d.l < o.r && o.l < d.r && d.t < o.b && o.t < d.b, `${shelf}: ${d.id} covers ${o.id}`).toBe(false)
    }
  }
  // The giraffe stands far right of the park, off a phone's picture.
  await page.goto('/#animals')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  const dot = page.locator('.street-pin.edge[href="#giraffe"]')
  await expect(dot).toBeVisible()
  // Tap 1 grows the dot into its full name and stays in the park.
  await dot.click()
  const giraffe = page.locator('.street-pin[href="#giraffe"]')
  await expect(giraffe).toHaveClass(/grown/)
  await expect(giraffe).toContainText('長頸鹿')
  await expect(page).toHaveURL(/#animals$/)
  // A tap anywhere else shrinks it back.
  const r = (await page.locator('.street3d').boundingBox())!
  await page.mouse.click(r.x + r.width / 2, r.y + 8)
  await expect(giraffe).not.toHaveClass(/grown/)
  await expect(giraffe).toHaveClass(/edge/)
  // Grown again, a second tap opens the topic.
  await giraffe.click()
  await expect(giraffe).toHaveClass(/grown/)
  await giraffe.click()
  await expect(page.getByRole('heading', { name: /長頸鹿/ })).toBeVisible()
})

test('on a phone, a grown dot shrinks back after 4 seconds, and a keyboard opens a dot at once', async ({ page }) => {
  await page.goto('/#animals')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  const frog = page.locator('.street-pin[href="#frog"]')
  await expect(frog).toHaveClass(/edge/)
  await frog.click()
  await expect(frog).toHaveClass(/grown/)
  await expect(frog).not.toHaveClass(/grown/, { timeout: 6000 })
  await expect(frog).toHaveClass(/edge/)
  // A keyboard user already hears the full name, so Enter opens the topic.
  await frog.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: /青蛙/ })).toBeVisible()
})

test('a safety question the facts do not teach is called a safety tip, not a quiz', async ({ page }) => {
  await page.goto('/#fridge')
  await expect(page.getByRole('region', { name: '安全小提醒 Safety tip' })).toBeVisible()
  await page.goto('/#solar-system')
  await expect(page.getByRole('region', { name: '小測驗 Quick quiz' })).toBeVisible()
})

test('a phone turned sideways fills the screen with the 3D world; upright, a line says so', async ({ page }) => {
  const frame = page.locator('.world-frame')
  const world = async () => { const b = (await page.locator('.street3d').boundingBox())!; return [Math.round(b.width), Math.round(b.height)] }
  // Space is still a free world on a phone; the 生活科技 tour has no line (tested below).
  await page.goto('/#space')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  // Upright: the normal page, with a line that says to turn the phone, and no full-screen button.
  await expect(frame).not.toHaveClass(/big/)
  await expect(page.getByText('Turn sideways')).toBeVisible()
  await expect(page.getByRole('button', { name: /Full screen/ })).toHaveCount(0)
  // Sideways: the world fills the screen by itself, and keeps dots (it is short).
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(frame).toHaveClass(/big/)
  expect((await world())[0]).toBe(844)
  await page.waitForTimeout(1000)
  expect(await page.locator('.street-pin:not(.edge)').count()).toBe(0)
  // ✕ and Escape go back to the page; the next turn sideways fills the screen again.
  await page.getByRole('button', { name: /Close full screen/ }).click()
  await expect(frame).not.toHaveClass(/big/)
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(frame).not.toHaveClass(/big/)
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(frame).toHaveClass(/big/)
  await page.keyboard.press('Escape')
  await expect(frame).not.toHaveClass(/big/)
  // A computer never sees the line.
  await page.setViewportSize({ width: 1280, height: 900 })
  await expect(page.getByText('Turn sideways')).toBeHidden()
})

test('on a phone the 生活科技 street is a tour: swipe or ‹ › to the next thing, and a big button opens it', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/#tech')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  const n = topicsIn('tech').length
  const card = page.locator('.tour-card')
  // No bubbles, no dots, no "turn your phone" line: one thing at a time, left to right, starting at the reservoir.
  // (水庫 is also first in the content's order, so wait until the left-to-right order is known.)
  await expect(card).toHaveAttribute('data-ready', '1')
  await expect(card).toContainText(`水庫Reservoir · 1 / ${n}`)
  await expect(page.locator('.street-pin')).toHaveCount(0)
  await expect(page.getByText('Turn sideways')).toBeHidden()
  // The buttons a finger uses are big: 52 px steps and a 56 px Open button.
  for (const b of [page.getByRole('button', { name: /Next/ }), page.getByRole('link', { name: /打開 Open/ })]) {
    const box = (await b.boundingBox())!
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(52)
  }
  // › goes on, ‹ goes back, and ‹ on the first thing goes round to the last.
  await page.getByRole('button', { name: /Next/ }).click()
  await expect(card).toContainText(`橋Bridge · 2 / ${n}`)
  await page.getByRole('button', { name: /Previous/ }).click()
  await page.getByRole('button', { name: /Previous/ }).click()
  await expect(card).toContainText(`大樓Tall building · ${n} / ${n}`) // the last thing on the street (起重機 moved to 蓋房子 on 2026-12-27)
  // A swipe to the left is the next thing; a swipe to the right, the one before; a swipe down is neither.
  const r = (await page.locator('.street3d').boundingBox())!
  const swipe = async (from: number, to: number, dy = 0) => {
    await page.mouse.move(r.x + from, r.y + 150)
    await page.mouse.down()
    await page.mouse.move(r.x + to, r.y + 150 + dy, { steps: 5 })
    await page.mouse.up()
  }
  await swipe(300, 120)
  await expect(card).toContainText(`水庫Reservoir · 1 / ${n}`)
  await swipe(120, 300)
  await expect(card).toContainText(`大樓Tall building · ${n} / ${n}`)
  await swipe(200, 210, 200)
  await expect(card).toContainText(`大樓Tall building · ${n} / ${n}`)
  // Open opens the topic; back on the street, the tour is still at the same thing.
  await page.getByRole('link', { name: /打開 Open/ }).click()
  await expect(page.getByRole('heading', { name: /大樓/ })).toBeVisible()
  await page.goBack()
  await expect(card).toContainText(`大樓Tall building · ${n} / ${n}`)
  // Sideways the world fills the screen, with the card standing on its right.
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(page.locator('.world-frame')).toHaveClass(/big/)
  const w = (await page.locator('.street3d').boundingBox())!, c = (await card.boundingBox())!
  expect(c.x).toBeGreaterThanOrEqual(w.x + w.width - 1)
  expect(w.width).toBeGreaterThan(600)
  await expect(page.getByRole('link', { name: /打開 Open/ })).toBeInViewport()
  // A computer gets the free street with bubbles again.
  await page.setViewportSize({ width: 1280, height: 900 })
  await expect(card).toHaveCount(0)
  await expect(page.locator('.street-pin')).toHaveCount(n)
  expect(errors).toEqual([])
})

for (const size of [{ width: 1280, height: 900 }, { width: 390, height: 844 }])
test(`the body world at ${size.width}px is a split view: the whole kid, and the picked part big beside it`, async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.setViewportSize(size)
  await page.goto('/#body')
  await expect(page.locator('.body-whole canvas')).toBeVisible({ timeout: 20_000 })
  const n = topicsIn('body').length
  const card = page.locator('.body-card')
  // It starts at the top of the head, with one name tag, the part's own scene and a fact.
  await expect(card).toContainText(`頭髮Hair · 1 / ${n}`)
  await expect(page.locator('.body-tag')).toHaveText('頭髮 Hair', { useInnerText: true })
  await expect(page.locator('.street-pin')).toHaveCount(0)
  await expect(page.locator('.body-detail svg.scene')).toBeVisible()
  await expect(page.locator('.body-fact p').first()).not.toBeEmpty()
  // Next, and a zone button, pick other parts; the tag follows.
  await page.getByRole('button', { name: /Next/ }).click()
  await expect(card).toContainText(`2 / ${n}`)
  await page.getByRole('button', { name: /肚子/ }).click()
  await expect(card).toContainText('胃Stomach')
  await expect(page.locator('.body-tag')).toHaveText('胃 Stomach', { useInnerText: true })
  // Every part shows its own scene and a fact.
  if (size.width > 600) {
    for (let i = 0; i < n; i++) {
      await expect(page.locator('.body-detail svg.scene'), await card.locator('b').innerText()).toBeVisible()
      await expect(page.locator('.body-fact p').first()).not.toBeEmpty()
      await page.getByRole('button', { name: /Next/ }).click()
    }
    await expect(card).toContainText('胃Stomach')
  }
  await expect(page.getByRole('button', { name: /肚子/ })).toHaveAttribute('aria-pressed', 'true')
  // A swipe across the scene goes to the next part.
  const r = (await page.locator('.body-scene').boundingBox())!
  await page.mouse.move(r.x + r.width * 0.8, r.y + r.height / 2)
  await page.mouse.down()
  await page.mouse.move(r.x + r.width * 0.2, r.y + r.height / 2, { steps: 5 })
  await page.mouse.up()
  await expect(card).toContainText('腎臟Kidneys')
  // While the mouse is on the body, it holds still, so the tag does too.
  await mouseOnWorld(page)
  await page.waitForTimeout(2500)
  const where = () => page.locator('.body-tag').evaluate((el) => (el as HTMLElement).style.transform)
  const before = await where()
  await page.waitForTimeout(800)
  expect(await where()).toBe(before)
  // Open opens the topic; back on the shelf, the same part is still picked.
  await page.getByRole('link', { name: /打開 Open/ }).click()
  await expect(page).toHaveURL(/#kidneys$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.goBack()
  await expect(card).toContainText('腎臟Kidneys')
  expect(errors).toEqual([])
})

test('the physics shelf opens on a lab world: every experiment has a bubble, bubbles never cover each other, and a bubble opens its topic', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  for (const size of [{ width: 1280, height: 900 }, { width: 820, height: 1180 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(size)
    // A new hash only would keep the world of the last size; a fresh load starts it at this size.
    await page.goto('/#physics')
    await page.reload()
    await expect(page.locator('.street3d.world-physics canvas')).toBeVisible({ timeout: 20_000 })
    await expect(page.locator('.street-pin')).toHaveCount(topicsIn('physics').length)
    await mouseOnWorld(page)
    await page.waitForTimeout(1500)
    const boxes = await page.locator('.street-pin').evaluateAll((as) => as
      .filter((a) => (a as HTMLElement).style.visibility !== 'hidden')
      .map((a) => { const r = a.getBoundingClientRect(), i = a.classList.contains('edge') ? 7 : 0; return { id: a.getAttribute('href'), l: r.left + i, r: r.right - i, t: r.top + i, b: r.bottom - i } }))
    expect(boxes).toHaveLength(topicsIn('physics').length)
    for (const a of boxes) for (const b of boxes) {
      if (a.id! >= b.id!) continue
      expect(a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b, `${a.id} and ${b.id} at ${size.width}px`).toBe(false)
    }
  }
  // Under the mouse the experiments stop, so the bubbles hold still.
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/#physics')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  await mouseOnWorld(page)
  await page.waitForTimeout(1000)
  const where = () => page.locator('.street-pin').evaluateAll((as) => as.map((a) => (a as HTMLElement).style.transform))
  const before = await where()
  await page.waitForTimeout(800)
  expect(await where()).toEqual(before)
  await openFromWorld(page, 'magnets')
  await expect(page.getByRole('heading', { name: /磁鐵/ })).toBeVisible()
  expect(errors).toEqual([])
})

test('the home page links the privacy notice and the feedback form', async ({ page }) => {
  await page.goto('/')
  // The first visit asks the child's age.
  await page.getByRole('button', { name: /中 Middle/ }).click()
  const foot = page.locator('.foot')
  await expect(foot.getByRole('link', { name: '隱私權通知 Privacy' })).toHaveAttribute('href', 'https://id.kidsplayground.tw/privacy')
  await expect(foot.getByRole('link', { name: '意見回饋 Feedback' })).toHaveAttribute('href', 'https://kidsplayground.tw/parents/#feedback')
})

// 魚缸裡的朋友: a page of picture cards that My Little Places links to one card at a time:
// #fish-tank-friends/<shop item id>. (The 魚缸 topic of 2026-12-28 was removed by Hank on 2026-12-30.)
const FRIENDS = ['goldfish', 'guppy', 'angelfish', 'pufferfish', 'betta', 'shrimp', 'water-snail', 'crab', 'water-plant']

test('the animals shelf lists 魚缸裡的朋友 after its topics, and the park has no fish tank', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await page.getByRole('button', { name: /中 Middle/ }).click()
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/#animals')
  await expect(page.locator('.street3d canvas')).toBeVisible({ timeout: 20_000 })
  // The 3D park has a bubble for every animal topic, and none for the fish tank.
  await expect(page.locator('.street-pin')).toHaveCount(TOPICS.filter((t) => t.category === 'animals').length)
  await expect(page.locator('.street-pin[href="#fish-tank"]')).toHaveCount(0)
  // On a phone the tiles list the topics, then the page of cards in its own row.
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(page.locator('nav.tiles a.tile').first()).toBeVisible()
  await expect(page.locator('nav.tiles a.tile[href="#fish-tank"]')).toHaveCount(0)
  const tile = page.getByRole('navigation', { name: /動物卡片 Animals cards/ }).locator('a.tile')
  await expect(tile).toHaveCount(1)
  await expect(tile).toHaveAttribute('href', '#fish-tank-friends')
  await expect(tile.locator('.zh')).toHaveText('魚缸裡的朋友')
  await tile.scrollIntoViewIfNeeded()
  await expect.poll(() => tile.locator('img').evaluate((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0)).toBe(true)
  await tile.click()
  await expect(page.getByRole('heading', { name: /魚缸裡的朋友/ })).toBeVisible()
  expect(errors).toEqual([])
})

// At 大 a topic shows a 4th fact, and its scene draws extra parts for it. (This test checked 魚缸 until
// Hank removed that topic on 2026-12-30; it now checks 海浪.)
test('the waves topic shows a 4th fact at 大, about swells', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /大 Big/ }).click()
  await page.goto('/#waves')
  await expect(page.locator('.fact-dots button')).toHaveCount(4)
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: /下一個 Next/ }).click()
  await expect(page.getByText(/湧浪可以跑好幾千公里/)).toBeVisible()
  await expect(page.locator('.stage svg.scene text', { hasText: '好幾千公里' })).toBeVisible()
})

test('魚缸裡的朋友 shows nine cards at the child\'s level, each with a picture, a source and a speaker', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.goto('/#fish-tank-friends')
  const cards = page.locator('article.friend')
  await expect(cards).toHaveCount(FRIENDS.length)
  expect(await cards.evaluateAll((as) => as.map((a) => a.id))).toEqual(FRIENDS.map((id) => `card-${id}`))
  await expect(page.locator('article.friend.picked')).toHaveCount(0)
  const snail = page.locator('#card-water-snail')
  await expect(snail.getByRole('heading')).toHaveText('螺 Water snail')
  await expect(snail.locator('svg.friend-pic')).toBeVisible()
  // At 小小 the fact is drawn with 注音; a variation selector after 頭 picks ˙ㄊㄡ, so compare without the selectors.
  await expect(snail.locator('.fact-zh .zy')).toBeVisible()
  expect((await snail.locator('.fact-zh').innerText()).replace(/[\u{E01E0}-\u{E01EF}]/gu, '')).toBe('螺的舌頭上有好幾千顆小牙齒。')
  await expect(snail.getByRole('link', { name: /Source/ })).toHaveAttribute('href', /^https:\/\//)
  // Every card's text has its voice clips.
  await expect(page.locator('article.friend .listen')).toHaveCount(FRIENDS.length)
  // The level picker changes every card; the pufferfish's poison line is at 大 only.
  const puffer = page.locator('#card-pufferfish')
  await expect(puffer).not.toContainText('有毒')
  await page.getByRole('button', { name: /大 Big/ }).click()
  await expect(snail.getByText(/叫做「齒舌」/)).toBeVisible()
  await expect(puffer).toContainText('幾乎所有河豚身上都有毒，所以千萬不要自己抓來吃。')
  // See also: four sea animals.
  const also = page.getByRole('navigation', { name: /也看看 See also/ }).locator('a')
  expect(await also.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(['#clownfish', '#seahorse', '#sea-turtle', '#coral-reef'])
  await page.getByRole('link', { name: /← 動物/ }).click()
  await expect(page).toHaveURL(/#animals$/)
  expect(errors).toEqual([])
})

test('a link to one card opens 魚缸裡的朋友 at that card, rings it, and a new link moves to the next card', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/#fish-tank-friends/crab')
  const crab = page.locator('#card-crab')
  await expect(crab).toHaveClass(/picked/)
  await expect(crab).toHaveAttribute('aria-current', 'true')
  await expect(crab).toBeInViewport()
  await expect(page.locator('article.friend.picked')).toHaveCount(1)
  // The card also gets the keyboard focus, so Tab goes on from it.
  await expect(crab).toBeFocused()
  // A link opened before a level was picked uses 中.
  await expect(crab.getByText(/有些螃蟹有鰓也有肺/)).toBeVisible()
  // Another app's next link, in the same tab.
  await page.evaluate(() => { location.hash = 'fish-tank-friends/goldfish' })
  const goldfish = page.locator('#card-goldfish')
  await expect(goldfish).toHaveClass(/picked/)
  await expect(goldfish).toBeInViewport()
  await expect(goldfish).toBeFocused()
  await expect(crab).not.toHaveClass(/picked/)
  // An unknown card still opens the page; a bare page link rings nothing.
  await page.goto('/#fish-tank-friends/unicorn')
  await expect(page.getByRole('heading', { name: /魚缸裡的朋友/ })).toBeVisible()
  await expect(page.locator('article.friend.picked')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('at 小小 a card link is read aloud once: going Back or Forward to it is quiet', async ({ page }) => {
  const clips: string[] = []
  page.on('request', (r) => { if (/\/voice\/\w+\.mp3$/.test(r.url())) clips.push(r.url()) })
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.evaluate(() => { location.hash = 'fish-tank-friends/crab' })
  await expect(page.locator('#card-crab')).toHaveClass(/picked/)
  await expect.poll(() => clips.length).toBeGreaterThan(0)
  await page.evaluate(() => { location.hash = 'fish-tank-friends/goldfish' })
  await expect(page.locator('#card-goldfish')).toHaveClass(/picked/)
  await expect.poll(() => clips.length).toBeGreaterThan(1)
  const heard = clips.length
  // Back to the crab, then Forward to the goldfish: both were read already.
  await page.goBack()
  await expect(page.locator('#card-crab')).toHaveClass(/picked/)
  await page.goForward()
  await expect(page.locator('#card-goldfish')).toHaveClass(/picked/)
  await page.waitForTimeout(1500)
  expect(clips.length).toBe(heard)
  // A link followed again is a new visit, and is read again.
  await page.evaluate(() => { location.hash = 'fish-tank-friends/crab' })
  await expect.poll(() => clips.length).toBeGreaterThan(heard)
})

// 注音 at 小小 (Hank, 2026-12-30): the 注音粉圓 font draws it, a variation selector picks the checked
// reading of a 破音字, and a remembered switch turns it off. 中 and 大 have none, and never load the font.
test('at 小小 the topic shows 注音 with checked readings, a remembered switch turns it off, and 中 has none', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const fonts: string[] = []
  page.on('request', (r) => { if (r.url().includes('/fonts/')) fonts.push(r.url()) })
  await page.goto('/')
  await page.getByRole('button', { name: /中 Middle/ }).click()
  await page.goto('/#seed-sprout')
  await expect(page.locator('.stage svg.scene')).toBeVisible()
  await expect(page.locator('.zy')).toHaveCount(0)
  await expect(page.locator('.zy-switch')).toHaveCount(0)
  expect(fonts).toEqual([])
  await page.getByRole('button', { name: /小小 Little/ }).click()
  // 長 in 長成 reads ㄓㄤˇ, the font's 2nd reading, so a selector (U+E01E1) follows it.
  const title = page.locator('.card h1 .zy')
  await expect(title).toHaveText('種子怎麼長\u{E01E1}成植物？')
  await expect(page.locator('.fact-zh .zy')).toBeVisible()
  await expect(page.locator('.quiz-q .zy')).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.fonts.check('44px BpmfHuninn', '種'))).toBe(true)
  expect(fonts.length).toBeGreaterThan(0)
  // The switch turns it off, and the choice survives a reload.
  await page.getByRole('button', { name: /注音 開 On/ }).click()
  await expect(page.locator('.zy')).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('button', { name: /注音 關 Off/ })).toBeVisible()
  await expect(page.locator('.zy')).toHaveCount(0)
  await page.getByRole('button', { name: /注音 關 Off/ }).click()
  await expect(title).toBeVisible()
  // The quiz reply has 注音 too.
  await page.locator('.quiz button.answer').first().click()
  await expect(page.locator('.result .zy')).toBeVisible()
  // So do the picture cards: the page title, each card's name and its fact.
  await page.goto('/#fish-tank-friends')
  await expect(page.locator('.cards-title .zy')).toHaveText('魚缸裡的朋友')
  await expect(page.locator('article.friend h2 .zy')).toHaveCount(9)
  await expect(page.locator('article.friend .fact-zh .zy')).toHaveCount(9)
  expect(errors).toEqual([])
})

// PhET sims (option C, Hank 2026-12-30): our own CC BY copies, at 中 and 大 only, loaded only after a tap,
// over the whole page, with PhET's credit line, and contacting no other server.
test('at 中 a physics topic has a PhET sim that loads only after a tap, contacts no other server, and closes', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const sims: string[] = []
  const outside: string[] = []
  page.on('request', (r) => {
    const u = r.url()
    if (u.includes('/phet/') && u.includes('.html')) sims.push(u)
    if (!/^(https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/|data:|blob:)/.test(u)) outside.push(u)
  })
  await page.goto('/')
  await page.getByRole('button', { name: /中 Middle/ }).click()
  await page.goto('/#magnets')
  const card = page.getByRole('region', { name: '試試看 Try it' })
  await card.scrollIntoViewIfNeeded()
  await expect(card.locator('img')).toBeVisible()
  expect(sims).toEqual([])
  await card.getByRole('button', { name: /打開互動模擬/ }).click()
  const sim = page.getByRole('dialog', { name: /磁鐵與羅盤/ })
  await expect(sim).toBeVisible()
  await expect(sim.locator('iframe')).toHaveAttribute('src', /\/phet\/magnet-and-compass-1\.0\.5\.html\?locale=zh_TW&yotta=false&allowLinks=false/)
  await expect(sim.getByText(/licensed under CC BY 4\.0 \(https:\/\/phet\.colorado\.edu\)/)).toBeVisible()
  // The sim draws its own screen in Chinese.
  await expect(page.frameLocator('.sim-over iframe').getByText('羅盤').first()).toBeVisible({ timeout: 30_000 })
  expect(sims).toHaveLength(1)
  // The sim runs sandboxed, and the keyboard focus cannot reach the page behind it (review-phet F1, F2).
  await expect(sim.locator('iframe')).toHaveAttribute('sandbox', 'allow-scripts')
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Shift+Tab')
    expect(await page.evaluate(() => document.getElementById('root')?.contains(document.activeElement))).toBe(false)
  }
  // The tests run on an upright phone (390 × 844): the sim asks to turn it sideways, and the ask goes when it is (F6).
  await expect(sim.getByText('Turn your phone sideways')).toBeVisible()
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(sim.getByText('Turn your phone sideways')).toBeHidden()
  await page.setViewportSize({ width: 390, height: 844 })
  await sim.getByRole('button', { name: /關閉 Close/ }).focus()
  await page.keyboard.press('Escape')
  await expect(sim).toHaveCount(0)
  await expect(card.getByRole('button', { name: /打開互動模擬/ })).toBeFocused()
  expect(outside).toEqual([])
  // 小小 shows no sim.
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await expect(page.getByRole('region', { name: '試試看 Try it' })).toHaveCount(0)
  expect(errors).toEqual([])
})
