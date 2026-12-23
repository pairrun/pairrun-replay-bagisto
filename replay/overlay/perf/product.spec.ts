import { expect, test } from '@playwright/test';

test('product', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/coastal-breeze-mens-blue-zipper-hoodie');
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  });
});
