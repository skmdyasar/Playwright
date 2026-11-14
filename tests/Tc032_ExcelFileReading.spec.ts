
import {test,expect} from "@playwright/test";
import XLSX from "xlsx"
import {readExcelFileSheetwise} from "../src/utility/ExcelRead.js";



test("Test for reading excel data sheetwise",async({page})=>{

//read the file-->workbook
let workbook=XLSX.readFile("src/TestData/Data.xlsx");

//workbook--->sheet: Sheets["sheetname"]
//A dictionary of the worksheets in the workbook. Use SheetNames to reference these.
let worksheet=workbook.Sheets["CRMData"];

//Utility--->sheet--->read data
let jsonResult=XLSX.utils.sheet_to_json(worksheet);//Converts a worksheet object to an array of JSON objects

console.log(jsonResult);//returns array

//read Kiran
let data:any=jsonResult[1]//reading single row
console.log(data.email);//from row reading just email

})


test("Test for Orangehrm login with Excel data",async({page})=>{

//read data from Excel
let data=readExcelFileSheetwise("OrangehrmData",0);

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").fill(data.username);
    await page.getByPlaceholder("Password").fill(data.password);
    await page.getByRole('button',{name:"Login"}).click();

await page.waitForTimeout(2000);

})

test("Test for CRM login with Excel data",async({page})=>{


    //read data from csvfile
    let rowData=readExcelFileSheetwise("CRMData",0);

    await page.goto("https://automationplayground.com/crm/login.html");

    await page.getByPlaceholder("Enter email").fill(rowData.email);
    await page.getByPlaceholder("Password").fill(rowData.password);
     //assert inputvalue
    expect(await page.getByPlaceholder("Enter email").inputValue()).toBe("amit@gmail.com");
    await page.getByRole('button',{name:"Submit"}).click();

})