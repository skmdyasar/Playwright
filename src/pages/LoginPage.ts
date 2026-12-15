import { Locator, Page } from "@playwright/test";

export class LoginPage {
    //  Locators
    private readonly page : Page;
    private readonly userName:Locator;
    private readonly password:Locator;
    private readonly loginBtn:Locator;
    private readonly errorMsg:Locator;

    // constructor
    constructor(page:Page){
        this.page = page;
        this.userName = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginBtn = page.getByRole("button", {name:"Login"});
        this.errorMsg = page.locator("h3[data-test='error']");
    }

    //  methods (actions)
    async openLoginPage() : Promise<void> {
        await this.page.goto("/"); // this will take the base Url value from the config file
        await this.userName.waitFor({state:"visible"});
    }

    async fillUserName(un:string) : Promise<void> {
        await this.userName.waitFor({state:"visible"});
        await this.userName.fill(un);
    }

    async fillPswd(pswd:string) : Promise<void> {
        await this.password.fill(pswd);
    }

    async clickLoginBtn() : Promise<void> {
        await this.loginBtn.click();
    }

    async login(un:string, pswd:string) : Promise<void> {
        await this.fillUserName(un);
        await this.fillPswd(pswd);
        await this.clickLoginBtn();
    }

    async getErrormsg() : Promise<string> {
        return await this.errorMsg.innerText();
    }
}
