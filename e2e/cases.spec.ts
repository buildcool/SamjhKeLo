import { expect, test, type Page } from '@playwright/test';
const lang = (p: Page, l: string) => p.evaluate((x) => { document.querySelector<HTMLElement>(`[data-pref=lang][data-v=${x}]`)!.click(); }, l);
const shown = (p: Page) => p.locator('.yr li:visible').count();

test('the big cases come first, and the choices work together', async ({ page }) => {
  await page.goto('safe/cases/'); await lang(page, 'en'); const n = page.locator('[data-n]');
  const total = await page.locator('.yr li').count(), big = await shown(page); expect(total).toBeGreaterThan(90); expect(big).toBeLessThan(35); await expect(n).toHaveText(String(big));
  await page.locator('[data-w=all]').click(); expect(await shown(page)).toBe(total); await expect(page.locator('[data-w=big]')).toHaveAttribute('aria-pressed', 'false');
  let sum = 0; for (const k of ['1', '2', '3']) { await page.locator(`.cfl [data-k="${k}"]`).click(); sum += await shown(page); } expect(sum).toBe(total); await page.locator('.cfl [data-k="0"]').click();
  await page.locator('[data-w=hospital]').click(); const h = await shown(page); await expect(page.locator('[data-w=hospital]')).toContainText(`(${h})`); await expect(n).toHaveText(String(h));
  expect(await page.locator('.yr:visible').evaluateAll((y) => y.filter((x) => !x.querySelector('li:not([hidden])')).length)).toBe(0);
});
test('a word finds cases in all 4 styles', async ({ page }) => {
  await page.goto('safe/cases/'); const q = page.locator('[data-q]');
  for (const w of ['Goa', 'गोवा', 'goa']) { await q.fill(w); await expect(page.locator('#goa-number')).toBeVisible(); expect(await shown(page)).toBeLessThan(6); }
  await q.fill('zzzz'); expect(await shown(page)).toBe(0); await expect(page.locator('[data-none]')).toBeVisible(); await q.fill(''); await expect(page.locator('[data-none]')).toBeHidden();
});
test('a link opens one case with its picture, and the money chart leads to its case', async ({ page }) => {
  await page.goto('safe/cases/#kerala-bill'); await lang(page, 'bolchaal'); const c = page.locator('#kerala-bill');
  await expect(c.locator('details')).toHaveAttribute('open', ''); await expect(c.locator('.cpic svg')).toBeVisible(); await expect(c.locator('.btn')).toBeInViewport(); await expect(c).toBeInViewport();
  await page.locator('.won a').first().click(); const o = page.locator('.yr li.on'); await expect(o).toHaveCount(1); await expect(o.locator('details')).toHaveAttribute('open', ''); await expect(o.locator('summary')).toBeInViewport();
  await page.goto('safe/cases/#bank'); await expect(page.locator('[data-w=bank]')).toHaveAttribute('aria-pressed', 'true');
});
test('every picture of a case exists, and nothing is loaded before a case is opened', async ({ page, request }) => {
  const got: string[] = []; page.on('request', (r) => { if (r.url().includes('/pic/')) got.push(r.url()); });
  await page.goto('safe/cases/'); await page.waitForLoadState('networkidle'); expect(got).toEqual([]);
  const urls = await page.locator('.cpic[data-pic]').evaluateAll((a) => [...new Set(a.map((x) => (x as HTMLElement).dataset.pic!))]); expect(urls.length).toBeGreaterThan(25);
  for (const u of urls) { const r = await request.get(u); expect(r.status(), u).toBe(200); expect(await r.text()).toMatch(/^<svg/); }
});
test('all opened cases fit the screen in every style', async ({ page }) => {
  await page.goto('safe/cases/'); await page.locator('[data-w=all]').click(); await page.locator('.yr details').evaluateAll((d) => d.forEach((x) => { (x as HTMLDetailsElement).open = true; }));
  for (const l of ['en', 'hi', 'bolchaal', 'hinglish']) {
    await lang(page, l);
    expect(await page.evaluate((x) => { const out: string[] = []; const w = document.documentElement.scrollWidth - innerWidth; if (w > 0) out.push(`wider by ${w}`); for (const b of document.querySelectorAll<HTMLElement>('main button,main .btn,main summary,.won a')) if (b.offsetParent && (b.scrollWidth > b.clientWidth + 1 || b.getBoundingClientRect().height < 44)) out.push(b.innerText); if (x === 'en' || x === 'hinglish') for (const n of document.querySelectorAll('main *')) if (!n.children.length && /[\u0900-\u097F]/.test(n.textContent!) && n.getClientRects().length) out.push(`Hindi letters: ${n.textContent}`); return out; }, l), l).toEqual([]);
  }
});
test('text view has no pictures', async ({ page }) => { await page.goto('safe/cases/#kerala-bill'); await page.evaluate(() => { document.querySelector<HTMLElement>('[data-pref=view][data-v=text]')!.click(); }); await expect(page.locator('#kerala-bill .cpic')).toBeHidden(); await expect(page.locator('#kerala-bill .cb p').first()).toBeVisible(); });
test.describe('without scripts', () => { test.use({ javaScriptEnabled: false }); test('all cases can be read', async ({ page }) => { await page.goto('safe/cases/'); expect(await page.locator('.yr li:visible').count()).toBeGreaterThan(90); }); });
