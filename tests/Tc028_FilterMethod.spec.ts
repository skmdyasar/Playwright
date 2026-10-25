

import {test,expect,Locator} from "@playwright/test";

test("Test for footer scenario",async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?");

    let allFooters:Locator=page.locator("footer a");

    //with array for of loop is the solution

    console.log("Total footers are: "+await allFooters.count());//16

    
    //locator.filter()
    await allFooters.filter({hasText:'Brands'}).click();

await page.waitForTimeout(2000);


})