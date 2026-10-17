
import {test,expect} from "@playwright/test";
import { log } from "console";

/*
Multiple Elements 
========================
1.allInnerText()

2.all()

*/

test("Tets for multiple Elements using cssSelectors with allInnerTexts()",async({page})=>{

    //open application
    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    //multiple elements
    //allInnnerTexts():Promise<string[]>: Returns an array of node.innerText values for all matching nodes.
    let allOptions:string[]=await page.locator("div.list-group>a").allInnerTexts();
    console.log("Total options matched are: "+allOptions.length);//13

    //iteration
    for(let option of allOptions)
    {
        console.log(option);
        
    }



    

})