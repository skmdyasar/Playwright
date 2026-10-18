

import {test,expect} from "@playwright/test";

test("Test for Google search scenario",async({page})=>{

    //open application
    await page.goto("https://www.google.com/");

    //search for keyword
    await page.locator("textarea[name='q']").fill("Playwright");

    //wait
    await page.waitForTimeout(1000);
    
    //get the list of options: ul[role='listbox']>li 10 options
    let allOptions:string[]=await page.locator("ul[role='listbox']>li").allInnerTexts();
    console.log("Total search options are: "+allOptions.length);

    for(let option of allOptions)
    {
        console.log(option);
        
    }
    


})