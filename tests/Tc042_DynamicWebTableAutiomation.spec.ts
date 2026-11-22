
import {test,expect} from "@playwright/test";
import { log } from "console";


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
let expName="Firefox"
let firstCellData:string[]=await page.locator("//table[@id='taskTable']//tr//td[1]").allInnerTexts();
let rowCount:number=0
for(let data of firstCellData)
{
    rowCount++;
    if(data.includes(expName))
    {
        console.log(`Position of ${expName} expected BrowserName ${rowCount}`);
        let allRowData:string[]=await page.locator("//table[@id='taskTable']//tr["+rowCount+"]//td").allInnerTexts();
        console.log(allRowData);
        
    }

}
await page.waitForTimeout(2000);

})



test("Test for given scenarios",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

//scroll web page upto dynamic table
await page.getByText("Dynamic Web Table").scrollIntoViewIfNeeded();


    //chrome CPU load scenario
    let allHeadings:string[]=await page.locator("//table[@id='taskTable']//th").allInnerTexts();
    let cellCount:number=0;
    for(let heading of allHeadings)
    {
        cellCount++;
        if(heading.includes("Name"))
        {
            let allBrowserName:string[]=await page.locator("//table[@id='taskTable']//tr//td["+cellCount+"]").allInnerTexts();
            let rowCount:number=0;
            let bname:string="Chrome";
            for(let browser of allBrowserName)
            {
                rowCount++;
                if(browser.includes("Chrome"))
                {
                    let actLoad:string=await page.locator("//table[@id='taskTable']//td[text()='Chrome']/following-sibling::td[contains(text(),'%')]").innerText();
                    let expLoad:string=await page.locator("strong.chrome-cpu").innerText();

                    //assert
                    expect(actLoad).toBe(expLoad);
                    console.log("Chrome CPU load matched: "+actLoad);
                    
                }
                //Memory Size of Firefox process: 95.8 MB
                if(browser.includes("Firefox"))
                {
                    let actMemoryData:string=await page.locator("//table[@id='taskTable']//td[text()='Firefox']/following-sibling::td[contains(text(),'MB') and not(contains(text(),'MB/s'))]").innerText();
                    let expData:string=await page.locator("strong.firefox-memory").innerText();

                    //assert
                    expect(actMemoryData).toBe(expData);
                    console.log("Firefox Memory data matched: "+actMemoryData);
                    
                }
            }
        }
    }







await page.waitForTimeout(2000);
})


