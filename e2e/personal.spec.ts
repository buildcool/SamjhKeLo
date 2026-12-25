import { expect, test, type Page } from '@playwright/test';

/** A small real PDF with one text line per page. */
const pdf = (pages: string[]) => {
  const n = pages.length; const obj = ['<</Type/Catalog/Pages 2 0 R>>', `<</Type/Pages/Count ${n}/Kids[${pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ')}]>>`, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>'];
  pages.forEach((t, i) => { const s = `BT /F1 9 Tf 20 700 Td (${t}) Tj ET`; obj.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 600 800]/Resources<</Font<</F1 3 0 R>>>>/Contents ${5 + i * 2} 0 R>>`, `<</Length ${s.length}>>stream\n${s}\nendstream`); });
  let out = '%PDF-1.4\n'; const at: number[] = []; obj.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj${o}endobj\n`; }); const x = out.length;
  return Buffer.from(`${out}xref\n0 ${obj.length + 1}\n0000000000 65535 f \n${at.map((a) => `${String(a).padStart(10, '0')} 00000 n \n`).join('')}trailer<</Size ${obj.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`, 'latin1');
};
const FILE = { name: 'my.pdf', mimeType: 'application/pdf', buffer: pdf(['Hello from the first page of a made-up policy that is only used in this test, with enough words to count as text.', 'The insured shall bear a Co-payment of 30% per Claim made by a person above 61 years of age. SECRET-77', 'Maternity expenses are excluded until 24 months of continuous coverage has elapsed.']) };
const lang = (p: Page, l: string) => p.evaluate((x) => { document.querySelector<HTMLElement>(`[data-pref=lang][data-v=${x}]`)!.click(); }, l);

test('X-ray reads my PDF on the device and sends nothing', async ({ page }) => {
  await page.goto('safe/xray/'); await lang(page, 'hinglish'); const out: string[] = []; page.on('request', (r) => out.push(`${r.method()} ${r.url()} ${r.postData() ?? ''}`));
  await page.setInputFiles('[data-file]', FILE); await expect(page.locator('[data-out]')).toBeVisible();
  const row = page.locator('.traps>[data-id=co-pay]'); await expect(row).toContainText('30%'); await expect(row.locator('[data-pg]')).toHaveText('2'); await expect(page.locator('.traps>[data-id=maternity] [data-pg]')).toHaveText('3');
  await expect(page.locator('.asks>[data-id=room-rent]')).toBeVisible(); await expect(page.locator('.asks>[data-id=co-pay]')).toBeHidden();
  expect(out.every((x) => x.startsWith('GET') && !x.includes('SECRET'))).toBe(true);
  expect(await page.evaluate(() => JSON.stringify(localStorage) + document.cookie)).not.toContain('SECRET');
});
test('X-ray explains a broken file and a photo file', async ({ page }) => {
  await page.goto('safe/xray/'); await page.setInputFiles('[data-file]', { ...FILE, buffer: Buffer.from('not a pdf') }); await expect(page.locator('[data-bad]')).toBeVisible();
  await page.setInputFiles('[data-file]', { ...FILE, buffer: pdf(['']) }); await expect(page.locator('[data-photo]')).toBeVisible(); await expect(page.locator('[data-bad]')).toBeHidden();
  await page.locator('[data-sample]').click(); await expect(page.locator('[data-out]')).toBeVisible(); await expect(page.locator('[data-photo]')).toBeHidden();
});
test('the lesson becomes one picture', async ({ page }) => {
  await page.goto('learn/co-pay/'); for (let i = 0; i < 2; i++) await page.locator('.bar button').last().click();
  const [d] = await Promise.all([page.waitForEvent('download'), page.locator('[data-card]').click()]); expect(d.suggestedFilename()).toBe('samjhkelo-co-pay.jpg');
});
test('Listen reads the open step in the chosen language, and stops when I go on', async ({ page }) => {
  await page.addInitScript(() => { const said: string[] = []; Object.assign(window, { said, SpeechSynthesisUtterance: class { constructor(public text: string) {} } }); Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => (window as unknown as { voices?: unknown[] }).voices ?? [{ lang: 'hi-IN', localService: true }], cancel() {}, speak: (u: { text: string }) => said.push(u.text) } }); });
  await page.goto('learn/room-rent/'); await lang(page, 'hinglish'); const b = page.locator('[data-aloud] button');
  await b.click(); await expect(b).toHaveAttribute('aria-pressed', 'true'); expect((await page.evaluate(() => (window as unknown as { said: string[] }).said))[0]).toMatch(/रूम रेंट/);
  await page.locator('.bar button').last().click(); await expect(b).toHaveAttribute('aria-pressed', 'false');
  await lang(page, 'en'); await b.click(); await expect(page.locator('[data-novoice]')).toBeVisible();
});
test.describe('offline', () => {
  test.use({ serviceWorkers: 'allow' });
  test('pages open and a PDF is read with the internet off', async ({ page, context }) => {
    await page.goto(''); await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.goto('learn/tax/'); await expect(page.locator('h1')).toBeVisible(); expect(await page.evaluate(() => getComputedStyle(document.querySelector('.bar')!).display)).toBe('grid');
    await page.goto('safe/xray/'); await page.setInputFiles('[data-file]', FILE); await expect(page.locator('.traps>[data-id=co-pay]')).toContainText('30%');
    await context.setOffline(false);
  });
});
test('every page has a link picture that exists', async ({ page, request }) => {
  for (const p of ['', 'learn/tax/', 'safe/claim/', 'safe/tricks/', 'safe/tricks/bill-grows/']) { await page.goto(p); const u = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!); expect((await request.get(u.pathname)).status(), p).toBe(200); }
});
