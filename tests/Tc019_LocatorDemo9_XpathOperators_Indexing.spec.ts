

import {test,expect} from "@playwright/test";


test("Test for Registration process for New user  using XpathOperators and Indexing",async({page})=>{

    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register');

    //firstname: xpath with and operator
    await page.locator("//input[@name='firstname' and @class='form-control']").fill("Jugal");

    //lastname: xpath with or operator
    await page.locator("//input[@name='lastname' or @class='form-contro']").fill("Patil");
    
    //Random email
    let email:string="jugal"+new Date().getTime()+"@gmail.com";

    //email: xpath with indexing
    await page.locator("(//input[@class='form-control'])[3]").fill(email);

    //telephone: xpath with position()
    await page.locator("(//input[@class='form-control'])[position()=4]").fill("9809809");
    
    //password:xpath with indexing
    await page.locator("(//input[@class='form-control'])[5]").fill("test123");
    
    //confirm password
    await page.locator("(//input[@class='form-control'])[6]").fill("test123");

    //yes radio button
    await page.locator("(//input[@type='radio'])[2]").check();

    //checkbox
    await page.locator("//input[@type='checkbox']").check();

    //continue button
    await page.locator("//input[@value='Continue']").click();

    //get the text message
        let text:string=await page.locator("(//h1)[2]").innerText();
        console.log("Message: "+text);

    //assertion
    await expect(page.locator("(//h1)[2]")).toHaveText("Your Account Has Been Created!");
    console.log("New user registration is completed!");


    await page.waitForTimeout(2000);

})