import { test, expect } from '@playwright/test';
import { config } from 'node:process';
test.only('iterate', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill("rahulmahankali10@gmail.com");
    await page.locator('#userPassword').fill("Rahul@123");
    await page.locator('input[type="submit"]').click();
    await page.locator(".card-body").filter({ hasText: "iphone 13 pro" }).getByRole("button",{name: 'Add To Cart'}).click();
    await page.getByRole("listitem").getByRole('button',{name: "Cart"}).click();
    await expect(page.getByText("iphone 13 pro")).toBeVisible();
    await page.locator("div li").first().waitFor();
    await page.getByRole("button",{name: 'Checkout'}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole("button",{name: 'India'}).click();
    



})