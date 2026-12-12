

import fs from "fs";
import Papa from "papaparse";

export function csvDDT():any
{
    //first get the file path
let csvFileContents:string=fs.readFileSync("src/TestData/CsvDDTFile.csv","utf-8");

//using Papa object lets parse it: parse():Papa.ParseResult<unknown>
let result=Papa.parse(csvFileContents,{
    header:true,//If true, the first row of parsed data will be interpreted as field names. 
    skipEmptyLines:true
})//Parse local  file : CSV--->JsObject

return result.data;//data property returns array

}