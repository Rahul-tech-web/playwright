import{test,request} from '@playwright/test';

test('API testing post', async({playwright}) => {
    const Context = await playwright.request.newContext({ignoreHTTPSErrors: true,});
    const response = await Context.post('https://restful-booker.herokuapp.com/booking/', {
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            data: {
                                "firstname": "Jim",
                                "lastname": "Brown",
                                "totalprice": 99,
                                "depositpaid": true,
                                "bookingdates": {
                                    "checkin": "2018-01-01",
                                    "checkout": "2019-01-01"
                                },
                                "additionalneeds": "Breakfast"
                            }
                        });
                        console.log(await response.json());
});