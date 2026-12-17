import { expect, test } from '@playwright/test'
import { type CategoryId, topicsIn } from '../src/content/index.ts'

test('a child opens Space, steps through facts, switches to 3D and answers the quiz', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto('/')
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

test('every topic page opens and shows its scene without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  const categories = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
  expect(categories.length).toBe(9)
  for (const c of categories) {
    await page.goto(`/${c}`)
    const topics = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
    // The page shows exactly the topics in src/content (the unit test checks the planned count per category).
    expect(topics, String(c)).toEqual(topicsIn(c!.slice(1) as CategoryId).map((t) => `#${t.id}`))
    for (const t of topics) {
      await page.goto(`/${t}`)
      await expect(page.locator('.stage svg.scene'), String(t)).toBeVisible()
      for (let i = 0; i < 2; i++) await page.getByRole('button', { name: /下一個 Next/ }).click()
    }
  }
  expect(errors).toEqual([])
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
