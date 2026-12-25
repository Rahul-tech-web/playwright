import {test} from '@playwright/test';
import {LoginPage} from './Pages/LoginPage';
import {HomePage} from './Pages/HomePage'; 
test('Login test', async({page})=>{
    const login = new LoginPage(page);
    await login.openapplication();
    await login.login("standard_user","secret_sauce");
    const addtocart = new HomePage(page);
    await expect()
})