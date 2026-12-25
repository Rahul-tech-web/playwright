import { test, expect } from '@playwright/test';
 
test('API testing put', async ({ playwright }) => {
const apiContext = await playwright.request.newContext({
ignoreHTTPSErrors: true,
});
 
const response = await apiContext.put(
'https://restful-booker.herokuapp.com/booking/1',
{
headers: {
'Content-Type': 'application/json',
},
data: {
firstname: 'Jim',
lastname: 'Brown',
totalprice: 99,
depositpaid: true,
bookingdates: {
checkin: '2018-01-01',
checkout: '2019-01-01',
},
additionalneeds: 'Breakfast',
},
}
);
 
expect(response.ok()).toBeTruthy();
 
const body = await response.json();
console.log(body);
});