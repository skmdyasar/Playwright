

import {test,expect, Locator} from "@playwright/test"
import { log } from "console";



test("Test for Pagination scenario",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.getByText("Pagination Web Table").scrollIntoViewIfNeeded();

let allPages:Locator[]=await page.locator("//ul[@id='pagination']/li/a").all();

console.log("Total pages are: "+allPages.length);

for(let i of allPages)
{
    console.log("Page Number is: "+await i.innerText());
        
    //open thatpage
    await i.click();
   let row=await page.locator("//table[@id='productTable']//tbody/tr").count();
   console.log("Total Rows: "+row);
   console.log("Number of Columns: "+await page.locator("//table[@id='productTable']//tbody/tr[1]//td").count());
   
      

}

//scenario: goto page 3 find fitness tracker and check checkbox
for(let i of allPages)
{
    if((await i.innerText()).includes("3"))
    {
        await i.click();

        await page.locator("//table[@id='productTable']//td[text()='Fitness Tracker']/following-sibling::td/input[@type='checkbox']").check();
        break;
    }
}







await page.waitForTimeout(2000);



})