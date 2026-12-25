import { test, expect } from '@playwright/test';
test('automationiframe', async({page})=>{
    page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const framepage = page.frameLocator("#courses-iframe");
    
});