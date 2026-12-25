import { test, expect } from '@playwright/test';
 
test('Automate registration page using locators', async ({ page }) => {
  await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register');
  
  test.setTimeout(80000); // it tests the timeout for entire test
  await page.locator('#input-firstname').fill('Rahul');
  await page.locator('#input-lastname').fill('T');
  await page.locator('#input-email').fill(`Rahul.t${Date.now()}@example.com`);
  await page.locator('#input-telephone').fill('9876543210');
  await page.locator('#input-password').fill('Password123');
  await page.locator('#input-confirm').fill('Password123');
 
  await page.locator('input[name="agree"]').check();
 
  await page.locator('input[type="submit"]').click();
 
});