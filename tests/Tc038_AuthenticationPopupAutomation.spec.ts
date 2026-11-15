
import {test,expect,webkit, Browser, BrowserContext, Page} from "@playwright/test"

test("Test for authentication popup",async({page})=>{

    await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");

    let text:string=await page.locator("div.example").innerText();

    expect(text).toContain("Congratulations!");
    console.log("Text is: "+text);
    
   console.log("BasicAuth test automated!");


   //This test will fail whenever you are having some combinational credetials
   //admin:admin123
})

test("Test for Authentication popup with safe technique",async({})=>{

//we can pass credentials through fixture

//launch webkit
let browser:Browser=await webkit.launch();

//create context
let context:BrowserContext=await browser.newContext({httpCredentials:{
                                                        username:"admin",
                                                        password:"admin"
                                                    }})


//open page
let page:Page=await context.newPage();

await page.goto("https://the-internet.herokuapp.com/basic_auth");

let text:string=await page.locator("div.example").innerText();

    expect(text).toContain("Congratulations!");
    console.log("Text is: "+text);
    
   console.log("BasicAuth test automated!");






})