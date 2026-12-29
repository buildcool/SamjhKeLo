import { expect, test } from '@playwright/test';
const LANGS = ['en', 'hi', 'bolchaal', 'hinglish'];
test('home: a need opens its page, and a friend gets the link in my language', async ({ page }) => {
  await page.goto(''); await expect(page.locator('.needrow a')).toHaveCount(5); await page.locator('.hero [data-v=hinglish]').click();
  const a = page.locator('main [data-tell]'); await a.evaluate((e) => e.addEventListener('click', (x) => x.preventDefault())); await a.click();
  const sent = new URL((await a.getAttribute('href'))!).searchParams.get('text')!; expect(sent).toContain('aasaan shabdon'); expect(sent).toMatch(/SamjhKeLo\/$/);
  await expect(page.locator('[data-install]')).toBeHidden(); await page.locator('.needrow a').nth(3).click(); await expect(page).toHaveURL(/safe\/claim\/$/);
});
test('about and privacy: linked from every page, and nothing is wider than the screen', async ({ page }) => {
  await page.goto('learn/room-rent/'); await page.locator('.foot a[href$="#privacy"]').click(); await expect(page).toHaveURL(/about\/#privacy$/); await expect(page.locator('#privacy h2')).toBeInViewport();
  for (const p of ['about/', '404.html', '']) { await page.goto(p); for (const l of LANGS) { await page.evaluate((x) => { document.documentElement.dataset.lang = x; }, l); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), p + l).toBeLessThanOrEqual(0); } }
});
test('Google gets a list of all open pages, and never the locked one', async ({ request }) => {
  const x = await (await request.get('sitemap.xml')).text(); const all = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);
  expect(all.length).toBeGreaterThan(100); expect(all.some((u) => u.includes('/policies/') || u.includes('404'))).toBe(false); expect(all).toContain('https://buildcool.github.io/SamjhKeLo/about/');
  for (const u of all) expect((await request.get(new URL(u).pathname)).status(), u).toBe(200);
  expect(await (await request.get('robots.txt')).text()).toContain('sitemap.xml');
});
test('a page with a video tells Google about it', async ({ page }) => {
  await page.goto('learn/co-pay/'); const v = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!); expect(v['@type']).toBe('VideoObject');
  expect((await page.request.head(new URL(v.contentUrl).pathname)).status()).toBe(200); expect((await page.request.head(new URL(v.thumbnailUrl).pathname)).status()).toBe(200);
});
test('a first visit from Google: the 4 languages are on top until one is chosen', async ({ page }) => {
  await page.goto('learn/co-pay/'); const row = page.locator('.ask1st'); await expect(row.locator('button')).toHaveCount(4); await expect(row).toBeVisible();
  await row.locator('[data-v=hinglish]').click(); await expect(row).toBeHidden(); expect(await page.evaluate(() => document.documentElement.dataset.lang)).toBe('hinglish');
  await page.goto('safe/claim/'); await expect(row).toBeHidden(); await page.goto(''); await expect(row).toHaveCount(0); await expect(page.locator('main a[href$="/policies/"]')).toHaveCount(0);
});
