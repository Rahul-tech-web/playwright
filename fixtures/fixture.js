import{test as basetest} from '@playwright/test';

basetest.extend<{loginlogoutfixture: any}>({
    loginlogoutfixture : async({page},use)=>{
        loginlogoutfixture = undefined;
        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user");
        await page.locator("#password").fill("secret_sauce");
        await page.locator("input[value='login']");

        await use(loginlogoutfixture);

        await page.getByRole('button',{name: 'Open Menu'}).click();
        await page.getByRole('link', {name: 'Logout'}).click();
    }
})