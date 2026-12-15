import {test, expect} from "../src/fixtures/pageFixture.js";
import loginData from "../src/testData/loginData.json" with {type: "json"};
import {excelDDT} from "../src/utility/ExcelDDT.js";


// test.beforeEach(async({loginPage})=>{
//     await loginPage.openLoginPage();
// })


// test("Test for Validating Login Page URL", async({page, reusable}) => {
//     // expect(await reusable.getPageURL()).toBe("https://www.saucedemo.com/");
//     await expect(page).toHaveURL(/saucedemo/);
//     // await expect(page).toHaveURL(/inventory/);
// })

// test("Test for Validating Login Page Title", async({page}) => {
//     // expect(await reusable.getPageTitle()).toContain("Swag Labs");
//     await expect(page).toHaveTitle(/Labs/);
// })

test("Test for Login functionality with valid userName and Valid Password", async({page, loginPage, reusable}) => {
    await loginPage.login(loginData.validUserValidPassword.username, loginData.validUserValidPassword.password);
    await expect(page).toHaveURL(/inventory/);
})

test("Test for Login functionality with valid userName and InValid Password", async({page, loginPage, reusable}) => {
    await loginPage.login(loginData.validUserInvalidPassword.username, loginData.validUserInvalidPassword.password);
    expect(await loginPage.getErrormsg()).toContain("Epic sadface: Username and password do not match any user in this service");
})

let loginDDTSet = excelDDT("loginddt");
for(let loginDDT of loginDDTSet){
    test(`Test for Login functionality with ${loginDDT.username} and ${loginDDT.password}`, async({page, loginPage, reusable}) => {
        await loginPage.login(loginDDT.username, loginDDT.password);
        expect(await loginPage.getErrormsg()).toContain("Epic sadface: Username and password do not match any user in this service");
        console.log(await loginPage.getErrormsg());
    })
}

test("Test for Login functionality with Invalid userName and InValid Password", async({page, loginPage, reusable}) => {
    await loginPage.login(loginData.invalidUserInvalidPassword.username, loginData.invalidUserInvalidPassword.password);
    expect(await loginPage.getErrormsg()).toContain("Epic sadface: Username and password do not match any user in this service");
    console.log(await loginPage.getErrormsg());
})
