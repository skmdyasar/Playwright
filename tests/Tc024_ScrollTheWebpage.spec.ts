

import {test,expect} from "@playwright/test";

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