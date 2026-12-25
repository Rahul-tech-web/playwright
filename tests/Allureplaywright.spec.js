//it is used in CMD command prompt
// Give command ALLURE_RESULT_DIR=Filename will store all the details in it
//--reporter=allure-playwright it stores the result in allure format

//it is used in powershell command prompt
//$env:ALLURE_RESULTS_DIR="Filename"
//npx playwright test --reporter=allure-playwright

// it is used Bash Terminal
// Give command ALLURE_RESULT_DIR=Filename will store all the details in it
//--reporter=allure-playwright it stores the result in allure format


//Generating Allure result files in playwright.config.js
//go to playwright.config.js and give command reporter:"allure-playwright"
//it will automatically creates allure-results folder all the results will store there
// to have specific name for your folder in playwright.config.js we have to use reporter:[["allure-playwright",{outputFolder:"FileName"}]],

//for opening allure report files we have to give command

// for opening allure reports we have to use npx allure serve allure-results