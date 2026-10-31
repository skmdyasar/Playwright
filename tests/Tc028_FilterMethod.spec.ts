

import {test,expect,Locator, LocatorScreenshotOptions} from "@playwright/test";

test("Test for footer scenario",async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?");

    let allFooters:Locator=page.locator("footer a");

    //with array for of loop is the solution

    console.log("Total footers are: "+await allFooters.count());//16

    
    //locator.filter()
    await allFooters.filter({hasText:'Brands'}).click();

await page.waitForTimeout(2000);


})


test.only("Test for Amazon Search with filter()",async({page})=>{

await page.goto("https://www.amazon.in/");

await page.locator("#twotabsearchtextbox").fill("Samsung");
await page.waitForTimeout(1500);

//list
let allOptions:Locator=page.locator("div.s-suggestion");//...total 10
let ele:Locator=allOptions.filter({hasText:'a36 5g'});
console.log("Text is: "+await ele.innerText());
//click
await ele.click();


await page.waitForTimeout(2000);

})