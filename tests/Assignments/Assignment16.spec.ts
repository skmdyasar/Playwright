/*
    Assignment 16: frame
    =========================
    Navigate to https://ui.vision/demo/webtest/frames/ app and automate nested frame with frame 4 and frame5
*/

import {test, FrameLocator, expect} from "@playwright/test";

test("Test for automating frames with frame 4 and frame 5", async({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");
    
    // frame 4
    await page.frameLocator('frame[src="frame_4.html"]').locator('input[name="mytext4"]').fill('Frame4 Text');

    await page.waitForTimeout(3000);

    // frame 5
    let frame5Loc : FrameLocator = await page.frameLocator('frame[src="frame_5.html"]');

    await frame5Loc.locator('input[name="mytext5"]').fill('Frame5 Text');
    let LinkText : string = await frame5Loc.locator('a[href="https://a9t9.com"]').innerText();
    console.log("LinkText is", LinkText);
    
    expect(LinkText).toBe("https://a9t9.com");

    await page.waitForTimeout(3000);
})