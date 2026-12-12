/*

Assignment 22: Shadow dom
===============================
Navigate to https://naveenautomationlabs.com/opencart/ui/shadow-dom.html app
and automate all given examples

*/

import {test, expect} from "@playwright/test";

test("test for 1 · Single Shadow DOM", async({page}) => {
    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
    await page.locator('//h2[text()="1 · Single Shadow DOM"]').scrollIntoViewIfNeeded();
    await page.locator("single-shadow-element").locator("#shadow-btn").click();
    console.log("The Message is ", await page.locator("single-shadow-element").locator("#shadow-output").innerText());
    await page.waitForTimeout(2000);
})

test("test for 2 · Shadow DOM Form", async({page}) => {
    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
    await page.locator('//h2[text()="2 · Shadow DOM Form"]').scrollIntoViewIfNeeded();
    let shadowEle = await page.locator("shadow-form-element");
    await shadowEle.locator("#username").fill("Yasar183");
    await shadowEle.locator("#email").fill("skmdyasar@gmail.com");
    await shadowEle.locator("#bio").fill("My Name is Muhammad Yasar Iam a QA Automation Engineer");
    await shadowEle.locator("#submit-btn").click();
    console.log("The Message is ", await shadowEle.locator("#form-result").innerText());
    await page.waitForTimeout(2000);
})

test("test for 3 · Two-Level Nested Shadow DOM", async({page}) => {
    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
    await page.locator('//h2[text()="3 · Two-Level Nested Shadow DOM"]').scrollIntoViewIfNeeded();
    let shadowEle = await page.locator("outer-shadow-element").locator("inner-shadow-element");
    await shadowEle.locator("#inner-input").fill("You are a Nested Shadow DOM");
    await page.waitForTimeout(2000);
})

test("test for 4 · Three-Level Deep Shadow DOM", async({page}) => {
    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
    await page.locator('//h2[text()="4 · Three-Level Deep Shadow DOM"]').scrollIntoViewIfNeeded();
    let shadowEle = await page.locator("level-one-element").locator("level-two-element").locator("level-three-element");
    await shadowEle.locator("#deep-btn").click();
    console.log("The Message is ", await shadowEle.locator("#deep-output").innerText());
    await page.waitForTimeout(2000);
})
