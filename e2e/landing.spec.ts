import { test, expect } from '@playwright/test';

test('loads DONE Todo App landing page', async ({ page }) => {
  await page.goto('http://localhost:5173/done-landing-page/', {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });

  // Wait for the main React hero heading to render first
  await expect(page.locator('#hero-title')).toBeVisible({ timeout: 15000 });

  // Verify the page title hydrated
  await expect(page).toHaveTitle(/DONE/i, { timeout: 15000 });
});
