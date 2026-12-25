import {test, expect,request} from'@playwright/test';
test('Delete Example', async({playwright})=>{
 const Context = await playwright.request.newContext({ignoreHTTPSErrors: true,});    
const response = await Context.post("https://restful-booker.herokuapp.com/auth", {headers:{
        'Content-Type' : 'application/json',
      },
      data: {
        "username" : "admin",
        "password" : "password123"
             }
    })
    const jsonresponse = await response.json();
    const token = jsonresponse.token;
    console.log(token);

    const Con = await playwright.request.newContext({ignoreHTTPSErrors: true,});    
    const Res = await Con.post("https://restful-booker.herokuapp.com/booking", {
      headers: {
        'Content-Type': 'application/json'
      },
      data: {
        "firstname": "Rahul",
        "lastname": "Mahankali",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
          "checkin": "2018-01-01",
          "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
      }
    });
    const macbook = await Res.json();
    const bookingid = macbook.booking.bookingid;
    console.log(bookingid);


    const Deletereq = await playwright.request.newContext({ignoreHTTPSErrors: true});
     const DeleteRes  = await Deletereq.delete("https://restful-booker.herokuapp.com/booking/"+bookingid,{
      headers:
      {
        "Content-Type":"application/json",
        "Cookie": "token="+token
      }

    })
      console.log(DeleteRes.status());
      console.log(DeleteRes.statusText());
   
})