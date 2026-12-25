import { test, expect } from '@playwright/test';
test('website',async({page}) => {
   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator("#userEmail").fill("rahulmahankali10@gmail.com");
   await page.locator("#userPassword").fill("Rahul@123");
   await page.locator('input[type="submit"]').click();
});