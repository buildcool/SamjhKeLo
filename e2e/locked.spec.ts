import { expect, test } from '@playwright/test';
import { b64, lock, person, random } from '../src/lib/lock';

/** Made-up policies only. The real ones are tested in the private repo. */
const cell = (f: string, v: string) => `<div class="cell k-ok" data-f="${f}"><p class="kind">ok</p><p class="val">${v}</p></div>`;
const one = (id: string, room: string) => `<section data-v="one" data-p="${id}" tabindex="-1" hidden><button type="button" data-go="list">Back</button><h2>${id}</h2>${cell('room', room)}${cell('copay', 'none')}</section>`;
const item = (id: string) => `<li data-p="${id}"><h3>Policy ${id}</h3><div data-slot></div><button type="button" data-open="${id}">Open</button><input type="checkbox" data-cmp="${id}"></li>`;
const sel = (n: number) => `<select data-sel="${n}"><option value=""></option><option value="aa">A</option><option value="bb">B</option></select>`;
const html = `<div class="seg three">${['list', 'compare', 'city'].map((g) => `<button type="button" data-go="${g}">${g}</button>`).join('')}</div>
<section data-v="list" tabindex="-1"><button type="button" data-q="room">room</button><button type="button" data-q="copay">copay</button><div data-w="room"><span data-pic="room-rent"></span><a data-learn="room-rent" href="#">learn</a></div><ul>${item('aa')}${item('bb')}</ul></section>${one('aa', 'any room')}${one('bb', 'small room')}
<section data-v="compare" tabindex="-1" hidden>${sel(0)}${sel(1)}${sel(2)}<input type="checkbox" data-diff><p data-pick2>pick</p><div class="cf" data-f="room"><h3>room</h3><div class="cols"></div></div><div class="cf" data-f="copay"><h3>copay</h3><div class="cols"></div></div></section>
<section data-v="city" tabindex="-1" hidden><input data-pin><select data-place><option value=""></option><option value="0">Up</option><option value="1">Down</option></select><select data-treat><option value=""></option><option value="0">Up</option></select><p data-badpin hidden>bad</p>
<div data-cityout hidden><p data-where></p><b data-billv></b><input type="range" min="100000" max="2000000" step="100000" value="500000" data-bill><ul class="zones"><li data-p="aa"><b data-z></b><div data-s="no">no</div><div data-s="ask">ask</div><div data-s="cut"><span data-pct></span><span data-amt></span><span data-a></span><span data-b></span></div></li></ul></div></section>`;
const data = { runs: `${(110001).toString(16)}.0 ${(690000).toString(16)}.1`, places: ['Up, X', 'Down, Y'], zones: { aa: { kinds: ['A', 'B'], z: '01', copay: { 'B>A': 20 } } } };

test.beforeEach(async ({ page }) => {
  const salt = b64(random(16)); const body = JSON.stringify(await lock({ html, data }, [await person('asha', 'mango tree river', salt, 1000)], salt, 1000, '2026-12-23'));
  await page.route('**/locked/policies.json', (r) => r.fulfill({ contentType: 'application/json', body }));
  await page.goto('policies/');
});
const enter = async (page: import('@playwright/test').Page, pass = 'Mango-Tree river ') => { await page.locator('[data-user]').fill('Asha '); await page.locator('[data-pass]').fill(pass); await page.locator('[data-open-btn]').click(); };

test('a wrong password shows a message and nothing else', async ({ page }) => {
  await enter(page, 'mango'); await expect(page.locator('[data-bad]')).toBeVisible(); await expect(page.locator('[data-in]')).toBeHidden(); await expect(page.locator('[data-open-btn]')).toBeEnabled();
});
test('the right password opens it, a reload keeps it, "lock again" shuts it', async ({ page }) => {
  const sent: string[] = []; page.on('request', (r) => { if (r.method() !== 'GET' || /mango|asha/i.test(r.url())) sent.push(r.url()); });
  await enter(page); await expect(page.locator('[data-v=list]')).toBeVisible(); await expect(page.locator('li[data-p=aa] .val')).toHaveText('any room');
  expect(await page.evaluate(() => JSON.stringify([{ ...sessionStorage }, { ...localStorage }]))).not.toMatch(/mango/i); expect(await page.evaluate(() => localStorage.getItem('skl-door'))).toBeNull();
  await page.reload(); await expect(page.locator('[data-v=list]')).toBeVisible();
  await page.locator('[data-shut]').click(); await expect(page.locator('[data-form]')).toBeVisible(); await expect(page.locator('[data-in]')).toBeHidden(); expect(sent).toEqual([]);
});
test('question, details with Back, compare and city work', async ({ page }) => {
  await enter(page); await page.locator('[data-q=copay]').click(); await expect(page.locator('li[data-p=aa] .val')).toHaveText('none');
  await page.locator('[data-open=bb]').click(); await expect(page.locator('section[data-p=bb]')).toBeVisible(); await page.goBack(); await expect(page.locator('[data-v=list]')).toBeVisible();
  await page.locator('[data-cmp=aa]').check(); await page.locator('[data-cmp=bb]').check(); await page.locator('.three [data-go=compare]').click();
  await expect(page.locator('.cf[data-f=room] .val')).toHaveText(['any room', 'small room']); await page.locator('[data-diff]').check(); await expect(page.locator('.cf[data-f=copay]')).toBeHidden(); await expect(page.locator('.cf[data-f=room]')).toBeVisible();
  await page.locator('.three [data-go=city]').click(); await page.locator('[data-pin]').fill('800001'); await expect(page.locator('[data-where]')).toHaveText('Down, Y'); await expect(page.locator('[data-s=no]')).toBeVisible();
  await page.locator('[data-treat]').selectOption('0'); await expect(page.locator('[data-amt]')).toHaveText('₹1,00,000'); await page.locator('[data-pin]').fill('999999'); await expect(page.locator('[data-badpin]')).toBeVisible(); await expect(page.locator('[data-cityout]')).toBeHidden();
});
test('says so when the file does not load', async ({ page }) => { await page.route('**/locked/policies.json', (r) => r.fulfill({ status: 404, body: '' })); await enter(page); await expect(page.locator('[data-net]')).toBeVisible(); });
