import {Page, Locator} from "@playwright/test";

export class  OverviewPage {
    private readonly page : Page;
    private readonly productName : Locator;
    private readonly paymentData : Locator;
    private readonly cancelButton:Locator;
    private readonly finishButton:Locator;
    private readonly successMessage:Locator;
    
    constructor(page:Page){
        this.page = page;
        this.productName = page.locator("div.inventory_item_name");
        this.paymentData = page.locator("div.summary_info div[class$='label']");
        this.cancelButton=page.locator("#cancel");
        this.finishButton=page.locator("#finish");
        this.successMessage=page.locator("h2.complete-header");
    }

    async getFinalProductDetails():Promise<string> {
       return await this.productName.innerText();
    }

    async getPaymentDetails():Promise<string[]> {
        return await this.paymentData.allInnerTexts();
    }

    async clickOnCancel() {
        await this.cancelButton.click();
    }

    async completeProductPurches() {
        await this.finishButton.click();
    }

   async getSuccessMessage():Promise<string> {
    return await this.successMessage.innerText();
   }
}