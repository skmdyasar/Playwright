import { Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class LoginPage extends BasePage {
    //  Locators
    private readonly userName;
    private readonly password;
    private readonly loginBtn;

    // constructor
    constructor(page:Page){
        super(page);
        this.userName = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginBtn = page.getByRole("button", {name:"Login"});
    }

    //  methods (actions)
    async openLoginPage() : Promise<void> {
        await this.page.goto("/"); // this will take the base Url value from the config file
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

    async getLoginPageTitle() : Promise<string> {
        return await this.page.title();
    }

    async getLoginPageURL() : Promise<string> {
        return await this.page.url();
    }

    async login(un:string, pswd:string) : Promise<void> {
        await this.fillUserName(un);
        await this.fillPswd(pswd);
        await this.clickLoginBtn();
    }

}