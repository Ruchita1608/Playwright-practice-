import { expect, test } from "../fixtures";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";

test ('cart shows 2 after adding 2 items', async ({ loggedInPage }) => {
  await loggedInPage.addItem('Sauce Labs Backpack');
  await loggedInPage.addItem('Sauce Labs Bike Light');
  await expect(loggedInPage.cartBadge).toHaveText('2');
});

test('cart removes item after removing it', async ({ loggedInPage }) => {
  await loggedInPage.addItem('Sauce Labs Backpack');
  await expect(loggedInPage.cartBadge).toHaveText('1');
  await loggedInPage.removeItem('Sauce Labs Backpack');
  await expect(loggedInPage.cartBadge).not.toBeVisible();
});

test('can remove an item from the cart page', async ({ loggedInPage, cartPage }) => {
  await loggedInPage.addItem('Sauce Labs Backpack');
  await loggedInPage.addItem('Sauce Labs Bike Light');
  await cartPage.goto();
  await expect(cartPage.items).toHaveCount(2);

  await cartPage.removeItem('Sauce Labs Backpack');
  await expect(cartPage.items).toHaveCount(1);
  await expect(cartPage.items).toContainText('Sauce Labs Bike Light');

});
/*
test('can remove an item from the cart page', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await inventoryPage.addItem('Sauce Labs Backpack');
  await inventoryPage.addItem('Sauce Labs Bike Light');
  await cartPage.goto();
  await expect(cartPage.items).toHaveCount(2);

  await cartPage.removeItem('Sauce Labs Backpack');
  await expect(cartPage.items).toHaveCount(1);
  await expect(cartPage.items).toContainText('Sauce Labs Bike Light');
});*/


/*
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goTo();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('cart shows 2 after adding 2 items', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addItem('Sauce Labs Backpack');
  await inventoryPage.addItem('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toHaveText('2');
});

test('cart removes item after removing it', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addItem('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
  await inventoryPage.removeItem('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).not.toBeVisible();
});*/


/*import { test, expect } from '@playwright/test';

test('user can add an item to the cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});*/