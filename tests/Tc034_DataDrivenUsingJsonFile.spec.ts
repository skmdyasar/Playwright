

import {test,expect} from "@playwright/test";
import {jsonDDT} from "../src/utility/JSONDDT.js";

let testData=jsonDDT("JsonDDTFile");//2Darray

for(let data of testData)
{
test(`Test for CRM login with DDT number ${data.id}`,async({page})=>{

    await page.goto("https://automationplayground.com/crm/login.html");

    await page.getByPlaceholder("Enter email").fill(data.email);
    await page.getByPlaceholder("Password").fill(data.password);
    await page.getByRole('button',{name:"Submit"}).click();

})
}