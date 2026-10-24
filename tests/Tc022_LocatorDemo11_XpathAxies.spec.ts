

import {test,expect} from "@playwright/test";


test("Test for XpathAxies",async({page})=>{

    await page.goto("https://automationplayground.com/crm/customers.html?email-name=test%40gmail.com&password-name=sdasdasd&submit-name=");

/*
hightlight()
---------------
Highlight the corresponding element(s) on the screen. Useful for debugging, don't commit the code that uses locator.highlight([options]).
*/

//ancestor: Identify for John ancestor tag:tbody
await page.locator("//td[text()='John']//ancestor::tbody").highlight();

//parent:Identify for John Parent tag:tr
await page.locator("//td[text()='John']//parent::tr").highlight();


//child: Identify All child for Row number 3
let totalChilds:number=await page.locator("//tbody/tr[3]//child::td").count();
console.log("For Row number 3 childs are: "+totalChilds);//5

//find number of rows after John row:following
let rows:number=await page.locator("//td[text()='John']//following::tr").count();
console.log("Number of rows following John are : "+rows);//2

//find number of rows before John
let precedingRows:number=await page.locator("//td[text()='John']//preceding::tr").count();
console.log("Number of preceding rows of John are:  "+precedingRows);//4

//descendant node: all direct + indirect childs
//for tbody tag find all descendant tr-6 /td-30
let descendantChilds:number=await page.locator("//tbody//descendant::td").count();
console.log("All Descendant childs under tbody: "+descendantChilds);//30


//get the count/text of following siblings of John
let followingSibling:string[]=await page.locator("//td[text()='John']//following-sibling::td").allInnerTexts();
console.log("Total Following siblings forJohn: "+followingSibling.length);//3
console.log("Text is: ",followingSibling);

//get the count/text of preceding sibling of John
let precedingsibling:string[]=await page.locator("//td[text()='John']//preceding-sibling::td").allInnerTexts();
console.log("Total preceding siblings for John: "+precedingsibling.length);//1
console.log("Preceding sigbling",precedingsibling);


await page.waitForTimeout(2000);

})