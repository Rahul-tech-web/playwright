import {test,expect} from '@playwright/test';
test('Browser Context Playwright test', async({page})=>
{
       const Name = page.locator("#username");
       await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
       await Name.fill("ravinder");

       await page.locator("#signInBtn").click();
       console.log(await page.locator("[style*='block']").textContent());
     
});
test('Page Playwright test', async ({page})=>{
    await page.goto('https://google.com');

});
test('static',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username = page.locator('#username');
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("teach");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
});
test('windows',async({page})=>{
      await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     
           
});
test('clinic',async({page})=>{
    page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    page.locator("#userEmail").fill("rahulmahankali10@gmail.com")
});
