


import {test,expect} from "@playwright/test";

test("Test for getByRole() locator",async({page})=>{

    await page.goto("https://automationplayground.com/crm/");

    //Sign In link 
    await page.getByRole('link',{name:'Sign In'}).click();

    await expect(page).toHaveTitle("Customer Service - Login");

    //email 
    await page.getByRole('textbox',{name:'Enter email'}).fill("test@gmail.com");

    //password
    await page.getByRole('textbox',{name:'Password'}).fill("test123");

    //checkbox
    await page.getByRole('checkbox',{name:'Remember me'}).check();

    //submit button
    await page.getByRole('button',{name:'Submit'}).click();


await page.waitForTimeout(2000);

})

test("Test for BuiltIn locators",async({page})=>{

await page.goto("https://automationplayground.com/crm/");

//signIn getByText()
await page.getByText("Sign In").click();

//email with getByPlaceholder()
await page.getByPlaceholder("Enter email").fill("test@gmail.com");

//password with getByLabel()
await page.getByLabel("Password").fill("test123");

//checkbox
await page.getByLabel("Remember me").check();

//Submit button with getByText()
await page.getByText('Submit').click();





await page.waitForTimeout(2000);

})


test("Test for Image using getByAltText() locator",async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByAltText("company-branding").highlight();


    await page.waitForTimeout(2000);


})

test("Test for title attribute- getByTitle() locator",async({page})=>{

await page.goto("https://tutorialsninja.com/demo/index.php?");

await page.getByTitle("MacBook").click();

await page.waitForTimeout(2000);


})

test("Test for data-testId attribute using getByTestId()",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    //data-testid="profile-email"

    let text:string=await page.getByTestId("profile-email").innerText();
    console.log("Email is: "+text);
    
    await page.waitForTimeout(2000);
    
})