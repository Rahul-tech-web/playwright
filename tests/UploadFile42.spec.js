import { test, expect } from '@playwright/test';

test('Upload File', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto(
    'https://the-internet.herokuapp.com/upload',
    { waitUntil: 'domcontentloaded', timeout: 60000 }
  );
  await page.locator('#file-upload').setInputFiles('tests\\Files\\test data.txt');
});
