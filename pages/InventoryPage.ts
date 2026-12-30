import { Locator, Page } from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartBadge = page.getByTestId('shopping-cart-badge');
    }

    item(name: string) {
        return this.page.getByTestId('inventory-item').filter({ hasText: name });
    }
    
    async addItem(name : string) {
        await this.item(name).getByRole('button', { name: 'Add to cart' }).click();

    }

    async removeItem(name : string) {
        await this.item(name).getByRole('button', { name: 'Remove' }).click();
    }
}