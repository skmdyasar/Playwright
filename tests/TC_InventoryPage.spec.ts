import { test, expect } from "@playwright/test";
import {LoginPage} from "../src/pages/LoginPage.js";
import {InventoryPage} from "../src/pages/InventoryPage.js";

// in every framework wee need to follow triple A (AAA) pattern means Arrange (PreCondition), Action (act on Locators), Assertions(Validations)

let lp:LoginPage;
let invp:InventoryPage;

test.beforeEach(async({page})=>{
    lp=new LoginPage(page);
    await lp.openLoginPage();
    await lp.login("standard_user", "secret_sauce");
    expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    invp=new InventoryPage(page);
})

test("Test for Total Products from Inventory", async({page}) => {
    let totalProductsCount = await invp.getProductCount();
    expect(totalProductsCount).toBe(6);
    console.log(`Total Products are ${totalProductsCount}`);
})

test("Test for Total Products Details", async({page}) => {
    let allProducts = await invp.printProductDetails();
    console.log(allProducts);
    expect(allProducts).toContain("Sauce Labs Fleece Jacket");
    console.log("Product Found!");
})

test("Test for Adding Product into Cart", async({page}) => {
    await invp.addProductToCart("Sauce Labs Bike Light");
    await expect(page.url()).toContain("/inventory\-item");
})
