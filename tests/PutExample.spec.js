import {test,expect,playwright} from '@playwright/test';
test('PutExample', async({playwright})=> {
const Request= playwright.request.newContext({ignoreHTTPSErrors: true,});
const Response = (await Request).post("https://restful-booker.herokuapp.com/auth",{headers:{
    "Content-Type":"application/json",
},
      data:{
        "username" : "admin",
        "password" : "password123"
      }
    })
    const ResponseJSON = (await Response).json;
    const Res = ResponseJSON.token;
    console.log("Look into these", Res);

})