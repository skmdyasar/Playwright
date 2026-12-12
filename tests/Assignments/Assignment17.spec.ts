/*
    Assignment 17: frame
    ====================
    Navigate to https://selectorshub.com/iframe-scenario/ app and automate frame
*/

import {test, expect, FrameLocator} from "@playwright/test";

test("Test for Frame automation for selectors hub", async({page}) => {
    await page.goto("https://selectorshub.com/iframe-scenario/", { waitUntil : "load" });

    let frameLoc : FrameLocator = await page.frameLocator('iframe[id="pact1"]').first();
    await frameLoc.locator("#inp_val").fill("frameEle1");

    let frameLoc2 = await frameLoc.frameLocator("#pact2").first();
    await frameLoc2.locator("#jex").fill("FrameEle2");

    let frameLoc3 = await frameLoc2.frameLocator("#pact3").first();
    await frameLoc3.locator("#glaf").fill("FrameEle3");
    
    await page.waitForTimeout(2000);
    
})