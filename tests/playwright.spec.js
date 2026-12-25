import { test, expect } from '@playwright/test';

test.beforeEach(async({page})=> {
  console.log("Before Each test");
});
test.afterEach(async({page})=> {
  console.log("After Each Test Case");
});
test.beforeAll('practice before all', async({browser})=> {
  console.log("Before All test case");
});
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('//*[@id="user-name"]').fill('standard_user');
  await page.locator('//*[@id="password"]').fill('secret_sauce');
  await page.locator('//*[@id="login-button"]').click();
});

test('practice of locator method with option', async({page}) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator(".form_group",{has: page.locator('//*[@id="user-name"]')}).click();
  await page.locator(".form_group",{has: page.locator('//*[@id="user-name"]')}).pressSequentially('standard_user');

  await page.locator(".form_group", {hasNot: page.locator('//*[@id="user-name"]')}).click();
   await page.locator(".form_group", {hasNot: page.locator('//*[@id="user-name"]')}).pressSequentially('secret_sauce');
});

test('getby', async({page})=> {
  await page.goto('https://demo.nopcommerce.com/login');
  await page.getByLabel("Email:").fill('test@example.com');
  await page.getByPlaceholder("search store").fill('mobiles');
  await page.getByAltText("nopCommerce demo store").click();
  await page.getByTitle("nopCommerce demo store").first().click();
  await page.getByTestId("username").fill('testuser');
});

test('assersions', async ({ page }) => {
  // Auto retrying assertions
  // These assertions will retry until the assertion passes or the assertion timeout is reached.
  // Non-retrying assertions
  // These assertions allow you to test any condition, but do not auto-retry.

  await page.goto('https://www.saucedemo.com/');
  
   await expect(page.locator("input[data-test='username']")).toHaveCount(1);
   await expect(page.locator("input[data-test='login-button']")).toBeEnabled();
   //await expect(page.locator("input[data-test='login-button']")).toBeDisabled();
   await expect(page.locator("input[data-test='login-button']")).toBeVisible();
  await expect(page.locator("input[data-test='login-button']")).toHaveValue('Login');
   await expect(page.locator("input[data-test='login-button']")).toHaveAttribute('id','login-button');
   await expect(page.locator("input[data-test='login-button']")).toHaveId('login-button');
  // await expect(page).toHaveTitle('Swag labs');
   await expect(page).toHaveURL('https://www.saucedemo.com/');
   await expect(page).toHaveTitle('Swag Labs');
// to reverse the assersion decisions above are given
   await expect(page.locator("input[data-test='login-button']")).not.toHaveText("LoginId");
// if any assersion fail it will not proceed further to avoid that make the execution soft 
  await expect.soft(page.locator("input[data-test='login-button']")).toBeEnabled();
});

// test annotations
test("Practice of Test1", async ({ page,browserName }) => {
    test.skip(browserName === 'firefox', 'skipping testcase is for firefox');

    console.log("Test1 is running");
    console.log("Ending Practice Test1");
});
test("Practice of Test2", async({page})=> {
    test.fixme();
  console.log("Test2 is running");
  console.log("Ending Practice Test2");
});
test("Practice of Test3", async({page})=> {
  console.log("Test3 is running");
  console.log("Ending Practice Test3");
});
test("Practice of Test4", async({page})=> {
  console.log("Test4 is running");
  console.log("Ending Practice Test4");
});
test('fill', async({page})=> {
  await page.goto("https://www.google.com/");
  await page.locator("textarea[role='combobox']").pressSequentially("Trader",{delay:1000});
  await page.locator("textarea[role='combobox']").press("ArrowDown");
  await page.locator("textarea[role='combobox']").press("Enter");
})

test('click', async ({ page }) => {
  await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

  // Right click on the button
  await page.getByText('right click me', {exact: true}).click({button: 'right'});
  await page.getByText('Edit',{exact:true}).click();
});
 test('Handle Radio Button', async({page})=> {
  await page.goto('https://artoftesting.com/samplesiteforselenium');
  const radio  = await page.locator("//*[@id='male']").check();
  await expect(radio).toBeChecked();
});
test('Handle Checkbox', async({page})=> {
  await page.goto("https://artoftesting.com/samplesiteforselenium");
  await page.locator(".Automation").check();
  await expect(page.locator(".Automation")).toBeChecked();

  await page.locator(".Automation").uncheck();
});
test('Handle select dropdown with value and visible text', async({page})=>
{
   await page.goto("https://artoftesting.com/samplesiteforselenium");
   await page.locator("//*[@id='testingDropdown']").selectOption({value:'Database'})
});
test('Handle select dropdown with label', async({page})=>{
   await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_option_label");
   await page.frameLocator('iframe[name="iframeResult"]').getByLabel('choose a car:').selectOption("Mercedes");
});
test('Handle Multiple Select DropDown', async({page})=>{
  await page.goto('https://demoqa.com/select-menu');
  await page.locator("#cars").selectOption(['Audi','volvo']);
});
test('Handle Dialog', async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.on("dialog",dialog=>{
    expect(dialog.type).toEqual("alert");
    expect(dialog.message()).toEqual("I am a JS Alert");
    dialog.accept();
  });
  await page.getByRole('button',{name:'Click For Js Alert'}).click();
  expect(page.locator("#result")).toHaveText("You successfully clicked on alert");
});

test('Handle iframe with Name', async({page})=>{
  await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form");
  
});
test('Handle New Page', async({context})=>{
     const Page = await context.newPage();
   await page.goto("https://testpages.eviltester.com/pages/navigation/windows-names/");
   await expect(Page).toHaveTitle("Windows Links");
     const pagepromise  = context.waitForEvent("page");
   await Page.locator("#gobasicajax").click();
    const pages = await pagepromise;
    await pages.waitForLoadState();
  await expect(pages).toHaveTitle("Linked Page with Window Name");
  await pages.locator("#window-name-button").click();
});
