import { expect, test } from '@playwright/test';

test('home', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /Womens?/i }).first()).toBeVisible();
  });
});
