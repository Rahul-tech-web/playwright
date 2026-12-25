import { test, expect, request } from '@playwright/test';

test.beforeAll( async()=> {
   const apicontext =  await request.newContext();
   const loginresponse = await apicontext.post("https://rahulshettyacademy.com/client/#/auth/login",{
      data: {
         userEmail: "rahulmahankali10@gmail.com", 
         userPassword: "Rahul@123"
      }
   });
       expect(loginResponse.ok()).toBeTruthy();
       const loginresponseJson = await loginresponse.json();
       const token = loginresponseJson.token;
       console.log(token);
});
test.only('login',async({page}) => {
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill("rahulmahankali10@gmail.com");
   await page.locator("#userPassword").fill("Rahul@123");
   await page.locator('input[type="submit"]').click();
   await page.waitForLoadState('networkidle');
   await page.locator("button[routerlink*='myorders']").click();
   const orders = "6a742c1085b8849b49312c2c";
   const column = page.locator("tbody tr");
   for(let i=0; i<await column.count(); i++){
      const order=await column.locator("th").nth(i).textContent();
      if(orders.includes(order))
      {
         await column.nth(i).locator("button").first().click();
         break;
      }
   }




});