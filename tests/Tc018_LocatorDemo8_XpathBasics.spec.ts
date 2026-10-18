

import {test,expect} from "@playwright/test";


test("Test for CRM login and logout with Xpath Basic syntax",async({page})=>{

//open application
await page.goto("https://automationplayground.com/crm/");

//signIn link
await page.locator("//a[@id='SignIn']").click();

//email 
await page.locator("//input[@name='email-name']").fill("test@gmail.com");

//get the entered value from input box:inputValue()
let textEntered:string=await page.locator("//input[@name='email-name']").inputValue();
console.log("Email entered is: "+textEntered);

//password
await page.locator("//input[@type='password']").fill("test123");
let psw:string=await page.locator("//input[@type='password']").inputValue();

console.log("Password: "+psw);

//checkbox
await page.locator("//input[@id='remember']").check();

//Submit button
await page.locator("//button[@type='submit']").click();

//assertion
await expect(page).toHaveTitle("Customers");
console.log("User navigated to Customers page!");






})
