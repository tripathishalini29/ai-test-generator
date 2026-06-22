import { chromium } from '@playwright/test';

(async () => {
  console.log('Launching headless browser to take screenshot...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  // Set resolution to standard desktop
  await page.setViewportSize({ width: 1280, height: 960 });
  
  // Navigate to dev server
  await page.goto('http://localhost:5173/');
  await page.waitForTimeout(500);
  
  // Click load template trigger dropdown
  await page.click('.requirement-input__templates-trigger');
  await page.waitForTimeout(200);
  
  // Select E-commerce checkout template
  await page.click('button:has-text("E-commerce Promo Checkout")');
  await page.waitForTimeout(300);
  
  // Click Generate Test Cases
  await page.click('button:has-text("Generate Test Cases")');
  
  console.log('Generating test suite in browser...');
  // Wait for the statistics bar and results grid to display (Demo mode delay is ~2.5s)
  await page.waitForSelector('.stats-overview', { timeout: 8000 });
  // Wait for grid entrance animation to finish
  await page.waitForTimeout(1000);
  
  // Capture screenshot and save it
  await page.screenshot({ path: 'screenshot.png' });
  console.log('Screenshot successfully taken and saved as screenshot.png');
  
  await browser.close();
})().catch((err) => {
  console.error('Failed to capture screenshot:', err);
  process.exit(1);
});
