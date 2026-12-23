import {Locator, Page} from "@playwright/test";

export class CheckoutPage {
    private readonly page:Page;
    private readonly fName:Locator;
    private readonly lName:Locator;
    private readonly postalCode:Locator;
    private readonly cancelBtn:Locator;
    private readonly continueBtn:Locator;
    private readonly cartPageText:Locator;
    private readonly paymentPageText:Locator;

    constructor(page:Page) {
        this.page=page;
        this.fName = page.locator("#first-name");
        this.lName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.cancelBtn = page.getByRole("button", {name:"Cancel"});
        this.continueBtn = page.locator("input#continue");
        this.cartPageText = page.locator("span.title");
        this.paymentPageText = page.locator("span.title");
    }

    async enterCheckoutForm(fName:string, lName:string, postal:string) {
        await this.fName.fill(fName);
        await this.lName.fill(lName);
        await this.postalCode.fill(postal);
    }

    async clickContinueBtn() {
        await this.continueBtn.click();
    }

    async getPaymentPageText() : Promise<string> {
        return await this.paymentPageText.innerText();
    }

    async clickCancelBtn() {
        await this.cancelBtn.click();
    }

    async getCartPageText() : Promise<string> {
        return await this.cartPageText.innerText();
    }
}