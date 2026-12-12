import { test, expect } from "@playwright/test";
import {LoginPage} from "../src/pages/LoginPage.js";

// in every framework wee need to follow triple A (AAA) pattern means Arrange (PreCondition), Action (act on Locators), Assertions(Validations)

let lp:LoginPage;

test.beforeEach(async({page})=>{
    lp=new LoginPage(page);
    await lp.openLoginPage();
})

test.describe("Swag labs Login Test Cases", () => {

    test("Test for Validating Login Page URL", async({page}) => {
        expect(await lp.getLoginPageURL()).toBe("https://www.saucedemo.com/");
    })

    test("Test for Validating Login Page Title", async({page}) => {
        expect(await lp.getLoginPageTitle()).toContain("Swag Labs");
    })

    test("Test for Standard User Login", async({page}) => {
        await lp.login("standard_user", "secret_sauce");
        expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })

})