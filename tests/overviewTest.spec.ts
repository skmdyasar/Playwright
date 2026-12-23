import { log } from "reporting-labs";
import {test,expect} from "../src/fixtures/pageFixture.js";
import checkoutData  from "../src/testData/checkoutData.json" with{type:'json'};

test.beforeEach(async({loginPage, inventoryPage, cartPage, checkoutPage})=>{
    await loginPage.login(process.env.APP_USERNAME!,process.env.APP_PASSWORD!);
    await inventoryPage.addProductToCart(process.env.PRODUCTNAME!);
    await cartPage.navigateToCartPage();
    await cartPage.clickCheckOutBtn();
    await checkoutPage.enterCheckoutForm(checkoutData.customer.firstName,checkoutData.customer.lastName,checkoutData.customer.postalCode);
    await checkoutPage.clickContinueBtn();
})

test("Test for get the product details from Overview page",async({overviewPage})=>{
    let productName=await overviewPage.getFinalProductDetails();
    expect(productName).toBeTruthy();
    console.log("Overview page product details: ",productName);
})

test("Test for Payment details",async({overviewPage})=>{
    let data=await overviewPage.getPaymentDetails();
    console.log(data);
    let amount=data[7];
    expect(data).toContain(amount);
    console.log("Amount data: "+amount);
})

test("Test for Complete purches with successMessage",async({overviewPage})=>{
    await overviewPage.completeProductPurches();
    let message=await overviewPage.getSuccessMessage();
    expect(message).toBe("Thank you for your order!");
    console.log("Process completed: ",message);
})