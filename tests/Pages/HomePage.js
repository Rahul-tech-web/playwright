import {test} from '@playwright/test';
class HomePage 
{
    Page;
    homepage;
    removebackaddtocart;
    addtocart;
    carticon;
    constructor(page) {
        this.page = page;
        this.homepage = page.getByText('Swag labs');
        this.removebackaddtocart = page.locator('id=remove-sauce-labs-backpack');
        this.addtocart = page.locator('id=add-to-cart-sauce-labs-backpack');
        this.carticon = page.locator('id=shopping-cart-container');
    }

    async backpackaddtocart()
    {
        await this.addtocart.click();
    }
    async gotocart()
    {
        await this.carticon.click();
    }

}