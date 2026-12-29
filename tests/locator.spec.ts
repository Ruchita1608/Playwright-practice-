import { test , expect } from "@playwright/test";


test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
});

test('shows 6 products', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
});

test('can add the bagpack', async ({ page }) => {
    const item = page.getByTestId('inventory-item').filter({hasText: 'Sauce Labs Backpack'});
    await item.getByRole('button',{ name: 'Add to cart'}).click();
    await expect(item.getByRole('button', { name: 'Remove' })).toBeVisible();


});

test('strict mode practice', async ({ page }) => {
  await page.getByTestId('inventory-item').filter({ hasText: 'Bike Light' }).getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
})

test('more assertions practice', async ({ page }) => {
    const item = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Fleece Jacket' });
    const badge = page.getByTestId('shopping-cart-badge');

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(item).toContainText('$49.99');
    await expect(item.getByRole('button', { name: 'Add to cart' })).toBeEnabled();
    await expect(badge).not.toBeVisible();  

    await item.getByRole('button', { name: 'Add to cart' }).click();
    await expect(badge).toHaveText('1');



});