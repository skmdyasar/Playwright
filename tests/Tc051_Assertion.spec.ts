

import {test,expect, Locator} from "@playwright/test";


test("Test for Hard assertion",async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    //generic assertion:nodejs: autowait 5sec is not applicable
    expect(page.url()).toBe("https://tutorialsninja.com/demo/index.php?route=account/login");

    //partial match
    expect(page.url()).toContain("account/login");



    //playwright level assertion: autowait is applicable :5sec
await expect(page).toHaveURL("https://tutorialsninja.com/demo/index.php?route=account/login")

await expect(page).toHaveURL(/account\/login/);//partial match with regular expression


//title
await expect(page).toHaveTitle("Account Login");

//toHaveText():Returning Customer
await expect(page.getByText("Returning Customer").first()).toHaveText("Returning Customer");
console.log("Text is: "+await page.getByText("Returning Customer").first().innerText());


//toHaveValue()
let inputEmialElement:Locator=page.locator("#input-email");

//element is visible
await expect(inputEmialElement).toBeVisible();

//element is enabled
await expect(inputEmialElement).toBeEnabled();

//element is editable
await expect(inputEmialElement).toBeEditable();

await inputEmialElement.fill("test@gmail.com");

await expect(inputEmialElement).toHaveValue("test@gmail.com");

//test for dom attribute attached or not: placeholder="E-Mail Address"
await expect(inputEmialElement).toHaveAttribute("placeholder","E-Mail Address");


//toHaveCount()
await expect(page.locator("footer a")).toHaveCount(16);



})

test.only("Test for Soft assertion",async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    //generic assertion:nodejs: autowait 5sec is not applicable
    expect.soft(page.url()).toBe("https://tutorialsninja.com/demo/index.php?route=account/login");

    //partial match
    expect.soft(page.url()).toContain("account/login");



    //playwright level assertion: autowait is applicable :5sec
await expect.soft(page).toHaveURL("https://tutorialsninja.com/demo/index.php?route=account/login")

await expect.soft(page).toHaveURL(/account\/login/);//partial match with regular expression


//title
await expect.soft(page).toHaveTitle("Account Login");

//toHaveText():Returning Customer
await expect.soft(page.getByText("Returning Customer").first()).toHaveText("Returning Customer$$$");
console.log("Text is: "+await page.getByText("Returning Customer").first().innerText());


//toHaveValue()
let inputEmialElement:Locator=page.locator("#input-email");

//element is visible
await expect.soft(inputEmialElement).toBeVisible();

//element is enabled
await expect.soft(inputEmialElement).toBeEnabled();

//element is editable
await expect.soft(inputEmialElement).toBeEditable();

await inputEmialElement.fill("test@gmail.com");

await expect.soft(inputEmialElement).toHaveValue("test@gmail.com");

//test for dom attribute attached or not: placeholder="E-Mail Address"
await expect.soft(inputEmialElement).toHaveAttribute("placeholder","E-Mail Address");


//toHaveCount()
await expect.soft(page.locator("footer a")).toHaveCount(16);



})