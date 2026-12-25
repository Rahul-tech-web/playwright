import { test, expect } from '@playwright/test';

test('Practice Mouse Hover', async ({ page }) => {

    await page.goto('https://demo.opencart.com/');

    const components = page.getByRole('link', {
        name: 'Components',
        exact: true
    });

    await expect(components).toBeVisible();

    await components.hover();

    await page.getByRole('link', {
        name: 'Monitors (2)'
    }).click();

});