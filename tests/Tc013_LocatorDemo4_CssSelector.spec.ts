

import {test,expect} from "@playwright/test";

test('Test for Login into orangehrm with CssSelector',async({page})=>{

//open application
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

//enter username

await page.locator("input[name='username']").fill("Admin");

//enter password
await page.locator("input[placeholder='Password']").fill("admin123");

//click on login button
await page.locator("button[type='submit']").click();

//assertion
await expect(page).toHaveURL(/dashboard/);
console.log("User navigated to dashboard page!");


await page.waitForTimeout(2000);

})