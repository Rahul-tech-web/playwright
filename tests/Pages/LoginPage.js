export class LoginPage {
    page;
    username;
    password;
    Loginbutton;

    constructor(page) {
        this.page = page;
        this.username = page.locator('id=username');
        this.password = page.locator('id=password');
        this.Loginbutton = page.locator('id=login-button');
    }
    async openapplication()
    {
        await this.page.goto("https://www.saucedemo.com/");
    }
      async login(usernamevalue,passwordvalue)
     {
         await this.username.fill(usernamevalue);
         await this.password.fill(passwordvalue);
         await this.Loginbutton.click();
     }
   
} 
