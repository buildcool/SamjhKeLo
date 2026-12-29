import { expect, test, type Page } from '@playwright/test';
const look = (p: Page) => p.evaluate(() => ({ bg: getComputedStyle(document.body).backgroundColor, bar: [...document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')].filter((m) => matchMedia(m.media).matches).map((m) => m.content).join() }));
/** The computer that publishes draws letters a little wider than others. Here we stretch them, so that a tight spot shows up before publishing. */
const stretch = (p: Page) => process.env.CI ? null : p.addStyleTag({ content: 'body,button,.btn{letter-spacing:.35px!important}' });
const DAY = { bg: 'rgb(255, 255, 255)', bar: '#ffd02e' }, NIGHT = { bg: 'rgb(15, 23, 21)', bar: '#1d4340' };
const pick = async (p: Page, v: string) => { await p.click('[popovertarget=theme].tbtn'); await p.click(`#theme [data-v=${v}]`); await expect(p.locator('#theme')).toBeHidden(); };
test('light, dark or same as the device: chosen on top, kept after a reload and on other pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' }); await page.goto(''); expect(await look(page), 'light for a new visitor, also on a dark phone').toEqual(DAY); await page.emulateMedia({ colorScheme: 'light' });
  await pick(page, 'dark'); expect(await look(page)).toEqual(NIGHT); await page.goto('safe/claim/'); expect(await look(page)).toEqual(NIGHT); await page.goto('policies/'); expect(await look(page)).toEqual(NIGHT);
  await page.emulateMedia({ media: 'print' }); expect((await look(page)).bg).toBe(DAY.bg);
  await page.emulateMedia({ media: null, colorScheme: 'dark' }); await pick(page, 'light'); expect(await look(page)).toEqual(DAY); await page.reload(); expect(await look(page)).toEqual(DAY);
  await pick(page, 'device'); expect(await look(page)).toEqual(NIGHT); await page.emulateMedia({ colorScheme: 'light' }); expect(await look(page)).toEqual(DAY);
});
test('the same choice is in the settings, and choosing it does not lose the language', async ({ page }) => {
  await page.goto('learn/co-pay/'); await page.click('.ask1st [data-v=hinglish]'); await page.click('.top [popovertarget=prefs]'); await page.click('#prefs [data-pref=theme][data-v=dark]');
  await expect(page.locator('#theme [data-v=dark]')).toHaveAttribute('aria-pressed', 'true'); await page.reload(); expect(await page.evaluate(() => ({ ...document.documentElement.dataset }))).toMatchObject({ theme: 'dark', lang: 'hinglish' });
});
test('the top bar fits small phones in 4 languages, also with large text', async ({ page }) => {
  await page.goto('learn/'); await stretch(page); await page.evaluate(() => document.fonts.ready);
  for (const w of [320, 360, 480, 760, 830, 900, 1001, 1101, 1280]) { await page.setViewportSize({ width: w, height: 800 }); for (const size of ['normal', 'big']) for (const l of ['en', 'hi', 'bolchaal', 'hinglish']) {
    const bad = await page.evaluate(([s, x]) => { const d = document.documentElement; d.dataset.size = s; d.dataset.lang = x; const r = [...document.querySelectorAll<HTMLElement>('.top>.brand,.top>button')]; const b = r.map((e) => e.getBoundingClientRect()); return r.filter((e, i) => e.scrollWidth > e.clientWidth + 1 || b[i]!.right > innerWidth || (i > 0 && b[i - 1]!.right > b[i]!.left)).map((e) => e.className || 'settings'); }, [size, l]);
    expect(bad, `${w} ${size} ${l}`).toEqual([]); }
    const nav = (await page.locator('.tabs').boundingBox())!; if (nav.y > 100) expect([nav.x, nav.width], `bottom menu ${w}`).toEqual([0, w]); }
});
test('every button has an icon, a picture or a number. Only answers, days and languages are plain words', async ({ page }) => {
  for (const p of ['', 'learn/room-rent/', 'try/bill/', 'try/timeline/', 'choose/save/', 'choose/questions/', 'safe/tricks/', 'safe/tricks/bill-grows/', 'safe/cases/', 'safe/spot/', 'safe/help/', 'safe/news/', 'safe/claim/', 'safe/traps/', 'safe/xray/', 'practice/', 'policies/', 'about/']) {
    await page.goto(p); expect(await page.evaluate(() => [...document.querySelectorAll('button,.btn')].filter((e) => !e.matches('[data-a],.ln,[data-pref=lang],[data-ll],[data-after],[data-key]') && !e.querySelector('svg,b,i') && getComputedStyle(e, '::before').content === 'none').map((e) => e.outerHTML.slice(0, 90))), p).toEqual([]);
  }
});
test('no word is cut on small phones, also with large text', async ({ page }) => {
  for (const p of ['', 'learn/room-rent/', 'try/bill/', 'try/timeline/', 'choose/questions/', 'safe/tricks/bill-grows/', 'safe/cases/', 'safe/news/', 'safe/claim/', 'safe/xray/', 'policies/']) { await page.goto(p); await stretch(page); await page.evaluate(() => document.fonts.ready);
    for (const w of [320, 360, 412]) { await page.setViewportSize({ width: w, height: 800 }); expect(await page.evaluate(() => { const d = document.documentElement, bad: string[] = []; for (const s of ['normal', 'big']) for (const l of ['en', 'hi', 'bolchaal', 'hinglish']) { d.dataset.size = s; d.dataset.lang = l; document.querySelectorAll<HTMLElement>('button,.btn').forEach((e) => { if (e.offsetParent && e.scrollWidth > e.clientWidth + 1) bad.push(`${s} ${l} ${e.innerText}`); }); if (d.scrollWidth > innerWidth) bad.push(`${s} ${l} page is wider`); } return bad; }), `${p} ${w}`).toEqual([]); } }
});
