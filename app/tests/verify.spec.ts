import { test, expect } from '@playwright/test';

test('WealthForecaster Verification', async ({ page }) => {
  // Navigate to root
  await page.goto('http://localhost:5173/');

  // Wait for load - check for Sidebar title
  await expect(page.locator('h2', { hasText: 'Parameters' })).toBeVisible();

  // Locate inputs
  const ranges = page.locator('input[type="range"]');
  // Expect 4 sliders: Capital, Contribution, Yield, Timeline
  await expect(ranges).toHaveCount(4);
  
  const capitalSlider = ranges.nth(0);
  const contributionSlider = ranges.nth(1);
  const yieldSlider = ranges.nth(2);
  const timelineSlider = ranges.nth(3);

  // Set values
  // Playwright's fill ensures events are fired
  await capitalSlider.fill('10000');
  await contributionSlider.fill('500');
  await yieldSlider.fill('7');
  
  // Set Timeline to 10 Years
  await timelineSlider.fill('10');
  
  // Wait for React to process and animations to finish
  await page.waitForTimeout(1000);

  // Verify Projected Wealth in Summary Card
  // Value calculation:
  // Capital: 10000
  // Monthly: 500
  // Yield: 7%
  // Years: 10
  // Result should be approximately $106,639
  
  // Check for the value in the Projected Wealth Hero section
  const projectedWealth = page.locator('text=$106,639');
  await expect(projectedWealth).toBeVisible({ timeout: 5000 });
  
  // Verify typography classes on the Projected Wealth element (or parent)
  // It should be inside a container with font-serif
  // We can find the element and check its class attribute contains 'font-serif'
  // Since we don't have a stable ID, we'll locate by text and check class
  const wealthElement = page.locator('div', { hasText: '$106,639' }).last(); 
  // Note: RollingNumber renders a span, wrapped in a div in MainContent
  await expect(wealthElement).toHaveClass(/font-serif/);
  
  // Check Total Invested
  // 10000 + 500 * 12 * 10 = 10000 + 60000 = 70000
  await expect(page.locator('text=$70,000')).toBeVisible();

  // Check Interest Earned
  // 106639 - 70000 = 36639
  await expect(page.locator('text=$36,639')).toBeVisible();

  // Take screenshot
  await page.screenshot({ path: 'evidence.png' });
});
