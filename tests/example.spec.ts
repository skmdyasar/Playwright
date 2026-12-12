
import {test ,expect} from "@playwright/test"

//create test suite: collection of test cases
//to run any test suite in sequence : use serial property

test.describe.serial("This is test suite1",()=>{
  test("Test for Google application",async({page})=>{
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google");
  })
  test("Test for CRM application",async({page})=>{
    await page.goto("https://automationplayground.com/crm/");
    await expect(page).toHaveTitle("Customer Service");
  })

  test("Test for Open cart application",async({page})=>{
    await page.goto("https://tutorialsninja.com/demo/index.php?");
    await expect(page).toHaveTitle("Your Store##");

  })
})


test.describe.skip("This is test suite2",()=>{

    test("Test for facebook app" ,async({page})=>{
        await page.goto("https://www.facebook.com");
        console.log("Application title is: "+await page.title());       
})
})