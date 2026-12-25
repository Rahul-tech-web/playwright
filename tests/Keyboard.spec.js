import { test, expect } from '@playwright/test';

test('Keyboard actions', async ({ page }) => {

    await page.goto('https://testpages.eviltester.com/pages/forms/html-form/');

    const textAreaComment = page.locator("textarea[name='comments']");

    await textAreaComment.click();

    // Select all text
    await textAreaComment.press('Control+A');

    // Delete selected text
    await textAreaComment.press('Backspace');

    // Type new text
    await textAreaComment.fill('abc');

    // Cut the text
    await textAreaComment.press('Control+A');
    await textAreaComment.press('Control+X');

    // Locate username field
    const username = page.locator("input[name='username']");

    await username.click();

    // Paste the cut text
    await username.press('Control+V');
    await username.press("ArrowLeft+ArrowLeft+ArrowLeft");
    await username.press("z");


});
