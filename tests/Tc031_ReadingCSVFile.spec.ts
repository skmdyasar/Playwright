

import {test,expect} from "@playwright/test";
import fs from "fs";
import Papa from "papaparse";
import {readCsvFile} from "../src/utility/CsvRead.js"



test("Test for Reading data from CSV file",async({page})=>{

//first get the file path
let csvFileContents:string=fs.readFileSync("src/TestData/crmlogin.csv","utf-8");

//using Papa object lets parse it: parse():Papa.ParseResult<unknown>
let result=Papa.parse(csvFileContents,{
    header:true,//If true, the first row of parsed data will be interpreted as field names. 
    skipEmptyLines:true
})//Parse local  file : CSV--->JsObject

//read that parse data
console.log(result.data);//ParseResult<unknown>.data: unknown[]
//an array of rows. If header is false, rows are arrays; otherwise they are objects of data keyed by the field name.

//email
let fileData:any=result.data[0];
console.log(fileData.email);


//paragemail
let secondRecord:any=result.data[1];
console.log(secondRecord.email);


})


test("Test for CRM login with CSV data",async({page})=>{


    //read data from csvfile
    let rowData=readCsvFile(1);

    await page.goto("https://automationplayground.com/crm/login.html");

    await page.getByPlaceholder("Enter email").fill(rowData.email);
    await page.getByPlaceholder("Password").fill(rowData.password);
     //assert inputvalue
    expect(await page.getByPlaceholder("Enter email").inputValue()).toBe("parag@gmail.com");
    await page.getByRole('button',{name:"Submit"}).click();

    






})