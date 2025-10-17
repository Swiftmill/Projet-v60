import { test, expect } from '@playwright/test';

test('movie watch page renders player', async ({ page }) => {
  await page.goto('/watch/movie/film-demo-1');
  await expect(page.locator('video')).toBeVisible();
});
