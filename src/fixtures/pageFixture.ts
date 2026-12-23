import {test as base} from "@playwright/test";
import {Reusable} from "../utility/Reusable.js";
import {LoginPage} from "../pages/LoginPage.js"
import {InventoryPage} from "../pages/InventoryPage.js";
import {CartPage} from "../pages/CartPage.js";
import {CheckoutPage} from "../pages/CheckoutPage.js";
import {OverviewPage} from "../pages/OverviewPage.js";

// define type of fixture
type pageFixtures = {
    loginPage:LoginPage,
    inventoryPage:InventoryPage,
    reusable:Reusable
    cartPage:CartPage
    checkoutPage:CheckoutPage;
    overviewPage:OverviewPage;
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
    },

    cartPage : async({page}, use) => {
        const cart = new CartPage(page);
        await use(cart);
    },
    
    checkoutPage : async({page}, use) => {
        const checkout = new CheckoutPage(page);
        await use(checkout);
    },

    overviewPage : async({page}, use) => {
        const overview = new OverviewPage(page);
        await use(overview);
    }
});

export {expect} from "@playwright/test";