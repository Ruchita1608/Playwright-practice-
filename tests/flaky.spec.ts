import {test, expect } from "@playwright/test";

test('order message appears', async ({page }) => {
    const delay =Math.random() * 2000;
    await page.setContent(`
    <p id="msg" style="display:none">Order saved</p>
    <script>
      setTimeout(() => document.getElementById('msg').style.display = 'block', ${delay});
    </script>`);

    await expect(page.locator('#msg')).toBeVisible();
});