import { expect, test } from '@playwright/test';

test('category', async ({ page }) => {
  await page.goto('/mens');
  await expect(page.locator('a[href*="everfresh"], a[href*="hoodie"], a[href*="sneakers"]').first()).toBeVisible();
});
