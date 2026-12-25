import { test, expect, request } from '@playwright/test';
import { config } from 'node:process';
const loginfollow = {username:'rahulmahankali10@gmail.com',password:'Rahul@123'};
const orderpayload = {orders: [{country: 'India', productOrderedId: '6960ea76c941646b7a8b3dd5'}]};
//Login Api
test.beforeAll( async() =>{
     const ApiContext = await request.newContext({ignoreHTTPSErrors: true,});
    const loginResponse = await ApiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginfollow
        }
    );
    //expect(loginResponse.ok()).toBeTruthy();
    //const loginData = await loginResponse.json(); 
    //const token = await loginData.token; // all the responses are in logindata to grab the response we need to give object.token
    //console.log(token);   
  

    /*const Orderresponse = await ApiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderpayload,
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            }
        }
    );
       const orderresponsejson = await Orderresponse.json();*/

})
test.only('iterate', async({page}) => {
   
   await page.locator(".card-body").filter({ hasText: "iphone 13 pro"}).getByRole("button",{name: "Add To Cart"}).click();
    await page.getByRole("listitem").getByRole('button', {name: 'Cart'}).click();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("iphone 13 pro")).toBeVisible();
   await page.getByRole("button",{name: "Checkout"}).click();
})
