import { test, expect, request } from '@playwright/test';
 
test('Post Call Example With Token And BookingID', async ({ playwright }) => {
const apiContext = await playwright.request.newContext({
ignoreHTTPSErrors: true,
});
 
const response = await apiContext.post(
'https://restful-booker.herokuapp.com/auth',
{
headers: {
'Content-Type': 'application/json',
},
data: {
username: 'admin',
password: 'password123',
},
}
);
 
expect(response.ok()).toBeTruthy();
console.log(await response.json());
});