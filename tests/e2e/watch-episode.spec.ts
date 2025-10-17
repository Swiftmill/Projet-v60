import { test, expect } from '@playwright/test';

test('series episode page renders player', async ({ page }) => {
  await page.goto('/watch/series/serie-demo-1/s1e1');
  await expect(page.locator('video')).toBeVisible();
});
