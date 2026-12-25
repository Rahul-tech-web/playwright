import{test} from '@playwright/test';
test('Handle iframe with name', async({page})=>{
    await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form");
    const w3frame = await page.frame("iframeResult");
    await w3frame.locator("input[name='fname']").fill("Playwright");
})
test('Handle iframe with url', async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_iframe.asp");
    const iframe =  page.frame({url: "https://www.w3schools.com/html/default.asp"});
   
})
test('Handle iframe with frameLocator Methods', async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_iframe.asp");
    const framelocator = page.frameLocator("[title='W3Schools HTML Tutorial']");
    await framelocator.locator("#tnb-google-search-mobile-show").nth(0).click();
    await framelocator.locator("input[type='text']").fill("playwright");
})