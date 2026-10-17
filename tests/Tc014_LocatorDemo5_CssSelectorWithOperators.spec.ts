

import {test,expect, Locator} from "@playwright/test"

test("Test for amazon search with Substring methods/symbols",async({page})=>{
//open application
await page.goto("https://www.amazon.in/");

//search box with CssSelector and * symbol
let searchEle:Locator=page.locator("input[id *='searchtext']");

//search for bags
await searchEle.fill("Bags");

//press keyboard key
//press():Focuses the matching element and presses a combination of the keys.
await searchEle.press('Enter');
 
await page.waitForTimeout(1000);

//search box with startswith ^
let searchEle2:Locator=page.locator("input[id ^='twotab']");

//clear previous search
//clear():Clear the input field.
await searchEle2.clear();

//search for Mobiles
await searchEle2.fill("Iphone");

//press enter
await searchEle2.press('Enter');

await page.waitForTimeout(1000);

//search Box with CssSelector with $ suffix match
let searchEle3:Locator=page.locator("input[id $='box']");

//clear the text
await searchEle3.clear();

//fill the keyword
await searchEle3.fill("Laptop");

//press
await searchEle3.press('Enter');



await page.waitForTimeout(2000);

})