/*

Assignment 19: WebTable
========================
    Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html and automate dynamic table for 
    CPU load of Chrome process: 0.9%
    Memory Size of Firefox process: 95.8 MB
    Network speed of Chrome process: 8.4 Mbps
    Disk space of Firefox process: 0.94 MB/s

*/

import {test, expect} from "@playwright/test";

test("Test for Dynamic Table", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html", {waitUntil:"domcontentloaded"});

    await page.locator("#taskTable").scrollIntoViewIfNeeded();

    let allHeadings : string[] = await page.locator('//table[@id="taskTable"]//th').allInnerTexts();
    let cellCount : number = 0;
    for(let heading of allHeadings){
        cellCount++;
        if(heading.includes("Name")){
            let allBrowserValues : string[] = await page.locator('//table[@id="taskTable"]//tr//td['+cellCount+']').allInnerTexts();
            for(let browserValue of allBrowserValues){
                if(browserValue.includes("Chrome")){
                    let actualCPULoad = await page.locator('//table[@id="taskTable"]//td[text()="Chrome"]//following-sibling::td[contains(text(), "%")]').innerText();
                    let actualMBPS = await page.locator('//table[@id="taskTable"]//td[text()="Chrome"]//following-sibling::td[contains(text(), "Mbps")]').innerText();

                    let expectedCPULoad = await page.locator("strong.chrome-cpu").innerText();
                    let expectedMBPS = await page.locator("strong.chrome-network").innerText();

                    console.log("actualCPULoad",actualCPULoad,"actualMBPS", actualMBPS, "expectedCPULoad", expectedCPULoad, "expectedMBPS", expectedMBPS);
                    

                    expect(actualCPULoad).toBe(expectedCPULoad);
                    expect(actualMBPS).toBe(expectedMBPS);
                }
                
                if(browserValue.includes("Firefox")){
                    let actualMB = await page.locator('//table[@id="taskTable"]//td[text()="Firefox"]//following-sibling::td[contains(text(), "MB")]').innerText();
                    let actualMBS = await page.locator('//table[@id="taskTable"]//td[text()="Firefox"]//following-sibling::td[contains(text(), "MB/s")]').innerText();

                    let expectedMB = await page.locator("strong.firefox-memory").innerText();
                    let expectedMBS = await page.locator("strong.firefox-disk").innerText();

                    console.log("actualMB",actualMB,"actualMBS", actualMBS, "expectedMB", expectedMB, "expectedMBS", expectedMBS);
                    

                    expect(actualMB).toBe(expectedMB);
                    expect(actualMBS).toBe(expectedMBS);
                }
            }
            
        }
    }




    await page.waitForTimeout(3000);


})