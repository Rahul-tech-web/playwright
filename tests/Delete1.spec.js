import {test,expect} from "@playwright/test";
test("Delete Example", async function ({request})
 {
   const resp =  await request.post("https://restful-booker.herokuapp.com/auth",{
        headers:
        {
            "Content-Type":"application/json"
        },
        data:
            {
    "username" : "admin",
    "password" : "password123"
          }
        
    })
    const jsonresp = await resp.json();
    const authtoken = jsonresp.token;
    console.log(authtoken);

   const postresponse = await request.post("https://restful-booker.herokuapp.com/booking",{
    headers:
    {
        "Content-Type":"application/json",
    },
    data:
    {
    "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
   })

   const response = await postresponse.json();
   console.log(response);
   const book = response.bookingid
   console.log(response.bookingid);

   const customer = await request.delete("https://restful-booker.herokuapp.com/booking/"+book, {
    headers:
    {
        "Content-Type":"application/json",
        "Cookie":"token="+authtoken
    }
   })
   console.log(customer.status());
   console.log(customer.statusText);






})