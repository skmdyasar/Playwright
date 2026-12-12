/*    
    Assignment 18:Alert
    ==========================
    Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html app and just automate alerts
    Simple alert
    Confrimation alert
    Propmp alert with result
*/

import {test, expect} from "@playwright/test";

test("Test for Alerts", async({page}) => {

    page.on("dialog", async(alertBox) => {
        let alertType : string = alertBox.type();
        if(alertType === "alert"){
            console.log("The Alert Message is", alertBox.message());
            await alertBox.accept();
            console.log("Alert Box Runned Succesfully");
        } else if(alertType === "confirm"){
            console.log("The Alert Message is", alertBox.message());
            await alertBox.dismiss();
            console.log("Confirm Box Runned Succesfully");
        } else if(alertType === "prompt"){
            await alertBox.accept("Yasar");
            console.log("Prompt Box Runned Succesfully");
        }
    })

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    
    await page.locator("#alertBtn").click();
    await page.locator("#confirmBtn").click();
    console.log("Message after Confirm Alert", await page.locator("#demo").innerText());
    await page.locator("#promptBtn").click();
    console.log("Message after Promt Alert", await page.locator("#demo").innerText());
    await page.waitForTimeout(5000);

})