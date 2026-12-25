//Mainly we require Dotenv package to handle multiple environments
import {test} from "@playwright/test";
test('Handle Multiple Environments', async()=>{
    console.log(process.env.URL);
})