import { test, expect, request } from '@playwright/test';
let reqContext2;
test.beforeAll('before all test', async () => {
    reqContext2 =await request.newContext({
        baseURL: 'https://restful-booker.herokuapp.com',

        ignoreHTTPSErrors: true,
    });
});

test('Api testing get', async ({ playwright }) => {
const apiContext = await playwright.request.newContext({ignoreHTTPSErrors: true,}); // request object is created request method is used for http methods 
const response = await apiContext.get('https://restful-booker.herokuapp.com/booking/');// with the help of request get method is requested
expect(response.ok()).toBeTruthy();// checking the  status code of response
console.log(await response.json());// printing the response in console
});





// perform get call with path parameter


test('Api testing get 4', async ({ playwright }) => {
const response2 = await reqContext2.get('/booking/8');
expect(response2.ok()).toBeTruthy();// checking the  status code of response
console.log(await response2.json());// printing the response in console
});

// perform get call with query parameter
test('Api testing get 5', async ({ playwright }) => {
const response3 = await reqContext2.get('/booking?firstname=Mark&lastname=Jones');
expect(response3.ok()).toBeTruthy();// checking the  status code of response
console.log(await response3.json());// printing the response in console
});