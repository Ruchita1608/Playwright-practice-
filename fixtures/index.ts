import { test as base, expect } from "@playwright/test";
import { CartPage } from "../pages/CartPage";
import { InventoryPage } from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";
import { user } from '../test-data/user';

type fixtures = {
    loginPage : LoginPage;
    inventoryPage : InventoryPage;
    cartPage : CartPage;
    loggedInPage : InventoryPage;
}

export const test = base.extend<fixtures>({
    loginPage : async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage : async ({ page }, use) => {
        await use(new InventoryPage(page));
    },
    cartPage : async ({ page }, use) => {
        await use(new CartPage(page));
    },
    loggedInPage : async ({ loginPage , inventoryPage }, use) => {
        await loginPage.goTo();
        await loginPage.login(user.valid.username, user.valid.password);
        await use(inventoryPage);
    }
});

export { expect };