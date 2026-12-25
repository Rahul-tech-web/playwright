import {test,expect} from '@playwright/test';
test('Handle Javascript', async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/javascript_alerts"); 
   //when there is a page.on('dialog on') listener present, it must either dialog.accept() or dialog.dismiss() 
   page.on("dialog", dialog => {
    expect(dialog.type()).toEqual("alert");
    expect(dialog.message()).toEqual("I am a JS Alert");
    dialog.accept(); // it is used for handling alert, confirm 
   })
   await page.getByRole('button',{name: 'Click for JS Alert'}).click();
   await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");

});
test('Handle Javascript confirm', async({page})=> {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog", dialog => {
        expect(dialog.type()).toEqual("confirm");
        expect(dialog.message()).toEqual("I am a JS Confirm");
        if(dialog.accept())
            {
                expect(page.locator("#result")).toHaveText("You clicked: Ok");
            }
            else
                {
                    expect(page.locator('#result')).toHaveText("You clicked: cancel");
                } // it is used for handling alert, confirm
               
    });
    await page.getByRole('button', {name: 'click for JS Confirm'}).click();
    
});
test('Handle Javascript prompt', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog", dialog => {
        dialog.accept("Hello, Playwright!");  
        dialog.accept();
    })
    await page.getByRole('button', {name: 'Click for JS Prompt'}).click();
    await expect(page.locator("#result")).toEqual("Hello, Playwright!");
});