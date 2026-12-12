/*

Assignment 20: Window Handling
============================
    Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html
    automate newtab and newwindow scenarios

*/

import {test, expect, chromium, Browser, BrowserContext, Page} from "@playwright/test";

test("test for Multiple Tabs", async({page}) => {
    // let browser : Browser = await chromium.launch({channel:"msedge"});
    let context : BrowserContext = await page.context();
    // let page : Page = await context.newPage();
    // let parentPage = page;

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    let [childTab] = await Promise.all([
            context.waitForEvent('page'),
            page.locator('//button[text()="New Tab"]').click()
    ]);

    console.log("childTab", context.pages().length);
    let totalPages : Page[] = await context.pages();
    for(let p of totalPages){
        if(p!=page){
            await p.bringToFront();
            console.log("Title", await p.title());
            console.log("URL", p.url());
            await p.close();
        }
    }
    await page.bringToFront();
        console.log("Parent Title", await page.title());
        console.log("Parent URL", page.url());
})

test.only("test for Multiple Windows", async({page}) => {
    // let browser : Browser = await chromium.launch({channel:"msedge"});
    let context : BrowserContext = await page.context();
    // let page : Page = await context.newPage();
    // let parentPage = page;

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    let [childTab] = await Promise.all([
            context.waitForEvent('page'),
            page.locator('button#PopUp').click()
    ]);
    await page.waitForTimeout(1000);
    console.log("childTab", context.pages().length);
    let totalPages : Page[] = await context.pages();
    for(let p of totalPages){
        if(p!=page){
            await p.bringToFront();
            console.log("Title", await p.title());
            console.log("URL", p.url());
            await p.close();
        }
    }
    await page.bringToFront();
        console.log("Parent Title", await page.title());
        console.log("Parent URL", page.url());
})
