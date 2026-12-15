import { Page } from "@playwright/test";

export class Reusable {
    private page : Page;

    constructor(page:Page){
        this.page = page;
    }

    async getPageTitle() : Promise<string> {
        return await this.page.title();
    }

    async getPageURL() : Promise<string> {
        return await this.page.url();
    }
}