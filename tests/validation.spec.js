const {test,expect} = require('@playwright/test')

test('more',async({page})=>{
      
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   const framespage =  page.frameLocator("#courses-iframe");
   await framespage.locator("li a[href*='lifetime-access']:visible").click();
   const  subscribers = await framespage.locator(".text h2").textContent();
   console.log(subscribers.split(" ")[1]);
     
 
// understanding the importance of Api integration calls for web tests



   
   
  
    
})
