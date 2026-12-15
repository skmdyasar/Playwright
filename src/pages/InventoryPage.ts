import {BasePage} from "../pages/BasePage.js";
import {Page, Locator} from "@playwright/test";


export class InventoryPage extends BasePage {
    private readonly productList;
    private readonly footerList;
    private readonly addToCartBtn;
    private readonly cartOption;
    private readonly selectBropDown;

    constructor(page:Page){
        super(page);
        this.productList = page.locator("div.inventory_item_name");
        this.footerList = page.locator("ul.social a");
        this.addToCartBtn = page.getByRole('button',{name:'Add to cart'});
        this.cartOption = page.locator("span.shopping_cart_badge");
        this.selectBropDown = page.locator("select.product_sort_container");
    }

    async getProductCount() : Promise<number> {
        await this.productList.first().waitFor({state:"visible"});
        return await this.productList.count();
    }

    async printProductDetails() : Promise<string[]> {
        await this.productList.first().waitFor({state:"visible"});
        return await this.productList.allInnerTexts();
    }

    async getFooterCount() : Promise<number> {
        await this.footerList.first().waitFor({state:"visible"});
        return await this.footerList.count();
    }

    async addProductToCart(productName:string) {
        await this.productList.first().waitFor({state:"visible"});
        let allProducts : Locator[] = await this.productList.all();
        for(let product of allProducts){
            if((await product.innerText()).includes(productName)){
                await product.click();
                break;
            }
        }

        await this.addToCartBtn.waitFor({state:"visible"});
        await this.addToCartBtn.click();
        console.log(`Product ${productName} added to cart`);
    }

    async sortProducts(label:string){
        await this.selectBropDown.selectOption({label:label});
    }

}