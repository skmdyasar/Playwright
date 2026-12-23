import {test, expect} from "../src/fixtures/pageFixture.js";
import checkoutData from "../src/testData/checkoutData.json" with {type:"json"};

test.beforeEach(async({loginPage, inventoryPage, cartPage, page})=>{
    await loginPage.login(process.env.APP_USERNAME!,process.env.APP_PASSWORD!);//reading environent variables
    await inventoryPage.addProductToCart(process.env.PRODUCTNAME!);
    await cartPage.navigateToCartPage();
    await cartPage.clickCheckOutBtn();
    expect(page).toHaveURL(/checkout-step-one\.html/);
})

test("Test for Positive Checkout flow", async({checkoutPage, page}) => {
    await checkoutPage.enterCheckoutForm(checkoutData.customer.firstName, checkoutData.customer.lastName, checkoutData.customer.postalCode);
    await checkoutPage.clickContinueBtn();
    expect(await checkoutPage.getPaymentPageText()).toBe("Checkout: Overview");
    expect(page).toHaveURL(/checkout\-step\-two\.html/);
    console.log("User Navigated to Payment Page Sucesfully");
})

test("Test for Cancel Checkout Btn", async({checkoutPage, page}) => {
    await checkoutPage.clickCancelBtn();
    expect(await checkoutPage.getCartPageText()).toBe("Your Cart");
    expect(page).toHaveURL(/cart\.html/);
    console.log("User Navigated to Cart Page Sucesfully");
})
