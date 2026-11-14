

import {test,expect} from "@playwright/test";
import fs from "fs"
import {readSingleJsonData} from "../src/utility/JsonRead.js"



test("Test CRM login functionality",async({page})=>{

await page.goto("https://automationplayground.com/crm/login.html");

await page.getByPlaceholder("Enter email").fill("test@gmail.com");
await page.getByPlaceholder("Password").fill("test123");
await page.getByText("Submit").click();

await page.waitForTimeout(2000);


})

test("Test ForReading Json Data",async({page})=>{
//Converts a JavaScript Object Notation (JSON) string into an Js object.
let data=JSON.parse(fs.readFileSync("src/TestData/crmlogin.json","utf-8"));
console.log(data);//JsObject
//single json data
// console.log(data.email);
// console.log(data.password);
//for array
console.log(data[1].email);
console.log(data[1].password);

})

test("CRM test with Json test data with utility",async({page})=>{

    //json/csv/excel data --->Jsobject

    let data=readSingleJsonData("crmlogin",1);
    
await page.goto("https://automationplayground.com/crm/login.html");

await page.getByPlaceholder("Enter email").fill(data.email);
await page.getByPlaceholder("Password").fill(data.password);
await page.getByText("Submit").click();

await page.waitForTimeout(2000);
})


