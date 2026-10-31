
import {test,expect} from "@playwright/test";


test("Test for date picker where we are passing direct date",async({page})=>{

await page.goto("https://formy-project.herokuapp.com/datepicker");

await page.locator("#datepicker").fill("10/31/2026");

await page.waitForTimeout(2000);


})

test("Test for datePicker as per user expectation",async({page})=>{


await page.goto("https://formy-project.herokuapp.com/datepicker");

await page.locator("#datepicker").click();

//expectations
let date:string="30";
let month:string="June";
let year:string="2027";

//month
while(true)
{
let text:string=await page.locator("th.datepicker-switch").first().innerText();
//console.log(text);//October 2026
let actualMonth=text.split(" ")[0];
let actualYear=text.split(" ")[1];
if(actualMonth === month && actualYear === year)
{
    //found month
    break;
}
else{
    //click on arrow
    await page.locator("th.next").first().click();
}

}


//date
await page.locator("td[class^='day']").filter({hasText:date}).first().click();

await page.waitForTimeout(2000);

})