import { expect, test } from "../fixtures";


test.use({ storageState: '.auth/user.json' });

test('opens products without logging in ', async ({ page }) => {
   await page.goto('/inventory.html');
   await expect(page.getByTestId('title')).toHaveText('Products'); 
});