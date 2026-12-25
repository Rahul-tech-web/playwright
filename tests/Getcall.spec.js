import {test,expect} from "@playwright/test";
test('Test Get API', async function({request}){
 const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1");
 const respjson = await resp.json();
 console.log(respjson); // returns proper json format

const respheaders = resp.headers();
console.log(respheaders);

const respheadesarray = resp.headersArray();
console.log(respheadesarray);

const status = resp.status();
console.log(status);

expect(status).toBe(200);
const respstatus = resp.statusText();
console.log(respstatus);

expect(resp.ok()).toBeTruthy();// status need to be between 200 and 299
expect(respjson).toHaveProperty("userId",1);
console.log(respjson.body);
})
