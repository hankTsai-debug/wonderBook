import { test } from '@playwright/test'
// Not a check: saves one picture per fact of every scene, for a person to look at. Run with SHOTS=1.
test.skip(!process.env.SHOTS, 'set SHOTS=1 to save scene pictures')
test('save a picture of every scene', async ({ page }) => {
  test.setTimeout(300_000)
  await page.setViewportSize({ width: 820, height: 1000 })
  await page.goto('/')
  await page.getByRole('button', { name: /中 Middle/ }).click()
  const cats = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
  for (const c of cats) {
    await page.goto(`/${c}`)
    const topics = await page.locator('nav.tiles a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
    // A topic page lists the topics inside it (太空站裡面); those are saved too.
    for (let k = 0; k < topics.length; k++) {
      const t = topics[k]
      await page.goto(`/${t}`)
      topics.push(...await page.locator('nav.inside a.tile').evaluateAll((as) => as.map((a) => a.getAttribute('href'))))
      for (let i = 0; i < 3; i++) {
        await page.waitForTimeout(1200)
        await page.locator('.stage').screenshot({ path: `${process.env.SHOTS}/${String(t).slice(1)}-${i}.png` })
        if (i < 2) await page.getByRole('button', { name: /下一個 Next/ }).click()
      }
    }
  }
})
