import {expect, test} from '@playwright/test';
test.only('Visual Testing', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/tables", {
        waitUntil: 'commit',
        timeout: 60000
    });
    await expect(page).toHaveScreenshot("FullNamePicture.png", { 
  timeout: 15000 // Increases assertion timeout to 15 seconds
});
await expect(page).toHaveScreenshot("FullNamePicture.png",{fullPage:true}) // it will capture full page
await expect(page).toHaveScreenshot("FullNamePicture.png",{maxDiffPixels:Number}) // indicates if any difference comes in the screenshot with the pixel telling playwright to ignore it

})
