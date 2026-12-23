import {Locator, Page} from "@playwright/test";

export class CartPage {
    private readonly page : Page;
    private readonly cartBtn : Locator;
    private readonly removeBtn : Locator;
    private readonly conShopBtn : Locator;
    private readonly checkOutBtn : Locator;
    private readonly cartProductName : Locator;
    private readonly checkoutPageHeading : Locator;

    constructor(page:Page) {
        this.page = page;
        this.cartBtn = page.locator("a.shopping_cart_link");
        this.removeBtn = page.getByRole('button', {name : "Remove"});
        this.conShopBtn = page.locator('#continue-shopping');
        this.checkOutBtn = page.locator('#checkout');
        this.cartProductName = page.locator('div.inventory_item_name');
        this.checkoutPageHeading = page.locator("span.title");
    }

    async navigateToCartPage(){
        await this.cartBtn.click();
    }

    async getCartProductCount() : Promise<number> {
        return await this.cartProductName.count()
    }

    async getCartProductDetails() : Promise<string>{
        return this.cartProductName.innerText();
    }

    async removeProduct() {
        await this.removeBtn.click();
    }

    async goToContinueShopping(){
        await this.conShopBtn.click();
    }

    async clickCheckOutBtn() {
        await this.checkOutBtn.click();
    }

    async getCheckoutPageHeadingText() : Promise<string> {
        return await this.checkoutPageHeading.innerText();
    }
}

