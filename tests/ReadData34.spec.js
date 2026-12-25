import { test, expect } from '@playwright/test';

test('Read Data', async ({ page }) => {
    test.setTimeout(60000);
     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'login' }).click();
    await page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await expect( page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

