import { test, expect, request} from '@playwright/test';
let token;
let orderid;
test.beforeAll(async ({playwright}) => {      
const apiContext = await playwright.request.newContext({ignoreHTTPSErrors:true
});
 
const loginResponse = await apiContext.post(
'https://rahulshettyacademy.com/api/ecom/auth/login',
{
data: {
userEmail: 'rahulmahankali10@gmail.com',
userPassword: 'Rahul@123',
},
}
);
 
expect(loginResponse.ok()).toBeTruthy();
 
const loginResponseJson = await loginResponse.json();
 token = loginResponseJson.token;
 
console.log(token);




const orderresponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
  headers: {
    "Content-Type": "application/json",
    Authorization: token,
  },
  data: {
    orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }],
  },
});

const orderresponsejson = await orderresponse.json();
      orderid = orderresponsejson.orders[0].productOrderedId;
      console.log(orderid);
});
 
test('login', async ({ page }) => {
     await page.addInitScript(value => {
window.localStorage.setItem('token', value);
}, token);
 
await page.goto('https://rahulshettyacademy.com/client');
 
await page.locator("button[routerlink*='cart']").click();
 
await page.locator("tbody").waitFor();
     const rows = await page.locator("tbody tr");

     for (let i=0; i< await rows.count(); ++i){
          const rowOrderId = await rows.nth(i).locator("th").textContent();
          if(rowOrderId.includes(orderid))
          {
               await rows.nth(i).locator("button").first().click();
               break;
          }
     }
     const orderIdDetails = await page.locator(".col-text").textContent();
    
   await  page.getByPlaceholder("email@example.com").fill("rahulmahankali10@gmail.com");
   await page.getByPlaceholder("enter your passsword").fill("Rahul@123");
   await page.getByRole("Button",{name: "Login"}).click();
   await page.waitForLoadState("networkidle");


});