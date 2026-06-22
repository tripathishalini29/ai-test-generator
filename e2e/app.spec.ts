import { test, expect } from '@playwright/test';

test.describe('AI Test Case Generator E2E Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app before each test
    await page.goto('/');
  });

  test('should render initial screen with empty placeholder', async ({ page }) => {
    // Assert title
    await expect(page.locator('h1')).toHaveText('Antigravity AI Test Gen');
    
    // Assert empty results placeholder
    await expect(page.locator('.test-results__empty-title')).toHaveText('No test cases generated yet');
    
    // Assert requirement textarea is empty
    const textarea = page.locator('textarea');
    await expect(textarea).toBeEmpty();
  });

  test('should load template, generate test cases, and navigate tabs', async ({ page }) => {
    // Click load template button
    await page.click('.requirement-input__templates-trigger');
    
    // Select E-commerce checkout template
    await page.click('button:has-text("E-commerce Promo Checkout")');
    
    // Textarea should not be empty now
    const textarea = page.locator('textarea');
    await expect(textarea).not.toBeEmpty();
    await expect(textarea).toContainText('SAVE20');
    
    // Click Generate
    await page.click('button:has-text("Generate Test Cases")');
    
    // Check loading skeleton is displayed
    await expect(page.locator('.loading-skeleton')).toBeVisible();
    
    // Wait for generator to finish (DemoMode has a 2-3s delay)
    // We wait for stats overview or export panel to appear
    await expect(page.locator('.stats-overview')).toBeVisible({ timeout: 6000 });
    await expect(page.locator('.export-panel')).toBeVisible();
    
    // Verify positive test cases show by default
    await expect(page.locator('.test-results__tab--active')).toContainText('Positive Tests');
    
    // Check that positive test cases are rendered
    const cards = page.locator('.test-card');
    await expect(cards.first()).toBeVisible();
    await expect(cards.first()).toContainText('Verify successful checkout with valid data');

    // Switch to Negative Tests tab
    await page.click('button:has-text("Negative Tests")');
    await expect(page.locator('.test-results__tab--active')).toContainText('Negative Tests');
    await expect(cards.first()).toContainText('Verify checkout fails with empty required fields');

    // Switch to Test Data tab
    await page.click('button:has-text("Test Data")');
    await expect(page.locator('.td-card').first()).toBeVisible();
    await expect(page.locator('.td-card__field').first()).toHaveText('Primary Input Field');
    
    // Verify history sidebar lists the new generation
    await expect(page.locator('.history-item').first()).toBeVisible();
    await expect(page.locator('.history-item__snippet').first()).toContainText('As a customer checking out my cart');
  });

  test('should open and configure settings modal', async ({ page }) => {
    // Click settings button
    await page.click('button:has-text("Settings")');
    
    // Settings modal overlay should be visible
    await expect(page.locator('.settings-overlay')).toBeVisible();
    
    // Execution Mode buttons
    const demoModeBtn = page.locator('button:has-text("Demo Mode")');
    const geminiBtn = page.locator('button:has-text("Gemini AI API")');
    
    await expect(demoModeBtn).toHaveClass(/mode-btn--active/);
    
    // Select Gemini API
    await geminiBtn.click();
    await expect(geminiBtn).toHaveClass(/mode-btn--active/);
    
    // API key and model controls should appear
    await expect(page.locator('label:has-text("Gemini API Key")')).toBeVisible();
    await expect(page.locator('select')).toBeVisible();
    
    // Revert back to Demo Mode
    await demoModeBtn.click();
    
    // Click save
    await page.click('button:has-text("Save Configuration")');
    
    // Modal should close
    await expect(page.locator('.settings-overlay')).not.toBeVisible();
  });
});
