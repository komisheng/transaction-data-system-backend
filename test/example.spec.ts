import { test, expect } from '@playwright/test';

test('open google', async ({ page }) => {
  await page.goto('https://www.google.com');

  // Expect the page title to contain "Google".
  await expect(page).toHaveTitle(/Google/);
});
