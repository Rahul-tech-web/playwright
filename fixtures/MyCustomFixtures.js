import {test as basetest} from '@playwright/test';
export const test = basetest.extend<{fixture1: string,workerfixture: string}>({
        fixture1: async({}, use)=> {
            const fixture1 = "I am fixture 1";
            console.log("Before part of fixture 1");
            await use(fixture1);
            console.log("After part of fixture 1")
        },
      workerfixture: [async({}, use)=> {
        const workerfixture = "I am worker fixture";
        console.log("Before part of worker fixture");
        await use(workerfixture);
        console.log("After part of worker fixture");
      },{scope: 'worker'}]
})