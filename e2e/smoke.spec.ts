import { expect, test } from '@playwright/test'

test('a child opens Space, steps through facts, switches to 3D and answers the quiz', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto('/')
  await expect(page.getByRole('button', { name: /恐龍/ })).toBeDisabled()
  await page.getByRole('button', { name: /宇宙/ }).click()
  await expect(page.getByRole('heading', { name: /太陽和行星/ })).toBeVisible()
  await expect(page.getByText('130 萬個地球')).toBeVisible()

  await page.getByRole('button', { name: /下一個/ }).click()
  await expect(page.getByText(/365 天/)).toBeVisible()

  await page.getByRole('button', { name: '3D' }).click()
  await expect(page.locator('.scene3d canvas')).toBeVisible({ timeout: 20_000 })

  await page.getByRole('button', { name: /一年/ }).click()
  await expect(page.getByRole('status')).toHaveText(/答對了/)

  await page.getByRole('link', { name: /回首頁/ }).click()
  await expect(page.getByRole('heading', { name: /好奇百科/ })).toBeVisible()
  expect(errors).toEqual([])
})

test('the whale page shows its scene', async ({ page }) => {
  await page.goto('/#blue-whale')
  await expect(page.getByRole('img', { name: /藍鯨/ })).toBeVisible()
  await expect(page.getByRole('button', { name: '3D' })).toHaveCount(0)
})

test('a child picks 小小 once, and the app remembers it', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /小小 Little/ }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: /小小 Little/ })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: /宇宙/ }).click()
  await expect(page.getByText('太陽比地球大很多很多。')).toBeVisible()
  await page.getByRole('button', { name: /大 Big/ }).click()
  await expect(page.getByText(/33 萬個地球/)).toBeVisible()
})
