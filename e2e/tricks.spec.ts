import { expect, test, type Page } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
const ids = (d: string) => readdirSync(`src/content/${d}`).flatMap((f) => [...readFileSync(`src/content/${d}/${f}`, 'utf8').matchAll(/^ {4}id: '([a-z-]+)'/gm)].map((m) => m[1]!));
const IDS = ids('tricks'), LIFE_IDS = ids('life-tricks');
const LANGS = ['en', 'hi', 'bolchaal', 'hinglish'];
const lang = (p: Page, l: string) => p.evaluate((x) => { document.querySelector<HTMLElement>(`[data-pref=lang][data-v=${x}]`)!.click(); }, l);

for (const [area, IDS] of [['', ids('tricks')], ['life/', LIFE_IDS]] as const) test(`every trick: opens cleanly in 4 styles, and each bubble holds its words /${area}`, async ({ page }) => {
  test.setTimeout(120000); expect(IDS.length).toBeGreaterThan(7);
  const e: string[] = []; page.on('pageerror', (x) => e.push(x.message)); page.on('response', (r) => { if (r.status() >= 400) e.push(`${r.status()} ${r.url()}`); });
  for (const id of IDS) {
    await page.goto(`${area}safe/tricks/${id}/`); await page.evaluate(() => document.fonts.ready);
    for (const l of LANGS) {
      await lang(page, l);
      const r = await page.evaluate(async (x) => {
        // Hindi letters are a second font file. It starts to load only now, so wait for it before measuring.
        await Promise.all([...document.querySelectorAll(`.strip g.l.${x} text`)].map((n) => { const s = getComputedStyle(n); return document.fonts.load(`${s.fontWeight} 20px ${s.fontFamily}`, n.textContent!); })); await document.fonts.ready;
        const out: string[] = []; const wide = document.documentElement.scrollWidth - innerWidth; if (wide > 0) out.push(`wider than the screen by ${wide}`);
        for (const g of document.querySelectorAll<SVGGElement>(`.strip g.l.${x}`)) { const t = g.querySelector('text')?.getBBox(), p = g.querySelector('path')?.getBBox(); if (t && p && (t.x < p.x + 8 || t.x + t.width > p.x + p.width - 8 || p.x < 0 || p.y < 0)) out.push(`words do not fit the bubble: ${g.textContent}`); }
        for (const b of document.querySelectorAll<HTMLElement>('button,.btn')) if (b.offsetParent && b.scrollWidth > b.clientWidth + 1) out.push(`cut: ${b.innerText}`);
        for (const b of document.querySelectorAll<HTMLElement>('main button,main .btn')) if (b.offsetParent && b.getBoundingClientRect().height < 44) out.push(`too small: ${b.innerText}`);
        if (x === 'en' || x === 'hinglish') for (const n of document.querySelectorAll('main *')) if (!n.children.length && /[\u0900-\u097F]/.test(n.textContent!) && n.getClientRects().length) out.push(`Hindi letters: ${n.textContent}`);
        return out;
      }, l);
      expect(r, `${id} ${l}`).toEqual([]);
    }
  }
  expect(e).toEqual([]);
});

test('the story moves one step at a time, and Watch again starts from the beginning', async ({ page }) => {
  await page.goto('safe/tricks/bill-grows/'); await lang(page, 'en');
  const strip = page.locator('.strip'), next = page.locator('[data-next]'); const opacity = (s: string) => strip.locator(s).first().evaluate((x) => +getComputedStyle(x).opacity);
  await expect(page.locator('[data-tx="0"]')).toBeVisible(); await expect(page.locator('[data-tx="1"]')).toBeHidden();
  await next.click(); await expect(strip).toHaveAttribute('data-step', '1'); await expect(page.locator('[data-tx="1"]')).toBeVisible(); await expect(page.locator('[data-tx="0"]')).toBeHidden();
  await next.click(); await expect(next).toHaveText('Watch again', { useInnerText: true }); await expect.poll(() => opacity('.k:has(.talk)')).toBe(0);
  await next.click(); await expect(strip).toHaveAttribute('data-step', '0'); await expect.poll(() => opacity('.k:has(.talk)')).toBe(1);
  await page.locator('[data-to="2"]').click(); await expect(page.locator('[data-to="2"]')).toHaveAttribute('aria-pressed', 'true');
  await page.evaluate(() => { document.querySelector<HTMLElement>('[data-pref=layout][data-v=all]')!.click(); }); for (const i of [0, 1, 2]) await expect(page.locator(`[data-tx="${i}"]`)).toBeVisible();
});

