

import {test,expect,Locator,Page} from "@playwright/test";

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


test("Test for Jquery single selection dropdown with filter()",async({page})=>{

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

test.only("Test for Multiple Selection dropdown",async({page})=>{

await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");

await page.getByPlaceholder("Select").first().click();

await page.waitForTimeout(1000);

let allOptions:Locator=page.locator("(//div[@class='comboTreeDropDownContainer'])[1]//ul//li//span[@class='comboTreeItemTitle']");
console.log("Total options are: "+allOptions.count);

//multipleselection
await selectMultipleOptions(page,allOptions,["choice 2","choice 3","choice 6 1","choice 6 2 2"]);


/*
let allOptions:Locator=page.locator("(//div[@class='comboTreeDropDownContainer'])[1]//ul//li//span[@class='comboTreeItemTitle']");
console.log('Total options are: '+await allOptions.count());//15

//filter
await allOptions.filter({hasText:"choice 2"}).first().click();
*/

await page.waitForTimeout(3000);

})

//reusable function
async function selectMultipleOptions(page:Page,allOptions:Locator,choices:string[])
{
    for(let choice of choices)
      {
        await allOptions.filter({hasText:`${choice}`}).first().click();
    
    }
}