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