test('groups can be opened by link, and the tricks I know are counted', async ({ page }) => {
  await page.goto('safe/tricks/'); const n = await page.locator('.chats>li:visible').count(); expect(n).toBe(IDS.length);
  await page.locator('[data-g=hospital]').click(); await expect(page.locator('.chats>li:visible')).toHaveCount(11); await expect(page).toHaveURL(/#hospital$/);
  await page.goto('safe/tricks/pay-twice/'); await page.locator('.tick').click(); await page.locator('.from a').click();
  await expect(page.locator('[data-g=hospital]')).toHaveAttribute('aria-pressed', 'true'); await expect(page.locator('[data-known]')).toHaveText(`1/${n}`); await expect(page.locator('.chats .done')).toHaveCount(1);
});

test('life tricks: own list, own ticks, words and pages of life insurance', async ({ page }) => {
  await page.goto('life/safe/tricks/'); await expect(page.locator('.chats>li:visible')).toHaveCount(LIFE_IDS.length); await page.locator('[data-g=agent]').click(); await expect(page.locator('.chats>li:visible')).toHaveCount(3);
  await page.goto('life/safe/tricks/hidden-fact/'); await page.locator('.tick').click(); for (const h of await page.locator('main a[href*="/safe/"],main a[href*="/learn/"]').evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).pathname))) expect(h).toContain('/life/');
  await page.goto('life/safe/tricks/'); await expect(page.locator('[data-known]')).toHaveText(`1/${LIFE_IDS.length}`); await page.goto('safe/tricks/'); await expect(page.locator('[data-known]')).toHaveText(`0/${IDS.length}`);
});

test('a trick goes to WhatsApp as words or as a picture', async ({ page }) => {
  await page.goto('safe/tricks/blank-form/'); await lang(page, 'hinglish'); const a = page.locator('[data-send]');
  await a.evaluate((x) => { x.addEventListener('click', (e) => e.preventDefault()); (x as HTMLElement).click(); }); const text = decodeURIComponent((await a.getAttribute('href'))!);
  expect(text).toContain('*Khaali kaagaz par sign*'); expect(text).toContain('Woh bolte hain: "Bas sign kar do. Baaki hum bhar denge."'); expect(text).toContain('safe/tricks/blank-form/');
  await page.evaluate(() => { Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true }); });
  const [file] = await Promise.all([page.waitForEvent('download'), page.locator('[data-pic]').click()]); expect(file.suggestedFilename()).toBe('samjhkelo-blank-form.jpg'); expect(readFileSync((await file.path())!).length).toBeGreaterThan(60000);
});

test('Listen reads the story and moves the picture along', async ({ page }) => {
  await page.addInitScript(() => { const said: string[] = []; class U { onend?: () => void; constructor(public text: string) {} } Object.assign(window, { said, SpeechSynthesisUtterance: U }); Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [{ lang: 'hi-IN', localService: true }, { lang: 'en-IN', localService: true }], cancel: () => { /* nothing */ }, speak: (u: U) => { said.push(`${document.querySelector<HTMLElement>('.strip')!.dataset.step}: ${u.text}`); setTimeout(() => u.onend?.(), 5); } } }); });
  await page.goto('safe/tricks/extra-days/'); await lang(page, 'en'); await page.locator('[data-aloud] button').click();
  await expect(page.locator('[data-aloud] button')).toHaveAttribute('aria-pressed', 'false'); const said = await page.evaluate(() => (window as unknown as { said: string[] }).said);
  expect(said[0]).toContain('0: "Stay 2 more days.'); expect(said.some((s) => s.startsWith('1: Every extra day'))).toBe(true); expect(said.at(-1)).toMatch(/^2: /);
});
test('every trick has a Hindi video with captions', async ({ page }) => {
  for (const id of IDS) {
    await page.goto(`safe/tricks/${id}/`); await expect(page.locator('video')).toHaveCount(1);
    const files = await page.locator('video').evaluate((v: HTMLVideoElement) => [v.poster, ...[...v.querySelectorAll('source,track')].map((x) => (x as HTMLSourceElement).src)]); expect(files).toHaveLength(4);
    for (const f of files) expect((await page.request.head(f)).status(), f).toBe(200);
  }
});
