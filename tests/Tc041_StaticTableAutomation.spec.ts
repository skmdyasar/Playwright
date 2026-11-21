
import {test,expect} from "@playwright/test";


test("Test for automating static web table",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.getByRole('heading',{name:"Static Web Table",level:2}).scrollIntoViewIfNeeded();

//scenario1: get the heading and print inside console
let allHeading:string[]=await page.locator("//table[@name='BookTable']//th").allInnerTexts();
console.log("Total headings are: "+allHeading.length);
console.log(allHeading);

//find total number of rows
let totalRows:number=await page.locator("//table[@name='BookTable']//tr").count();
await expect(page.locator("//table[@name='BookTable']//tr")).toHaveCount(totalRows)
console.log("Total rows in a table: "+totalRows);//7


//find total number of columns
//total columns: by heading or by rows
console.log("Total columns are: "+allHeading.length);//4
let totalColumn:number=await page.locator("//table[@name='BookTable']//tr[2]/td").count();
await expect(page.locator("//table[@name='BookTable']//tr[2]/td")).toHaveCount(4);
console.log("Total columns are: "+totalColumn);//4

//specific row
let row:string[]=await page.locator("//table[@name='BookTable']//tr[4]/td").allInnerTexts();
console.log(row);


//specific column get the Author name
let authorNames:string[]=await page.locator("//table[@name='BookTable']//tr//td[2]").allInnerTexts();
console.log(authorNames);


/*
Scenario: collect all price and calculate total

*/

let allPrice:string[]=await page.locator("//table[@name='BookTable']//tr//td[4]").allInnerTexts();

let res=allPrice.reduce((total,price)=>{ total=total+Number(price); return total;},0);
console.log("Total price of allBooks: "+res);

/*
let total:number=0;
for(let price of allPrice);

{
    //console.log(typeof price);//string

   //string to number
    let actPrice:number=Number(price);
    total=total+actPrice;
    
}

console.log("Total price of allBooks: "+total);
*/





await page.waitForTimeout(2000);
})