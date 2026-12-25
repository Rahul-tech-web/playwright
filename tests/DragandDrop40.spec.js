import { test, expect } from '@playwright/test';

test('Practice Drag And Drop', async ({ page }) => {
    await page.goto('https://demoqa.com/droppable');
    await page.locator("#draggable").hover();
    await page.mouse.down();// clicking left click of the mouse
    await page.getByRole('tabpanel',{name: 'Simple'}).locator("#droppable").hover();
    await page.mouse.up();

});
