import { test, expect } from '@playwright/test';

for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
  test(`complete birthday journey at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Enter Your Code' })).toBeVisible();
    if (viewport.width === 1440) await page.screenshot({ path: 'test-results/login-preview.png' });
    await page.keyboard.type('0000');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toContainText('Not quite');
    await page.keyboard.type('2530');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'Happy Birthday', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Open Your Birthday Surprise' }).click();
    await page.getByRole('button', { name: 'Pop pink balloon' }).dblclick({ force: true });
    await expect(page.getByRole('button', { name: 'Pop green balloon' })).toBeEnabled();
    for (const color of ['green', 'gold', 'purple']) {
      await page.getByRole('button', { name: `Pop ${color} balloon` }).press('Enter');
      await page.waitForTimeout(350);
    }
    await page.getByRole('button', { name: 'Continue →', exact: true }).press('Enter');
    await page.getByRole('button', { name: /tap the candle/ }).press('Enter');
    await expect(page.getByRole('heading', { name: 'A Bouquet For You ❤️' })).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /Continue/ }).press('Enter');
    await expect(page.getByRole('heading', { name: 'Good days, better company.' })).toBeVisible();
    await expect(page.locator('.memory-card')).toHaveCSS('opacity', '1');
    if (viewport.width === 1440) await page.screenshot({ path: 'test-results/memories-preview.png' });
    await expect(page.getByRole('button', { name: 'Previous memory' })).toBeDisabled();
    for (let i = 0; i < 4; i++) {
      await page.getByRole('button', { name: 'Next memory' }).click();
      await page.waitForTimeout(550);
    }
    await expect(page.getByRole('button', { name: 'Next memory' })).toBeDisabled();
    await page.getByRole('button', { name: 'A little note for you →' }).click();
    await page.getByRole('button', { name: /envelope/i }).press('Enter');
    await expect(page.getByText('Dear my favorite human,')).toBeVisible();
    await page.getByRole('button', { name: 'One Last Surprise →' }).press('Enter');
    await page.getByRole('button', { name: 'Gift Box', exact: true }).press('Enter');
    await expect(page.getByText('Happy birthday, my friend! 🎂', { exact: true })).toBeVisible({ timeout: 12000 });
    await expect(page.locator('body')).not.toContainText(/girlfriend|dreamgirl|\bbaby\b/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: /Replay/ }).press('Enter');
    await expect(page.getByRole('heading', { name: 'Enter Your Code' })).toBeVisible();
    expect(errors).toEqual([]);
  });
}
