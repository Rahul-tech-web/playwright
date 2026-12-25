import {test} from '../fixtures/customfixture';
test('orangehrm', async({page, loginData})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder('Username').fill(loginData.username);
    await page.getByPlaceholder('Password').fill(loginData.password);
    await page.getByRole('button', { name: 'Login' }).click();  
});