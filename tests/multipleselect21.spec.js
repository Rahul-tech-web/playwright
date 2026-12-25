import {test} from '@playwright/test';
test('Handle Multi Select', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu', {
    waitUntil: 'commit',
    timeout: 60000 // Gives an extra 30s buffer just in case
  });

  // Wait specifically for the element you actually care about
  
});