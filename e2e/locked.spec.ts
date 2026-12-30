import { expect, test } from '@playwright/test';
import { b64, lock, person, random } from '../src/lib/lock';

/** A made-up room only. The real page, with its own code and styles, is tested in the private repo. */
const html = '<section data-v="list"><h2>Room</h2><span data-pic="room-rent"></span><a data-learn="room-rent" href="#">learn</a><p class="val"></p></section>';
const css = '.val{letter-spacing:7px}';
const js = `var SKLROOM={start(box,d,site){box.querySelector('.val').textContent=d.hello;box.querySelector('a').href=site.lesson('room-rent');site.draw(box.querySelector('[data-pic]'),'room-rent',0)}}`;
const data = { hello: 'any room' };

test.beforeEach(async ({ page }) => {
  const salt = b64(random(16)); const body = JSON.stringify(await lock({ html, css, js, data }, [await person('asha', 'mango tree river', salt, 1000)], salt, 1000, '2026-12-23'));
  await page.route('**/locked/policies.json', (r) => r.fulfill({ contentType: 'application/json', body }));
  await page.goto('policies/');
});
const enter = async (page: import('@playwright/test').Page, pass = 'Mango-Tree river ') => { await page.locator('[data-user]').fill('Asha '); await page.locator('[data-pass]').fill(pass); await page.locator('[data-open-btn]').click(); };

test('a wrong password shows a message and nothing else', async ({ page }) => {
  await enter(page, 'mango'); await expect(page.locator('[data-bad]')).toBeVisible(); await expect(page.locator('[data-in]')).toBeHidden(); await expect(page.locator('[data-open-btn]')).toBeEnabled();
});
test('the right password opens it, a reload keeps it, "lock again" shuts it', async ({ page }) => {
  const sent: string[] = []; page.on('request', (r) => { if (r.method() !== 'GET' || /mango|asha/i.test(r.url())) sent.push(r.url()); });
  await enter(page); await expect(page.locator('[data-v=list]')).toBeVisible(); await expect(page.locator('.val')).toHaveText('any room');
  expect(await page.evaluate(() => JSON.stringify([{ ...sessionStorage }, { ...localStorage }]))).not.toMatch(/mango/i); expect(await page.evaluate(() => localStorage.getItem('skl-door'))).toBeNull();
  await page.reload(); await expect(page.locator('[data-v=list]')).toBeVisible();
  await page.locator('[data-shut]').click(); await expect(page.locator('[data-form]')).toBeVisible(); await expect(page.locator('[data-in]')).toBeHidden(); expect(sent).toEqual([]);
});
test('the code and styles of the room run, and it may use our lessons and drawings', async ({ page }) => {
  await enter(page); await expect(page.locator('.val')).toHaveCSS('letter-spacing', '7px'); await expect(page.locator('[data-room] a')).toHaveAttribute('href', /learn\/room-rent\/$/); await expect(page.locator('[data-pic] svg')).toBeVisible();
});
test('says so when the file does not load', async ({ page }) => { await page.route('**/locked/policies.json', (r) => r.fulfill({ status: 404, body: '' })); await enter(page); await expect(page.locator('[data-net]')).toBeVisible(); });
test('the locked term plans use their own file, the life lessons and their drawings', async ({ page }) => {
  const salt = b64(random(16)), body = JSON.stringify(await lock({ html: '<section><p data-pic="payout"></p><a data-l href="#">l</a></section>', css: '', js: "var SKLROOM={start(box,d,site){site.draw(box.querySelector('[data-pic]'),'payout',0);box.querySelector('a').href=site.lesson('payout')}}", data: {} }, [await person('asha', 'mango tree river', salt, 1000)], salt, 1000, '2026-12-30'));
  await page.unroute('**/locked/policies.json'); await page.route('**/locked/life-policies.json', (r) => r.fulfill({ contentType: 'application/json', body })); await page.goto('life/policies/');
  await enter(page); await expect(page.locator('[data-room] a')).toHaveAttribute('href', /life\/learn\/payout\/$/); await expect(page.locator('[data-pic] svg')).toBeVisible(); expect(await page.locator('meta[name=robots]').getAttribute('content')).toBe('noindex');
});
