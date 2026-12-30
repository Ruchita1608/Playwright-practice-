import { Locator, Page } from "@playwright/test";

export class CartPage {
    readonly page: Page;
    readonly items: Locator;

    constructor(page: Page) {
        this.page = page;
        this.items = page.getByTestId('inventory-item');
    }

    async goto(){
        await this.page.getByTestId('shopping-cart-link').click();
    }

    async removeItem(name: string) {
        await this.items.filter({ hasText: name }).getByRole('button', { name: 'Remove' }).click();
    }
}