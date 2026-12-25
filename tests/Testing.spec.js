import { test, expect, request } from '@playwright/test';
const loginpayload = {userEmail: "rahulmahankali12@gmail.com", userPassword: "Animal12@"};
test.beforeAll( async ()=> {
const ApiContext = await request.newContext();
const loginresponse =await ApiContext.post("https://rahulshettyacademy.com/client/#/auth/login", {data: loginpayload})

expect(loginresponse.ok()).toBeTruthy();
const loginresponsejson=loginresponse.json();

});



test('iterate', async({page}) => {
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

