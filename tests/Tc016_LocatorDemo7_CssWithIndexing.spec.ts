

import {test,expect} from "@playwright/test";


/*
Scenario: from total 13 options find the text of 7th number option
*/
test("Test for cssSelector with indexing",async({page})=>{

//open application
await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

//CssSelector with index
// let text1:string=await page.locator("div.list-group>a:nth-child(7)").innerText();

// console.log("Text is: "+text1);

//direct playwright solution
let text1:string=await page.locator("div.list-group>a").nth(6).innerText();

console.log("Text is: "+text1);


//Locator.count()
//count():Promise<number>
//Returns the number of elements matching the locator. 
let totalElements:number=await page.locator("div.list-group>a").count();
console.log("Total options from list: "+totalElements);





})
