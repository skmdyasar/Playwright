import {test, expect} from "../src/fixtures/pageFixture.js";

test.beforeEach(async({loginPage, inventoryPage, cartPage})=>{
   await loginPage.login(process.env.APP_USERNAME!,process.env.APP_PASSWORD!);//reading environent variables
   await inventoryPage.addProductToCart(process.env.PRODUCTNAME!);
   await cartPage.navigateToCartPage();
})

test("Test for getting total products at cart page", async({cartPage}) => {
   // await cartPage.navigateToCartPage();
   let prodCount = await cartPage.getCartProductCount();
   expect(prodCount).toBe(1);
   console.log("product count is", prodCount);
})

test("Test get the Cart Product detail", async({cartPage})=>{
   // await cartPage.navigateToCartPage();
   let product : string = await cartPage.getCartProductDetails();
   expect(product).toContain("Sauce Labs");
   console.log("product is", product);
})

test("Test for Remove Product", async({cartPage})=>{
   // await cartPage.navigateToCartPage();
   await cartPage.removeProduct();
   expect(await cartPage.getCartProductCount()).toBe(0);
   console.log("User Removed Product Sucessfully");
})

test("Test for Continue Shopping Btn", async({cartPage, page})=>{
   // await cartPage.navigateToCartPage();
   await cartPage.goToContinueShopping();
   expect(page).toHaveURL(/inventory\.html/);
   console.log("User Navigated to Inventory Page");
})

test("Test for CheckOut Btn", async({cartPage, page})=>{
   // await cartPage.navigateToCartPage();
   await cartPage.clickCheckOutBtn();
   let text : string = await cartPage.getCheckoutPageHeadingText();
   expect(text).toBe("Checkout: Your Information");
   console.log("User Navigated to Checkout Page");
})
