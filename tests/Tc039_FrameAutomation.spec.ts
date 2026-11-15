

 
import {test,expect, Locator, FrameLocator} from "@playwright/test";

test("Test for Simple iframe",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/iframe");

        //identify frame
        let frameLoc:FrameLocator=page.frameLocator("iframe[id^='mce']");

    //element is inside frame
    let element:Locator=frameLoc.locator("//p");

    //clear the text
    await element.clear();

    //fill the text
    await element.fill("Hello All!");

    await page.waitForTimeout(2000);
})

test("Test for iframe automation",async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");

    //await page.locator("input[name='mytext1']").fill('frame1 data');...error

    //frame1
    await page.frameLocator("frame[src='frame_1.html']").locator("input[name='mytext1']").fill("frame1Data");

    //frame2
    await page.frameLocator("frame[src='frame_2.html']").locator("input[name='mytext2']").fill("frame2 data");


    //frame3
    //await page.frameLocator("frame[src='frame_3.html']").locator("input[name='mytext3']").fill("frame3 data");

    //Nested frame
    let frame3:FrameLocator=page.frameLocator("frame[src='frame_3.html']");
    await frame3.locator("input[name='mytext3']").fill("frame3 data");

    //frame3--->nested iframe--->radiobutton
    let innerFrame=frame3.frameLocator("//iframe");

    //innerframe--->radiobutton
    await innerFrame.locator("div[aria-label='I am a human']").check();

    await page.waitForTimeout(2000);

})