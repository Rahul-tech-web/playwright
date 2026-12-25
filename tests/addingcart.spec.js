import { test, expect } from '@playwright/test';
test.only('addingcart', async({page}) => {
 await page.goto("https://rahulshettyacademy.com/client");
 await page.getByPlaceholder("email@example.com").fill("rahulmahankali10@gmail.com");
 await page.getByPlaceholder("enter your password").fill("Rahul@123");
 await page.getByRole("button", {name: 'Login'}).click();
 await page.locator(".card-body").filter({ hasText: "ZARA COAT 3" }).getByRole("button", {name:'Add To Cart'}).click();
});