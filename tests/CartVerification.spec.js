import {test} from '@playwright/test';
import {LoginPage} from './Pages/LoginPage';

test('LoginVerification', async({page})=> {
     const loginDetails = new LoginPage(page);
     await loginDetails.openapplication();
     await loginDetails.login('standard_user','secret_sauce');
})