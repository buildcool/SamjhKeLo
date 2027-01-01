import { readdirSync, readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

const IDS = readdirSync('src/content/terms').map((f) => f.replace(/^\d+-|\.ts$/g, ''));
const PAGES = ['', 'learn/', 'practice/', 'try/', 'try/bill/', 'try/timeline/', 'choose/', 'choose/save/', 'choose/questions/', 'safe/', 'safe/tricks/', 'safe/cases/', 'safe/xray/', 'safe/traps/', 'safe/claim/', 'safe/news/', 'policies/', ...IDS.map((i) => `learn/${i}/`)];
const LIFE_IDS = readdirSync('src/content/life').flatMap((f) => [...readFileSync(`src/content/life/${f}`, 'utf8').matchAll(/^ {4}id: '([a-z0-9-]+)'/gm)].map((m) => m[1]!));
PAGES.push('life/', 'life/try/', 'life/try/cover/', 'life/try/family/', 'life/try/months/', 'life/learn/', 'life/practice/', 'life/choose/', 'life/choose/save/', 'life/choose/questions/', 'life/safe/', 'life/safe/traps/', 'life/safe/claim/', 'life/safe/news/', 'life/safe/tricks/', 'life/safe/cases/', 'life/safe/xray/', ...LIFE_IDS.map((i) => `life/learn/${i}/`));
const LANGS = ['en', 'hi', 'bolchaal', 'hinglish'];
const errors = (p: Page) => { const e: string[] = []; p.on('pageerror', (x) => e.push(x.message)); p.on('response', (r) => { if (r.status() >= 400) e.push(`${r.status()} ${r.url()}`); }); return e; };
const lang = (p: Page, l: string) => p.evaluate((x) => { document.querySelector<HTMLElement>(`[data-pref=lang][data-v=${x}]`)!.click(); }, l);

/** Hindi letters that really show. innerText also gives words of a hidden part of a drawing. */
const shownHindi = () => {
  const out: string[] = [], w = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) if (/[\u0900-\u097F]/.test(n.textContent!.replace(/हिंदी|बोलचाल/g, '')) && n.parentElement!.getClientRects().length) out.push(n.textContent!.trim());
  return out;
};
for (const path of PAGES) test(`opens cleanly in all 4 styles: /${path}`, async ({ page }) => {
  const e = errors(page);
  await page.goto(path);
  for (const l of LANGS) {
    await lang(page, l);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${l}: page is wider than the screen`).toBeLessThanOrEqual(0);
    const h = (await page.locator('h1').innerText()).trim();
    expect(h.length).toBeGreaterThan(1);
    if (l === 'en' || l === 'hinglish') expect(await page.evaluate(shownHindi), l).toEqual([]);
  }
  const cut = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('button,.btn')].filter((b) => b.offsetParent && b.scrollWidth > b.clientWidth + 1).map((b) => b.innerText));
  expect(cut).toEqual([]);
  expect(e).toEqual([]);
});

test('every link works', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const p of ['', 'learn/', 'try/bill/', 'try/timeline/', 'practice/', 'safe/', 'safe/tricks/', 'safe/tricks/bill-grows/', 'safe/cases/', 'safe/traps/', 'safe/claim/', 'safe/news/']) { await page.goto(p); for (const h of await page.locator('a[href^="/"]').evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href))) seen.add(h); }
  for (const h of seen) expect((await request.get(h)).status(), h).toBe(200);
  expect(seen.size).toBeGreaterThan(17);
});

test('settings are kept after a reload, and text view hides pictures', async ({ page }) => {
  await page.goto('learn/room-rent/');
  await page.click('[popovertarget=prefs]:visible');
  await page.click('#prefs [data-pref=lang][data-v=bolchaal]');
  await page.click('#prefs [data-pref=view][data-v=text]');
  await page.click('#prefs .main');
  await expect(page.locator('#prefs')).toBeHidden();
  await page.reload();
  await expect(page.locator('h1')).toHaveText(/रूम रेंट लिमिट/, { useInnerText: true });
  await expect(page.locator('.scene').first()).toBeHidden();
});

test('the policy line changes with the language, and the English original is one tap away', async ({ page }) => {
  await page.goto('learn/renewal/'); await page.locator('.bar button').last().click();
  const line = page.locator('blockquote').first(); const orig = page.locator('.orig');
  await lang(page, 'en'); await expect(line).toHaveText(/renewed during grace period/, { useInnerText: true }); await expect(orig).toBeHidden();
  for (const [l, t] of [['hi', /नवीनीकरण अनुग्रह अवधि/], ['bolchaal', /ग्रेस पीरियड/], ['hinglish', /grace period \(extra dino\)/]] as const) {
    await lang(page, l); await expect(line).toHaveText(t, { useInnerText: true });
    expect(await line.innerText()).not.toContain('all the credits');
  }
  await page.locator('.orig summary').click(); await expect(page.locator('.orig blockquote')).toHaveText(/all the credits/); await expect(page.locator('.orig blockquote')).toBeVisible();
});

test('broken saved data does not break the page', async ({ page }) => {
  const e = errors(page);
  await page.addInitScript(() => { localStorage.setItem('skl-prefs', '{"lang":"xx","view":5'); localStorage.setItem('skl-marks', '"zzz"'); });
  await page.goto(''); await page.goto('learn/co-pay/');
  await expect(page.locator('h1')).toBeVisible(); expect(e).toEqual([]);
});

test('room picture: slider gives the hand-checked sums', async ({ page }) => {
  await page.goto('learn/room-rent/');
  for (const [r, you] of [['5000', '₹0'], ['8000', '₹75,000'], ['15000', '₹1,56,667']] as const) { await page.locator('.viz input').fill(r); await expect(page.locator('.viz [data-y]')).toHaveText(you); }
});

test('top-up looks at each bill alone, super top-up adds them', async ({ page }) => {
  await page.goto('learn/top-up/');
  await expect(page.locator('.viz [data-c]')).toHaveText('₹0');
  await page.click('.viz [data-key=k][data-v="1"]'); await expect(page.locator('.viz [data-c]')).toHaveText('₹3,00,000'); await expect(page.locator('.viz [data-y]')).toHaveText('₹5,00,000');
  await page.locator('.viz input').fill('7'); await expect(page.locator('.viz [data-c]')).toHaveText('₹9,00,000');
  await page.click('.viz [data-key=k][data-v="0"]'); await expect(page.locator('.viz [data-c]')).toHaveText('₹4,00,000');
  await page.goto('learn/deductible/'); await expect(page.locator('.viz [data-y]')).toHaveText('₹3,00,000'); await page.locator('.viz input').fill('0'); await expect(page.locator('.viz [data-y]')).toHaveText('₹0');
});

test('Play runs to the last step and stops', async ({ page }) => {
  await page.clock.install();
  await page.goto('learn/co-pay/');
  await page.click('[data-play]'); await expect(page.locator('.viz [data-y]')).toHaveText('₹0');
  await page.clock.runFor(13000);
  await expect(page.locator('.viz [data-y]')).toHaveText('₹1,50,000'); await expect(page.locator('[data-off]')).toBeVisible();
});

test('a whole lesson: steps, 2 questions, marks saved on the home page', async ({ page }) => {
  await page.goto('learn/sum-insured/');
  const next = page.locator('.bar button').last();
  for (let i = 0; i < 3; i++) await next.click();
  await page.locator('section.on [data-a="1"]').click(); await expect(page.locator('section.on [data-ok]')).toBeVisible();
  await next.click(); await page.locator('section.on [data-a="0"]').click(); await expect(page.locator('section.on [data-bad]')).toBeVisible();
  await page.locator('section.on [data-a="1"]').click({ force: true });
  await next.click(); await expect(page.locator('[data-score]')).toHaveText('1/2'); await expect(next).toBeDisabled();
  await page.goto(''); await expect(page.locator('[data-done=sum-insured] [data-m]')).toHaveText('1/2');
  await page.click('[data-continue]'); await expect(page).toHaveURL(/learn\/premium\//);
});

test('bill machine: hand-checked example', async ({ page }) => {
  await page.goto('try/bill/');
  await expect(page.locator('#machine [data-c]')).toHaveText('₹1,60,000'); await expect(page.locator('#machine [data-y]')).toHaveText('₹1,50,000');
  await page.locator('[data-set]').first().click(); await expect(page.locator('#machine [data-y]')).toHaveText('₹10,000');
});

test('timeline: hand-checked totals for both policies', async ({ page }) => {
  await page.goto('try/timeline/');
  await expect(page.locator('[data-can]')).toHaveText('₹1,09,100'); await expect(page.locator('[data-pocket]')).toHaveText('₹4,600');
  await page.click('[data-after="90"]'); await expect(page.locator('[data-can]')).toHaveText('₹1,05,900'); await expect(page.locator('[data-pocket]')).toHaveText('₹7,800');
  await page.click('[data-story=heart]'); await expect(page.locator('[data-can]')).toHaveText('₹2,66,000');
});

test('practice: 10 questions, marks, and what to learn again', async ({ page }) => {
  await page.goto('practice/');
  for (let i = 0; i < 10; i++) { const f = page.locator('[data-item]:visible fieldset'); const right = await f.getAttribute('data-right'); await f.locator(`[data-a="${i === 0 ? (right === '0' ? 1 : 0) : right}"]`).click(); await page.click('[data-next]'); }
  await expect(page.locator('[data-total]')).toHaveText('9/10'); await expect(page.locator('[data-link]:visible')).toHaveCount(1);
  await page.click('[data-new]'); await expect(page.locator('[data-item]:visible')).toHaveCount(1);
});

test('works without a mouse: buttons are at least 44 px high', async ({ page }) => {
  for (const p of ['', 'learn/not-covered/', 'try/timeline/']) { await page.goto(p); const small = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('button,.btn,input[type=range]')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 44).map((b) => b.outerHTML.slice(0, 80))); expect(small).toEqual([]); }
});

test('phone: the bill result stays on screen while a lower slider moves', async ({ page }) => {
  await page.goto('try/bill/');
  await page.locator('#sumInsured').scrollIntoViewIfNeeded(); await page.locator('#sumInsured').fill('100000');
  await expect(page.locator('#machine [data-y]')).toHaveText('₹2,10,000'); await expect(page.locator('#machine [data-y]')).toBeInViewport({ ratio: 1 });
});

test('every lesson has a video with captions', async ({ page }) => {
  for (const id of IDS) {
    await page.goto(`learn/${id}/`);
    await expect(page.locator('video')).toHaveCount(1);
    for (const src of await page.locator('video track').evaluateAll((t) => t.map((x) => (x as HTMLTrackElement).src))) expect((await page.request.get(src)).status()).toBe(200);
    expect((await page.request.get(await page.locator('video source').evaluate((s) => (s as HTMLSourceElement).src))).status()).toBe(200);
  }
});

test('saving page: prices and years match the hand-worked sums', async ({ page }) => {
  await page.goto('choose/save/');
  await expect(page.locator('[data-less]')).toHaveText('₹4,169');
  await page.locator('[data-age="3"]').click();
  await expect(page.locator('[data-less]')).toHaveText('₹20,630');
  await page.locator('#bill').fill('3000000');
  for (const i of [0, 1]) { await expect(page.locator(`[data-c="${i}"]`)).toHaveText('₹25,00,000'); await expect(page.locator(`[data-y="${i}"]`)).toHaveText('₹5,00,000'); }
  await expect(page.locator('[data-yrs]')).toHaveText('50');
  await page.locator('[data-loss="50000"]').click();
  await expect(page.locator('[data-yrs]')).toHaveText('25');
});

test('question sheet: choices, WhatsApp text and print', async ({ page }) => {
  await page.goto('choose/questions/'); await lang(page, 'hi');
  await expect(page.locator('[data-n]')).toHaveText('9');
  await page.locator('[data-g=baby]').click();
  await expect(page.locator('[data-n]')).toHaveText('11');
  await page.locator('.asks li[data-id="co-pay"] input').uncheck();
  await expect(page.locator('[data-n]')).toHaveText('10');
  const send = page.locator('[data-send]');
  await send.evaluate((a) => { a.addEventListener('click', (e) => e.preventDefault()); (a as HTMLElement).click(); });
  const text = decodeURIComponent((await send.getAttribute('href'))!);
  expect(text).toContain('10. *'); expect(text).not.toContain('11. *'); expect(text).toContain('प्रसूति'); expect(text).not.toContain('को-पे)');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.top')).toBeHidden(); await expect(page.locator('.asks li[data-id="co-pay"]')).toBeHidden(); await expect(page.locator('.asks li[data-id="maternity"] .onlyprint')).toBeVisible();
});

test('trap finder keeps my ticks and sends only those questions', async ({ page }) => {
  await page.goto('safe/traps/'); await lang(page, 'hinglish');
  await expect(page.locator('.tray')).toBeHidden();
  await page.locator('[data-g=no]').click(); await expect(page.locator('.traps>li:visible')).toHaveCount(3);
  await page.locator('[data-id=late] .tick').click(); await page.locator('[data-g=""]').click(); await page.locator('[data-id=co-pay] .tick').click();
  await page.reload(); await expect(page.locator('.tray [data-n]')).toHaveText('2');
  await page.locator('[data-send]').evaluate((a) => a.addEventListener('click', (e) => e.preventDefault())); await page.locator('[data-send]').click();
  const msg = decodeURIComponent((await page.locator('[data-send]').getAttribute('href'))!);
  expect(msg).toContain('Har claim mein ek hissa aapka'); expect(msg).toContain('Kaagaz der se bheje'); expect(msg).not.toContain('robot');
});

test('claim help counts steps, works out dates and writes the letter on the device', async ({ page }) => {
  await page.goto('safe/claim/'); await lang(page, 'en');
  await page.locator('[data-plan=sudden]').click(); await page.locator('[data-panel=sudden] label').first().click(); await expect(page.locator('#claim [data-n]')).toHaveText('1/6');
  await page.reload(); await expect(page.locator('#claim [data-n]')).toHaveText('0/6'); await page.locator('[data-plan=sudden]').click(); await expect(page.locator('#claim [data-n]')).toHaveText('1/6');
  await page.fill('#d1', '2027-01-31'); await expect(page.locator('[data-o=papers]')).toHaveText('2 March 2027'); await expect(page.locator('[data-o=answer]')).toHaveText('17 March 2027');
  await page.fill('#d2', '2027-01-31'); await expect(page.locator('[data-o=open]')).toHaveText('3 March 2027'); await expect(page.locator('[data-o=last]')).toHaveText('31 January 2028');
  await page.fill('#d1', ''); await expect(page.locator('[data-o=papers]')).toHaveText('...');
  const out: string[] = []; page.on('request', (r) => out.push(r.url() + (r.postData() ?? '')));
  await page.fill('[data-f=pol]', 'POL-7788'); await page.locator('[data-why=cut]').click(); await expect(page.locator('[data-letter]')).toContainText('POL-7788'); await expect(page.locator('[data-letter]')).toContainText('every amount that was cut');
  await page.locator('[data-ll=hi]').click(); await expect(page.locator('[data-letter]')).toContainText('शिकायत निवारण अधिकारी');
  expect(out.filter((u) => u.includes('POL-7788'))).toEqual([]);
});

test('rule changes can be filtered by status', async ({ page }) => {
  await page.goto('safe/news/'); for (const k of ['on', 'next', 'talk']) {
    const n = await page.locator(`.news li[data-in=${k}]`).count(), b = page.locator(`#news [data-s=${k}]`); await expect(b).toHaveCount(n ? 1 : 0); if (!n) continue;
    await b.click(); await expect(page.locator('.news li:visible')).toHaveCount(n); await expect(page.locator(`.news li[data-in=${k}]:visible`)).toHaveCount(n);
  }
  await page.locator('#news [data-s=""]').click(); await expect(page.locator('.news li:visible')).toHaveCount(await page.locator('.news li').count());
});
