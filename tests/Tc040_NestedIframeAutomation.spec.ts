

import {test,expect, FrameLocator} from "@playwright/test"


test('TEst for Nested iframe',async({page})=>{

await page.goto("https://selectorshub.com/iframe-scenario/");

//identify frame
let frame1:FrameLocator=page.frameLocator("(//iframe[@id='pact1'])[1]");

//elememt is inside frame
await frame1.locator("#inp_val").fill("Selenium");

//frame1-->frame2
let frame2=frame1.frameLocator("(//iframe[@id='pact2'])[1]");
await frame2.locator("#jex").fill("Playwright");


//frame2--frame3
await frame2.frameLocator("(//iframe[@id='pact3'])[1]").locator("#glaf").fill('AI Automation');

await page.waitForTimeout(2000);

})
