import { test, expect } from '@playwright/test';
test.only('iterate', async({page}) => {
   await page.goto("https://rahulshettyacademy.com/client");
   await  page.getByPlaceholder("email@example.com").fill("rahulmahankali10@gmail.com");
   await page.getByPlaceholder("enter your passsword").fill("Rahul@123");
   await page.getByRole("Button",{name: "Login"}).click();
   await page.waitForLoadState("networkidle");
   await page.locator(".card-body b").first().waitFor();
   await page.locator(".card-body").filter({ hasText: "iphone 13 pro"}).getByRole("button",{name: "Add To Cart"}).click();
    await page.getByRole("listitem").getByRole('button', {name: 'Cart'}).click();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("iphone 13 pro")).toBeVisible();
   await page.getByRole("button",{name: "Checkout"}).click();
   await page.getByPlaceholder("Select Country").pressSequentially("Ind");
   await page.getByRole("button",{name:"India"}).click();

})