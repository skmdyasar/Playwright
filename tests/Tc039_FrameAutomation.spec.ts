

 
import {test,expect, Locator, FrameLocator, Frame} from "@playwright/test";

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


test("Test for multiple frame count and name with url of frame",async({page})=>{


await page.goto("https://selectorshub.com/iframe-scenario/");

await page.waitForLoadState('domcontentloaded');

await page.waitForTimeout(2000);

//page.frames():Frame[]: An array of all frames attached to the page.
let allFrames:Frame[]=page.frames();
console.log("Total frames on the page: "+allFrames.length);//7

//for every frame get the frame name and url of frame
/*
1.name(): string
Returns frame's name attribute as specified in the tag.
If the name is empty, returns the id attribute instead.

2.url():string
Returns frame's url.
*/
for(let frame of allFrames)
{
    console.log("Frame name is: "+frame.name());
    console.log("Frameurl is: "+frame.url());
    
    
}


await page.waitForTimeout(2000);


})

