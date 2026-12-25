import {test,expect} from '@playwright/test';
import data from "./TestData/testdata.json";
import login from "./TestData/LoginData.json";
test('orangehrm', async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder('Username').fill("Admin");
    await page.getByPlaceholder('Password').fill("admin123");
    await page.getByRole('button', { name: 'Login' }).click();  
});
test("Verify timesheet card navigation on dashboard page", async({page,context})=>{
    await expect(page.locator("#app")).toContainText("Quick Launch");
    await expect(page.getByRole('button', {name: 'Timesheets'})).toBeVisible();
    await page.getByRole('link', {name:'Time'}).click();
    await expect(page.getByLabel('Topbar Menu').getByRole('list')).toContainText('Timesheets');
});
test('Add Candidate for Recruitment', async({page})=>{
    await page.getByRole('link', {name:'Recruitment'}).click();
    await page.getByRole('button',{name: 'Add'}).click();
    await page.getByPlaceholder("First Name").fill(data.FirstName);
    await page.getByPlaceholder("Last Name").fill(data.LastName);
    await page.getByPlaceholder("Middle Name").fill(data.MiddleName);
    await page.getByPlaceholder('Type here').first().fill(data.Typehere);
    await page.getByRole('button',{name:'Save'}).click();
    await expect(page.getByText('Application Stage')).toBeVisible();
});