import {test} from "@playwright/test";
test('Keyboard Actions', async({page})=>{
    await page.goto('https://testpages.eviltester.com/pages/forms/html-form/');
    await page.locator('textarea[name="comments"]').press('Control+a');
    await page.locator('textarea[name="comments"]').press('Delete');
    await page.locator('textarea[name="comments"]').fill('Hello, World!');
    await page.locator('textarea[name="comments"]').press('Control+a');
    await page.locator('textarea[name="comments"]').press('Control+x');
    await page.locator('input[name="username"]').press('Control+v');
});