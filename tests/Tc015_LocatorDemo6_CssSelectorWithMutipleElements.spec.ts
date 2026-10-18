
import {test,expect,Locator} from "@playwright/test";


/*
Multiple Elements 
========================
1.allInnerText():Promise<string[]>
 Returns an array of node.innerText values for all matching nodes.

2.all():Promise<Locator[]>
When the locator points to a list of elements, this returns an array of locators.

*/

test("Tets for multiple Elements using cssSelectors with allInnerTexts()",async({page})=>{

    //open application
    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    //multiple elements
    //allInnnerTexts():Promise<string[]>: Returns an array of node.innerText values for all matching nodes.
   
    let allOptions:string[]=await page.locator("div.list-group>a").allInnerTexts();
    console.log("Total options from list: "+allOptions.length);

    //print every text in console
    console.log(allOptions);

    console.log("-------------------");
    
    for(let option of allOptions)
    {
        console.log(option);
        
    }
    
      

})

test.only("Test for Multiple elements using Css with all()",async({page})=>{

await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

let allElements:Locator[]=await page.locator("aside a").all();
console.log("Total options from list: "+allElements.length);//13

for(let option of allElements)
{
console.log(await option.innerText());
if((await option.innerText()).includes("Forgotten Password"))
{
    await option.click();
    break;
}

}


await page.waitForTimeout(2000);

})