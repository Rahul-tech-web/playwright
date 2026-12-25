import {test,expect} from "@playwright/test";
import { request } from "node:http";
test("Post call Example with token and booking id", async function ({request})
{
    const postresponse = await request.post("https://restful-booker.herokuapp.com/auth",
        {headers:
             {
                'Content-type':'application/json'
             },
         data:
         {
            "username" : "admin",
            "password" : "password123"
         }    
        }
    );
    console.log(postresponse.status());
    console.log(await postresponse.json());
})
test("Post call booking with BookingID", async function ({request})
{
    
    const  resp = await request.post("https://restful-booker.herokuapp.com/booking",{headers:
        {
            "Content-Type":"application/json"
        },
        data:{
            "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
        },
         "additionalneeds" : "Breakfast"
    }
    });
  const creating  = await resp.json();
  console.log(creating);
 console.log(creating.bookingid);
expect(creating.bookingid).not.toBeNull();
console.log(resp.status());
console.log(creating.booking.firstname); 
})
