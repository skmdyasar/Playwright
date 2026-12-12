import { Page } from "@playwright/test";

/*
BasePage class is required to initilize every page object/class(login,register...any page)

*/
export class BasePage{
    protected readonly page;

    constructor(page:Page){
        this.page=page;
    }

    //Reusable methods

    async getPageTitle():Promise<string>{
       return await this.page.title();
    }

    async getPageUrl():Promise<string>{
    return this.page.url();
    }
}