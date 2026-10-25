

import {test,expect, Locator} from "@playwright/test";
import { scrollDown,scrollUp,scrollUpToElement } from "./generics/TestUtil.js";

test("Test for Page scroll frunctionality",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");


await page.waitForLoadState('domcontentloaded');


//scroll down
await page.evaluate(()=>{
    //write Js command
    //window.scrollTo(0,8000);
    window.scrollTo(0,document.body.scrollHeight);
})

await page.waitForTimeout(1500);

//scoll Up
await page.evaluate(()=>{
    window.scrollTo(document.body.scrollHeight,0);
})

await page.waitForTimeout(1500);

//scroll the page upto element: File Upload
await page.getByText("Upload Files").scrollIntoViewIfNeeded();



await page.waitForTimeout(2000);

})


test("Test for Scroll functionality using utility",async({page})=>{


await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
await scrollDown(page);

await page.waitForTimeout(1500);

await scrollUp(page);

await page.waitForTimeout(1500);
//scroll to element
let element:Locator=page.getByRole('heading',{name:'Pagination Web Table',level:2});

await scrollUpToElement(page,element);

await page.waitForTimeout(1500);
})