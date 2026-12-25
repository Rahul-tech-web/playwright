import {test,expect} from "@playwright/test";
//Tags are mentioned with test title with the help of these we can filter or we can you might want to run the test with the particular name tag
test.describe('Describe Tags', ()=>{
    test('Practice Test1 @UI', async({page})=>{
        console.log("Practice Test1");
    })
//we can give multiple tags    
    test('Practice Test2 @API @smoke', async({page})=>{
        console.log("Practice Test2");
    })
    test('Practice Test3 @UI', async({page})=>{
        console.log("Practice Test3");
    })
})
//We can provide additional details with the help of tags
test('Practice Test4',{tag: "@UI"},async({})=>{
     console.log("Practice Test4");   
    })
//we can give multiple tags in the form of array    
test('Practice Test5',{tag: ["@API","@smoke"]}, async({})=>{
     console.log("Practice Test5");    
    })    
test('Practice Test6', {tag:"@UI"}, async({})=>{
     console.log("Practice Test6");   
    })    
// In case you want to run only particular tag then use npx playwright test --grep=@tag
// In case you dont want to run test only without certain tag name then we use npx playwright test --grep-invert=@tag
// the tag mentioned here will not run all the tags will run
// categorize tests so you can run specific subsets and filter test results [Highlight end] 
    
