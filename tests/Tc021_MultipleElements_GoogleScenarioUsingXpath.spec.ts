


import {test,expect} from "@playwright/test";


test("Test for GoogleSearch scenario using xpath",async({page})=>{

    //open application
    await page.goto("https://www.google.com");

    await page.locator("//textarea[@aria-label='Search']").fill("Mocha");

    await page.waitForTimeout(1000);

    let allOptions:string[]=await page.locator("//ul[@role='listbox']/li").allInnerTexts();
    console.log("Total Elements: "+allOptions.length);

    for(let i of allOptions)
    {
        console.log(i);
        
    }
    









})
