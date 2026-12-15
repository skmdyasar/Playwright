import {test as base} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage.js"
import {InventoryPage} from "../pages/InventoryPage.js";
import {Reusable} from "../utility/Reusable.js";

// define type of fixture
type pageFixtures = {
    loginPage:LoginPage,
    inventoryPage:InventoryPage,
    reusable:Reusable
}

export const test = base.extend<pageFixtures>({
    reusable : async({page}, use) => {
        const reuse = new Reusable(page);
        await use(reuse);
    },

    loginPage : async({page}, use) => {
        const login = new LoginPage(page);
        // await login.openLoginPage();
        await login.openLoginPage();
        await use(login);
    },

    inventoryPage : async({page}, use) => {
        const inventory = new InventoryPage(page);
        await use(inventory);
    }
});

export {expect} from "@playwright/test";