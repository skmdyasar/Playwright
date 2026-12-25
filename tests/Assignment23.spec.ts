/*

Assignment 23:Mouse hover
Navigate to https://www.naukri.com/ page then mouse hover on Jobs,Companies,Services and get all sub options 
in console

*/

import {test, expect, Locator} from "@playwright/test";

test("test for Mouse Hover of Naukri", async({page}) => {
    await page.goto("https://www.naukri.com/");

    await page.locator('a[title="Search Jobs"]').hover();
    let jobsValues : Locator[] = await page.locator('div.nI-gNb-Jobs>ul>li>a').all();

    console.log("===================================================================");
    console.log("Jobs Lists are ");
    for(let jobValue of jobsValues){
        console.log(await jobValue.innerText());
    }

    await page.locator('a[title="Explore top companies hiring on Naukri"]').hover();
    let companyValues : Locator[] = await page.locator('div.nI-gNb-Companies>ul>li>a').all();

    console.log("===================================================================");
    console.log("Companies Lists are ");
    for(let companyValue of companyValues){
        console.log(await companyValue.innerText());
    }

    await page.locator('a[title="Naukri 360 - Career Services"]').hover();
    let servicesValues : Locator[] = await page.locator('div.nI-gNb-Services>ul>li>a').all();

    console.log("===================================================================");
    console.log("Services Lists are ");
    for(let serviceValue of servicesValues){
        console.log(await serviceValue.innerText());
    }
})