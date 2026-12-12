import { Page } from "@playwright/test";

export class Reusable {
    async pageTitle(page:Page) : Promise<string> {
        return await page.title();
    }

    async pageURL(page:Page) : Promise<string> {
        return await page.url();
    }
}