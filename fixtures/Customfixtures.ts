import{test as basetest} from '@playwright/test';
type fixture = {
    // Define the structure of your custom fixture here
    fixture1: any;
    fixture2: any;
};
export const testing =  basetest.extend<fixture>({
      fixture1: async({}, use: (value: any) => Promise<void>) => {
        const fixtures = "I am fixture1";
        console.log("Before part of fixture1");
        await use(fixtures);
        console.log("After part of fixture1");
      }
})