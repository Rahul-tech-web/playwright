import {test} from './fixtures/MyCustomFixtures';
test('Pratice test', async({fixture1,workerfixture})=>
{
   console.log(fixture1);
   console.log(workerfixture);
});
test("Practice test 2", async({fixture1})=>{
   console.log(fixture1);
});
// test fixture - Test fixture gets requested by the test and gets rerun per test
// worker fixture - worker fixture only runs per worker
