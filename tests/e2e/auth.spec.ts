import { test, expect } from '@playwright/test';

test('user can reach login page', async ({ page }) => {
  await page.goto('/login');
  await expect(page.locator('h1')).toHaveText('Connexion');
});
