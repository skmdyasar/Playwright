
import XLSX from "xlsx"

export function readExcelFileSheetwise(sheetName:string,index:number):any
{
    //read the file-->workbook
let workbook=XLSX.readFile("src/TestData/Data.xlsx");

//workbook--->sheet: Sheets["sheetname"]
//A dictionary of the worksheets in the workbook. Use SheetNames to reference these.
let worksheet=workbook.Sheets[sheetName];

//Utility--->sheet--->read data
let jsonResult=XLSX.utils.sheet_to_json(worksheet);

//from array specific row we are returning
return jsonResult[index];
}