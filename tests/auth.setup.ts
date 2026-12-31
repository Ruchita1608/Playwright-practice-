import { test as setup, expect } from '../fixtures';
import { user } from '../test-data/user';

setup ('save login', async ({ page , loginPage }) => {
    await loginPage.goTo();
    await loginPage.login(user.valid.username , user.valid.password);
    await expect(page).toHaveURL(/inventory/);
    await page.context().storageState({ path: '.auth/user.json' });
});