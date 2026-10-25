/*
Select tag based dropdown automation
==========================================
<select>

Playwright support methods
-------------------------------
1.visible text
2.label
3.value
4.indexing
Syntax:
===============
first Identify dropdown element and then use on element selectOption("visible text")
element.selectOption({label:'visible text'})
element.selectOption({value:'value'})
element.selectOption({index:number})

selectOption()
================
Selects option or options in <select>.


*/

import {test,expect} from "@playwright/test";
import { scrollDown } from "./generics/TestUtil.js";


test("Test for Formy page select based dropdown",async({page})=>{

    await page.goto("https://formy-project.herokuapp.com/form");

    //scroll down page
    await scrollDown(page);

    //visible text
    await page.locator("#select-menu").selectOption("10+");

    await page.waitForTimeout(1500);

    //label
    await page.locator("#select-menu").selectOption({label:'0-1'});
     await page.waitForTimeout(1500);
    
    //value
    await page.locator("#select-menu").selectOption({value:'3'});

    await page.waitForTimeout(1500);
//indexing
    await page.locator("#select-menu").selectOption({index:2});


await page.waitForTimeout(2000);


})