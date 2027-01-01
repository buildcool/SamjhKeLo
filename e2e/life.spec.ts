import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
// Term life tools
test('how much cover: numbers, ready families and the way to the tank', async ({ page }) => {
  await page.goto('life/try/cover/');
  await expect(page.locator('[data-need]')).toHaveText('₹1,46,00,000'); await expect(page.locator('[data-gap]')).toHaveText('₹1,40,00,000'); // 9600000 + 3000000 + 2000000 - 1000000 = 13600000, up to 5 lakh
  await page.locator('[data-fam]').nth(1).click(); await expect(page.locator('[data-gap]')).toHaveText('₹40,00,000'); // 25000 x 12 x 15 - 500000
  await page.locator('#savings').fill('20000000'); await expect(page.locator('[data-gap]')).toHaveText('₹0'); await expect(page.locator('[data-none]')).toBeVisible();
  await page.locator('[data-fam]').nth(0).click(); await page.locator('[data-next]').click(); await expect(page.locator('#c')).toHaveValue('14000000'); await expect(page.locator('#y')).toHaveValue('480000');
});
test('the tank: 14 years, fewer when the money lies at home', async ({ page }) => {
  await page.goto('life/try/family/'); await expect(page.locator('[data-n]')).toHaveText('14');
  await page.locator('[data-g="0"]').click(); const n = +(await page.locator('[data-n]').textContent())!; expect(n).toBeLessThan(14); expect(n).toBeGreaterThan(5);
  await page.locator('#l').fill('20000000'); await expect(page.locator('[data-n]')).toHaveText('0');
});
test('5 years of one policy', async ({ page }) => {
  await page.goto('life/try/months/'); const m = page.locator('#m'); const yes = page.locator('[data-c=yes]'), no = page.locator('[data-c=no]');
  await expect(yes).toBeVisible(); await m.fill('40'); await expect(page.locator('[data-w=ok]')).toBeVisible();
  await page.locator('[data-way=restart]').click(); await expect(page.locator('[data-w=check]')).toBeVisible(); await m.fill('15'); await expect(no).toBeVisible(); await m.fill('54'); await expect(page.locator('[data-w=ok]')).toBeVisible();
  await page.locator('[data-way=late]').click(); await m.fill('12'); await expect(page.locator('[data-w=grace]')).toBeVisible(); await expect(yes).toBeVisible();
  await page.locator('[data-way=never]').click(); await m.fill('13'); await expect(no).toBeVisible();
});
test('choose: price, money back and the savings that hurt', async ({ page }) => {
  await page.goto('life/choose/save/'); const y = page.locator('[data-year]');
  await expect(y).toHaveText('₹9,135'); await page.locator('[data-age="40"]').click(); await expect(y).toHaveText('₹17,889'); await expect(page.locator('[data-nolater]')).toBeVisible();
  await page.locator('[data-cover="20000000"]').click(); await expect(y).toHaveText('₹33,366');
  await expect(page.locator('[data-b=self] b')).toHaveText('₹10,05,620'); await page.locator('#bs-back').fill('12000'); await expect(page.locator('[data-m1]')).toBeVisible();
  await page.locator('[data-h="2"]').click(); await expect(page.locator('[data-hp="2"]')).toBeVisible(); await expect(page.locator('[data-hp="0"]')).toBeHidden();
});
test('choose: the question sheet grows with the family', async ({ page }) => {
  await page.goto('life/choose/questions/'); const n = page.locator('[data-n]'); await expect(n).toHaveText('9');
  await page.locator('[data-g=loan]').click(); await expect(n).toHaveText('12');
});
test('stay safe: traps are ticked and kept apart from the health ones', async ({ page }) => {
  await page.goto('life/safe/traps/'); const box = page.locator('#traps input[type=checkbox]'); await expect(box).toHaveCount(12);
  await page.locator('#traps label:has(input[type=checkbox])').first().click(); await page.reload(); await expect(box.first()).toBeChecked();
  await page.goto('safe/traps/'); await expect(page.locator('#traps input[type=checkbox]:checked')).toHaveCount(0);
});
test('stay safe: claim help for the family, dates and letter', async ({ page }) => {
  await page.goto('life/safe/claim/'); await expect(page.locator('#claim [data-n]')).toHaveText('0/6');
  await page.locator('[data-plan=acc]').click(); await expect(page.locator('[data-panel=acc] label:visible')).toHaveCount(7); await page.locator('[data-panel=acc] label').first().click(); await expect(page.locator('#claim [data-n]')).toHaveText('1/7');
  await page.fill('#d1', '2026-12-30'); await expect(page.locator('[data-o=pay]')).toHaveText('14 January 2027'); await expect(page.locator('[data-o=check]')).toHaveText('13 February 2027');
  await page.fill('#d2', '2026-12-30'); await expect(page.locator('[data-o=reply]')).toHaveText('13 January 2027'); await expect(page.locator('[data-o=open]')).toHaveText('30 January 2027');
  const out: string[] = []; page.on('request', (r) => out.push(r.url() + (r.postData() ?? '')));
  await page.fill('[data-f=pol]', 'LP-4455'); await page.locator('[data-why=no]').click(); const l = page.locator('[data-letter]'); await expect(l).toContainText('LP-4455'); await expect(l).toContainText('exact ground in writing');
  await page.locator('[data-ll=hi]').click(); await expect(l).toContainText('जीवन बीमा'); expect(out.filter((u) => u.includes('LP-4455'))).toEqual([]);
});
test('stay safe: only filters that have an entry are shown', async ({ page }) => {
  await page.goto('life/safe/news/'); for (const k of ['on', 'next', 'talk']) {
    const n = await page.locator(`.news li[data-in=${k}]`).count(), b = page.locator(`#news [data-s=${k}]`); await expect(b).toHaveCount(n ? 1 : 0); if (!n) continue;
    await b.click(); await expect(page.locator('.news li:visible')).toHaveCount(n); await expect(page.locator(`.news li[data-in=${k}]:visible`)).toHaveCount(n);
  }
  await page.locator('#news [data-s=""]').click(); await expect(page.locator('.news li:visible')).toHaveCount(await page.locator('.news li').count());
});
test('stay safe: all cases are open from the start, filters and links work, and pictures come', async ({ page }) => {
  await page.goto('life/safe/cases/'); const li = page.locator('.yr li:visible'); const n = await li.count(); expect(n).toBeGreaterThan(13); await expect(page.locator('#cases [data-n]')).toHaveText(String(n));
  await page.locator('[data-w=stranger]').click(); await expect(li).toHaveCount(3); await page.locator('a[href="#signed-form-2019"]').click(); await expect(page.locator('#signed-form-2019 details')).toHaveAttribute('open', ''); await expect(page.locator('#signed-form-2019 .cpic svg')).toBeVisible();
  await page.locator('#signed-form-2019 a.btn').click(); await expect(page).toHaveURL(/life\/safe\/tricks\/leave-it-out\/$/);
});
test('stay safe: X-ray of a term plan shows lines, pages and questions of life insurance', async ({ page }) => {
  await page.goto('life/safe/xray/'); await page.locator('[data-sample]').click(); await expect(page.locator('[data-n]').first()).not.toHaveText('0'); const row = page.locator('.traps>[data-id=missed-payment]'); await expect(row).toContainText('30 days are allowed'); await expect(row.locator('[data-pg]')).toHaveText('2');
  await expect(page.locator('.asks>[data-id=serious-illness]')).toBeVisible(); expect(await row.locator('a').getAttribute('href')).toContain('life/learn/missed-payment/');
});
test('every term life lesson and trick has a Hindi video with captions', async ({ page }) => {
  const dirs = (d: string) => readdirSync(d, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name); const all = [...dirs('dist/life/learn').map((x) => `life/learn/${x}/`), ...dirs('dist/life/safe/tricks').map((x) => `life/safe/tricks/${x}/`)]; expect(all.length).toBe(44);
  for (const p of all) {
    const html = await (await page.request.get(p)).text(); const files = [...new Set([...html.matchAll(/\/video\/[a-z0-9-]+\.(?:mp4|jpg|en\.vtt|hinglish\.vtt)/g)].map((m) => m[0].slice(1)))]; expect(files, p).toHaveLength(4);
    for (const f of files) expect((await page.request.head(f)).status(), f).toBe(200);
  }
  await page.goto('life/learn/nominee/'); await expect(page.locator('video')).toBeVisible();
});
test('the term life home page: 5 choices, all tools, no locked page', async ({ page }) => {
  await page.goto('life/'); await expect(page.locator('.needrow li')).toHaveCount(5); await expect(page.locator('main a[href$="/policies/"]')).toHaveCount(0); for (const h of await page.locator('.needrow a').evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href))) expect((await page.request.head(h)).status(), h).toBe(200);
});
