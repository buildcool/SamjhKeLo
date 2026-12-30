import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
const LANGS = ['en', 'hi', 'bolchaal', 'hinglish'];
const lang = (p: Page, l: string) => p.evaluate((x) => { document.querySelector<HTMLElement>(`[data-pref=lang][data-v=${x}]`)!.click(); }, l);
/** Things that a person would see as broken. */
const broken = (l: string) => {
  const out: string[] = []; const wide = document.documentElement.scrollWidth - innerWidth; if (wide > 0) out.push(`wider than the screen by ${wide}`);
  for (const b of document.querySelectorAll<HTMLElement>('main button,main .btn')) if (b.offsetParent) { if (b.scrollWidth > b.clientWidth + 1) out.push(`cut: ${b.innerText}`); if (b.getBoundingClientRect().height < 44) out.push(`too small: ${b.innerText}`); }
  if (l === 'en' || l === 'hinglish') for (const n of document.querySelectorAll('main *')) if (!n.children.length && /[\u0900-\u097F]/.test(n.textContent!) && n.getClientRects().length) out.push(`Hindi letters: ${n.textContent}`);
  return out;
};

for (const area of ['', 'life/']) test(`the game: 10 situations, 2 marks each, and a full round gives 20 /${area}`, async ({ page }) => {
  const e: string[] = []; page.on('pageerror', (x) => e.push(x.message)); await page.goto(`${area}safe/spot/`); await lang(page, 'en');
  const seen = new Set<string>(); let tricks = 0;
  for (let i = 1; i <= 10; i++) {
    const s = page.locator('[data-spot]:visible'); await expect(s).toHaveCount(1); await expect(page.locator('[data-at]')).toHaveText(String(i)); await expect(s.locator('.ln').first()).toBeDisabled();
    const x = await s.evaluate((n: HTMLElement) => ({ id: n.dataset.spot!, trick: n.dataset.trick!, show: n.dataset.show!.split(',')[0]! })); seen.add(x.id); tricks += +x.trick;
    await page.locator(`[data-say="${x.trick}"]`).click(); await expect(page.locator('[data-p2=tap]')).toBeVisible(); await s.locator(`[data-ln="${x.show}"]`).click();
    await expect(page.locator('[data-p2=hit]')).toBeVisible(); await expect(page.locator(`[data-why="${x.id}"]`)).toBeVisible(); await expect(page.locator('[data-marks]')).toHaveText(String(i * 2)); await expect(s.locator('.miss')).toHaveCount(0);
    await page.locator('[data-next]').click();
  }
  expect(seen.size).toBe(10); expect(tricks).toBe(7); await expect(page.locator('[data-total]')).toHaveText('20/20'); await expect(page.locator('[data-r=top]')).toBeVisible(); await expect(page.locator('[data-link]:visible')).toHaveCount(0);
  const a = page.locator('[data-dare]'); await a.evaluate((x) => { x.addEventListener('click', (v) => v.preventDefault()); (x as HTMLElement).click(); }); expect(decodeURIComponent((await a.getAttribute('href'))!)).toContain('I got 20 of 20 marks');
  await page.locator('[data-again]').click(); await expect(page.locator('[data-at]')).toHaveText('1'); await expect(page.locator('[data-marks]')).toHaveText('0'); await expect(page.locator('.pips [data-m]')).toHaveCount(0); expect(e).toEqual([]);
});

test('the game: wrong answers show the right line and the tricks to read', async ({ page }) => {
  await page.goto('safe/spot/'); await lang(page, 'bolchaal'); let read = 0;
  for (let i = 0; i < 10; i++) {
    const s = page.locator('[data-spot]:visible'); const x = await s.evaluate((n: HTMLElement) => { const ok = n.dataset.show!.split(','); return { trick: n.dataset.trick!, bad: [...n.querySelectorAll<HTMLElement>('.ln')].map((l) => l.dataset.ln!).find((k) => !ok.includes(k))! }; }); read += +x.trick;
    await page.locator(`[data-say="${1 - +x.trick}"]`).click(); await s.locator(`[data-ln="${x.bad}"]`).click(); await expect(s.locator('.miss')).toHaveCount(1); expect(await s.locator('.hit').count()).toBeGreaterThan(0); await page.locator('[data-next]').click();
  }
  await expect(page.locator('[data-total]')).toHaveText('0/20'); await expect(page.locator('[data-r=low]')).toBeVisible(); await expect(page.locator('[data-link]:visible')).toHaveCount(read);
});

for (const area of ['', 'life/']) test(`every situation of the game fits the screen in 4 styles /${area}`, async ({ page }) => {
  await page.goto(`${area}safe/spot/`); await page.evaluate(() => { document.querySelectorAll<HTMLElement>('[data-spot]').forEach((s) => { s.hidden = false; }); });
  for (const l of LANGS) { await lang(page, l); expect(await page.evaluate(broken, l), l).toEqual([]); }
});

test('first-hour help: 5 troubles, opened by tap or by link, in 4 styles', async ({ page }) => {
  await page.goto('safe/help/#policy'); await expect(page.locator('[data-t=policy]')).toHaveAttribute('aria-pressed', 'true'); await expect(page.locator('[data-panel]:visible')).toHaveCount(1);
  for (const id of ['money', 'hospital', 'claim', 'policy', 'papers']) { await page.locator(`[data-t=${id}]`).click(); await expect(page.locator(`[data-panel=${id}]`)).toBeVisible(); await expect(page).toHaveURL(new RegExp(`#${id}$`)); for (const l of LANGS) { await lang(page, l); expect(await page.evaluate(broken, l), `${id} ${l}`).toEqual([]); } }
  await page.locator('[data-t=money]').click(); await expect(page.locator('[data-panel=money] a[href="tel:1930"]')).toBeVisible();
  await page.goto('safe/tricks/fake-hospital-number/'); await page.locator('a[href*="safe/help/#"]').click(); await expect(page.locator('[data-panel=money]')).toBeVisible();
});

test('the safety card can be saved as a picture and printed alone', async ({ page }) => {
  await page.goto('safe/help/'); await lang(page, 'hi'); await page.evaluate(() => { Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true }); window.print = () => { (window as unknown as { printed: string }).printed = document.documentElement.dataset.print!; }; });
  const [file] = await Promise.all([page.waitForEvent('download'), page.locator('[data-save]').click()]); expect(file.suggestedFilename()).toBe('samjhkelo-safety-card.jpg'); expect(readFileSync((await file.path())!).length).toBeGreaterThan(60000);
  await page.locator('[data-print]').click(); expect(await page.evaluate(() => (window as unknown as { printed: string }).printed)).toBe('card'); await page.emulateMedia({ media: 'print' }); await expect(page.locator('.scard')).toBeVisible(); await expect(page.locator('.trb')).toBeHidden(); await expect(page.locator('h1')).toBeHidden();
});
