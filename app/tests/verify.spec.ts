import { test, expect } from '@playwright/test';

test('WealthForecaster Verification', async ({ page }) => {
  // Navigate to root
  await page.goto('http://localhost:5173/');

  // Wait for load
  await expect(page.locator('h1')).toContainText('WealthForecaster');

  // Locate inputs
  // The sliders are in order: Capital, Contribution, Yield.
  // Timeline is in a separate container (VisualizationStage), likely the 4th input[type=range].
  
  const ranges = page.locator('input[type="range"]');
  const capitalSlider = ranges.nth(0);
  const contributionSlider = ranges.nth(1);
  const yieldSlider = ranges.nth(2);
  // The timeline slider is the last one
  const timelineSlider = ranges.last();

  // Set values using evaluate to trigger React state updates
  await capitalSlider.evaluate((el: HTMLInputElement) => {
      el.value = '10000';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  // Wait for React to process
  await page.waitForTimeout(100);

  await contributionSlider.evaluate((el: HTMLInputElement) => {
      el.value = '500';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(100);

  await yieldSlider.evaluate((el: HTMLInputElement) => {
      el.value = '7';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(100);

  // Set Timeline to 10 Years
  await timelineSlider.evaluate((el: HTMLInputElement) => {
      el.value = '10';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(500); // Allow for update

  // Verify inputs visually reflected (optional but good for debugging)
  // The display value next to slider should update.
  // Capital
  await expect(page.locator('text=$10,000').first()).toBeVisible();
  // Contribution
  await expect(page.locator('text=$500').first()).toBeVisible();
  // Yield
  await expect(page.locator('text=7%').first()).toBeVisible();
  // Timeline
  await expect(page.locator('text=10.0 Years')).toBeVisible();

  // Verify Projected Wealth
  // Expected: $106,639
  // Allow time for RollingNumber animation
  await expect(page.locator('text=$106,639')).toBeVisible({ timeout: 5000 });

  // Take screenshot
  await page.screenshot({ path: 'evidence.png' });
});
