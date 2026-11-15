

import {test,expect} from "@playwright/test";

//By default, dialogs are auto-dismissed by Playwright, so you don't have to handle them.

test("Test for auto dismiss simple alert by playwright",async({page})=>{

await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

//login button click
await page.getByRole('button',{name:"Log In"}).click();

//alert will open and automatically dismiss by playwright

//email
await page.locator("input.email-input").fill("test123");

await page.waitForTimeout(2000);

})

test("Test for manually handling simple alert ",async({page})=>{

    // dialog event you should trigger before alert opens
    page.on('dialog',async(alertBox)=>{//here alertBox is variable name which point to current alert window

        console.log("....Alert handles manually....");
        console.log("Current active Alert type is: "+alertBox.type());
        console.log("Current active alert text is: "+alertBox.message());
        
        //Ok
        await alertBox.accept();
       
    })


    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

    
    //login button click
    await page.getByRole('button',{name:"Log In"}).click();
    //here page.on('dialog') event will trigger 

    //email
    await page.locator("input.email-input").fill("test123");

    await page.waitForTimeout(2000);


})


test("Test for Simple alert automation",async({page})=>{

    //trigger dialog event
    page.on('dialog',async(alertBox)=>{

        if(alertBox.type()==='alert')
        {
            console.log("Alert type is: "+alertBox.type());
            
            console.log("Alert text is: "+alertBox.message());

            //ok
           await alertBox.accept();
            
        }

    })



    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    //button1
    await page.locator("//button").first().click();

    //alert will appear and auto dimissed by playwright

    //assert this alertstep: current locator matching with text
    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");
    //console.log("Simple alert Autodismissed by playwright!");
    console.log("REsult is: "+await page.locator("#result").innerText());
    
    console.log("Simple alert automated!");
    


})


test("Test for Confirmation alert",async({page})=>{

await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

//2nd button
await page.locator("//button").nth(1).click();

//alert will appear and auto dismiss by playwright means pw clicked on cancel button

await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
console.log("Result is: "+await page.locator("#result").innerText());

console.log("Confirmation alert automated!");




})


test("Test for Confirmation alert and handle manually",async({page})=>{


    //trigger dialog event
    page.on('dialog',async(alertBox)=>{

        if(alertBox.type()==='confirm')
        {
            console.log("Alert type is: "+alertBox.type());
            console.log("Alert text is: "+alertBox.message());

            //cancel button
            await alertBox.dismiss();
            
            
        }


    })


await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

//2nd button
await page.locator("//button").nth(1).click();

await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
console.log("Result is: "+await page.locator("#result").innerText());

console.log("Confirmation alert automated!");

})


test("Test for prompt alert by plawright autodimiss part",async({page})=>{

await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

//3rd button
await page.locator("//button").last().click();

console.log("Result is: "+await page.locator("#result").innerText());
await expect(page.locator("#result")).toHaveText("You entered: null");
console.log("Prompt alert automated by playwright!");


})


test("Test for prompt alert by manually by event",async({page})=>{

page.on('dialog',async(alertBox)=>{

    if(alertBox.type()==='prompt')
    {
        console.log("Alert type is: "+alertBox.type());
        console.log("Alert text is: "+alertBox.message());

        //prompt alert with ok
        await alertBox.accept("Hello All!");
        
        
    }
})




await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

//3rd button
await page.locator("//button").last().click();

console.log("Result is: "+await page.locator("#result").innerText());
await expect(page.locator("#result")).toHaveText("You entered: Hello All!");
console.log("Prompt alert automated!");

})