import { test, expect, request } from '@playwright/test';


test('test', async ({ page }) => {
    
    /*await page.goto("https://rahulshettyacademy.com/angularpractice");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Rahul@1243");
    await page.getByRole("button", { name: "Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.locator("app-card").filter({ hasText: "Card title" }).getByRole("butto").click();*/

    await page.goto("http://rahulshettyacademy.com/AutomationPractice/");

     
});
