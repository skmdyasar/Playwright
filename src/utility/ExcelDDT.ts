
import XLSX from "xlsx"

export function excelDDT(sheetName:string):any {
    //read the file-->workbook
    let wb=XLSX.readFile("src/testData/SwagLabData.xlsx");

    //workbook--->sheet: Sheets["sheetname"]
    //A dictionary of the worksheets in the workbook. Use SheetNames to reference these.
    let ws=wb.Sheets[sheetName];

    //Utility--->sheet--->read data
    let jsonResult=XLSX.utils.sheet_to_json(ws);

    //from array specific row we are returning
    return jsonResult;
}

/* 
let wb = XLSX.readFile("pathOftheFile");
let ws = wb.Sheets["sheetName"];
let jsonResult = XLSX.utils.sheet_to_json(ws);
*/