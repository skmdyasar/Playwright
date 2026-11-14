


import {test,expect} from "@playwright/test";
import {excelDDT} from "../src/utility/ExcelDDT.js"

let testData=excelDDT("DDT");//2dArray

for(let data of testData)
{
    test(`Test for CRM login with DDT number ${data.id}`,async({page})=>{
        
            await page.goto("https://automationplayground.com/crm/login.html");
        
            await page.getByPlaceholder("Enter email").fill(data.email);
            await page.getByPlaceholder("Password").fill(data.password);
            await page.getByRole('button',{name:"Submit"}).click();
        
        })
}
