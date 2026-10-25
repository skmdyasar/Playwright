

import {test,expect, Locator} from "@playwright/test";

test("Test for Redbus bootstrap/Autosuggestion dropdown",async({page})=>{

//open application
await page.goto("https://www.redbus.in/");

//from dropdown
await page.locator("#srcinput").fill("Pune");

await page.waitForTimeout(1500);


let allOptions:Locator[]=await page.locator("div[class^='listItem'] div[role='heading']").all();
console.log("Total options are: "+allOptions.length);

for(let option of allOptions)
{
    console.log(await option.innerText());
    //select Katraj, Pune
    if((await option.innerText()).includes("Katraj, Pune"))
    {
        //click
        await option.click();
        break;
    }
    
}


await page.waitForTimeout(3000);

})

test("Test for Jquery single selection dropdown",async({page})=>{

    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');

    await page.locator("#justAnotherInputBox").click();

    await page.waitForTimeout(2000);

    //get the count and print every option in console
    let allOptions:Locator[]=await page.locator("(//div[@class='comboTreeDropDownContainer'])[3]//li/span[@class='comboTreeItemTitle']").all();
    console.log("Total options are: "+allOptions.length);

    //arry.filter()

//   allOptions.filter(async(option)=>{
//       let element=option.filter({hasText:'choice 6 2 1'});
//       await element.click();
//     })

//Note:
//Array.filter() does not execute asynchronous callbacks and does not wait for the click operation.
   
    
    for(let option of allOptions)
    {
        console.log(await option.innerText());
        if((await option.innerText()).includes("choice 6 2 1"))
        {
            await option.click();
            break;
        }
        
    }
    




})


test.only("Test for Jquery single selection dropdown with filter()",async({page})=>{

    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');

    await page.locator("#justAnotherInputBox").click();

    await page.waitForTimeout(2000);

    //get the count and print every option in console
    let allOptions:Locator=page.locator("(//div[@class='comboTreeDropDownContainer'])[3]//li/span[@class='comboTreeItemTitle']");
    console.log("Total options are: "+await allOptions.count());

    //Note:
//Array.filter() does not execute asynchronous callbacks and does not wait for the click operation.
   

    //without array
    await allOptions.filter({hasText:'choice 6 2 1'}).click();

    await page.waitForTimeout(3000);

})