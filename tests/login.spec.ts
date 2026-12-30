import { test, expect } from '../fixtures';
import { user } from '../test-data/user';

test('valid user login', async ({page, loginPage}) =>{
    await loginPage.goTo();
    await loginPage.login(user.valid.username, user.valid.password);
    await expect(page).toHaveURL(/inventory/);


});

test('invalid user login', async ({page, loginPage}) =>{
    await loginPage.goTo();
    await loginPage.login(user.invalid.username, user.invalid.password);
    await expect(loginPage.error).toContainText('do not match');

});


/*
test('valid user login', async ({page}) =>{
    const loginPage = new LoginPage(page);
    await loginPage.goTo();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
});

test('invalid user login', async ({page}) =>{
    const loginPage = new LoginPage(page);
    await loginPage.goTo();
    await loginPage.login('Wrong_user', 'Wrong_password');
    await expect(loginPage.error).toContainText('do not match');
    

});

*/
//import { test, expect } from '@playwright/test';
/*
test('valid user login', async ({page}) =>{
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

});

test('invalid user login', async ({page}) =>{
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('Wrong_user');
    await page.getByPlaceholder('Password').fill('Wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toContainText('do not match');
}); */
