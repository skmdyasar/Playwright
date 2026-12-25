/*

Assignment 24: drag and drop
Navigate to https://jqueryui.com/droppable/#default app and take the source element and drag it to target element

*/

import {test, expect, Locator} from "@playwright/test";

test("test for Drag and Drop of jqueryui", async({page}) => {
    await page.goto("https://jqueryui.com/droppable/#default");
    await page.waitForTimeout(3000);
    let source = page.locator("#draggable");
    let destination = page.locator("#droppable");

    await source.dragTo(destination);

    await page.waitForTimeout(3000);

})
