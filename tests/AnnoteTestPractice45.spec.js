import {test, expect} from "@playwright/test";
//Annotations is a way of adding some extra information into the test
test('Annote Test Practice',{
    annotation:{
        type:"Jira story",
    }
} ,async({page})=>{
    console.log('Practice');
});
test('Annote test practice2',{
    annotation:[{
       type : "Annotations",
       description : "Test Annotations"
    },
{
      type : "Annotations",
       description : "Test Annotations"
},]
},async({page})=>{
    await page.goto("https://www.google.com/");
})
test.describe('Describe Block1', () => {

    test('Test 1', async ({ page }) => {
        await page.goto('https://www.google.com');
        await expect(page).toHaveTitle(/Google/);
    });

    test('Test 2', async ({ page }) => {
        await page.goto('https://www.bing.com');
    });

});