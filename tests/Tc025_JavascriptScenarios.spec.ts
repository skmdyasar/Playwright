

import {test,expect, Locator} from "@playwright/test";


test("Test for get the title of application using Javascript command",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    console.log(await page.title());//Pw

    //get the title from Js
    let appTitle=await page.evaluate(()=>{
                    //js command
                    return document.title;
                    })

    console.log("Application title is: "+appTitle);
    
})

test("Test for refresh webpage using Js command",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.waitForTimeout(2000);

//await page.reload();

//Using Js command
await page.evaluate(()=>{
    window.history.go();
})

})

test("Test for Interact and perfrom action on WebElement using Js command",async({page})=>{

await page.goto("https://formy-project.herokuapp.com/form");

//await page.getByPlaceholder("Enter first name").fill("Jay");


//perform action with Js commands

await page.evaluate(()=>{
    const fname=document.querySelector("#first-name") as HTMLInputElement;
    fname.value="Jay";

})

await page.waitForTimeout(2000);

//click on Element
await page.evaluate(()=>{
    const radioButton=document.querySelector("#radio-button-2") as HTMLButtonElement;
    radioButton.click();
})

await page.waitForTimeout(2000);



})

test("Test for hidden Element using Javascript command",async({page})=>{

await page.goto("https://www.letskodeit.com/practice");


let inputelement:Locator=page.locator("#displayed-text");
console.log("Is element is displayed on the page?: "+await inputelement.isVisible());//true
console.log("Is element is hidden?: "+await inputelement.isHidden());//false
await inputelement.fill("Hello....");

//click on hide button
await page.locator('#hide-textbox').click();

//element is hidden
console.log("Is element is displayed on the page?: "+await inputelement.isVisible());//false
console.log("Is element is hidden?: "+await inputelement.isHidden());//true
//hidden elemement automation not possible with playwright
//await inputelement.fill("Hello....");

//hidden element we can automate using js commands

await page.evaluate(()=>{

    let element=document.querySelector("#displayed-text") as HTMLInputElement;
    element.value="Hello All!";

})

await page.waitForTimeout(1500);

//click on show button
await page.locator("#show-textbox").click();







await page.waitForTimeout(2000);







})

test.only("Test for disable element automation in Playwright",async({page})=>{

    await page.goto("https://www.letskodeit.com/practice");

    let element:Locator=page.locator("#enabled-example-input");

    console.log("Is element disabled?: "+await element.isDisabled()); //false
    
    //click on disable button
    await page.locator("#disabled-button").click();

    //element will be disabled
    console.log("Is element disabled?: "+await element.isDisabled());//true

    //enter some data into disable element using PW
    //await element.fill("Hello");Error

    //To automate disable element use Js command
    await page.evaluate(()=>{
        let inputEle=document.querySelector("#enabled-example-input") as HTMLInputElement;
        inputEle.value="Hello All!";
    })

    console.log("Is element disabled?: "+await element.isDisabled());//true



})