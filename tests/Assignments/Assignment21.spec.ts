/*

Assignment 21: Shadow dom
=========================
Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html app and automate all shadow dom elements

*/

import {test, expect} from "@playwright/test";

test("test for Shadow DOM of testautomationpractice", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.locator('//h2[text()="ShadowDOM"]').scrollIntoViewIfNeeded();

    let text1 : string = await page.locator("span.info").innerText();
    console.log("text1", text1);
    expect(text1).toBe("Mobiles");

    let text2 : string = await page.locator("div#nested_shadow_content>div").innerText();
    console.log("text2", text2);
    expect(text2).toBe("Laptops");

    await page.locator('#shadow_host').getByRole("link", { name:"Blog"}).click();
    console.log("Blog Page Title is ", await page.title());
    expect(await page.title()).toBe("SDET-QA Blog");
    await page.waitForTimeout(3000);
    await page.goBack();

    await page.locator('#shadow_host').locator('input[type="text"]').fill("SHADOW DOM");
    await page.locator('#shadow_host').locator('input[type="checkbox"]').check();
    await page.locator('#shadow_host').locator("input[type='file']").setInputFiles("../../src/Files/Appiumsetup.txt");
    await page.waitForTimeout(3000);
})
