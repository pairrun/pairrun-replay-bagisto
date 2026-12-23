import { expect, test } from '@playwright/test';

test('product', async ({ page }) => {
  await page.goto('/coastal-breeze-mens-blue-zipper-hoodie');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
});
