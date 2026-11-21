
import {test,expect} from "@playwright/test";


test("Test for Dynamic webtable",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

//scroll web page upto dynamic table
await page.getByText("Dynamic Web Table").scrollIntoViewIfNeeded();


//get all headings
let allHeading:string[]=await page.locator("//table[@id='taskTable']//th").allInnerTexts();
console.log(allHeading);

//get number of rows
console.log("Total Rows are: "+await page.locator("//table[@id='taskTable']//tr").count());//5

//get number of columns
console.log("Total columns are: "+await page.locator("//table[@id='taskTable']//tr[1]/td").count());//5

console.log("---------------------");

//specific column
let expColumnName="Memory (MB)"
let position:number=0;
for(let heading of allHeading)
{
    position++;
    if(heading.includes(expColumnName))
    {
        console.log(`Current ${expColumnName} present at position :${position}`);
        let allSpecCellData:string[]=await page.locator("//table[@id='taskTable']//tr/td["+position+"]").allInnerTexts();
        console.log(allSpecCellData);
        
    }
}


//Homework
//get specific row  data where row is Chrome















await page.waitForTimeout(2000);

})