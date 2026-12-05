import {test, expect} from '@playwright/test';
test('Mouse hover and click', async ({page}) => {
    await page.goto('https://kitchen.applitools.com/');
    await page.getByText('Drag & Drop', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.locator('//li[@id="menu-fried-chicken"]').dragTo(page.locator('//ul[@id="plate-items"]'));
    await page.locator('//li[@id="menu-hamburger"]').dragTo(page.locator('//ul[@id="plate-items"]'));
    await page.locator('//li[@id="menu-ice-cream"]').dragTo(page.locator('//ul[@id="plate-items"]'));
    const error =  page.getByText('HTML Drag & Drop API', { exact: true });
    await error.dblclick();
    await page.mouse.down();
    await error.dragTo(page.locator('//ul[@id="plate-items"]'));
    await page.mouse.up();
    await page.waitForTimeout(2000);
    await page.pause();

    await page.goto('https://vinothqaacademy.com/demo-site/');
    await page.locator('//input[@name="vfb-5"]').fill('John Doe');
    await page.keyboard.press('Tab');
    await page.keyboard.press('s');
    await page.locator('(//input[@name="vfb-31"])[1]').click();
    await page.locator('//input[@id="vfb-20-0"]').click();
    await page.locator('//input[@id="vfb-20-1"]').click();
    await page.locator('//input[@id="vfb-20-2"]').click();
    await page.locator('//input[@id="vfb-13-address"]').fill('No 34');
    await page.locator('//input[@id="vfb-13-address-2"]').fill('7th cross street');
    await page.locator('//input[@id="vfb-13-zip"]').fill('Chennai');
    await page.locator('(//span[@role="combobox"])[1]').click();
    await page.locator('//input[@class="select2-search__field"]').fill('India');
    await page.keyboard.press('Enter');
    await page.locator('//input[@name="vfb-14"]').fill('play@gmail.com');
    await page.locator('//input[@name="vfb-18"]').fill('11/12/1995');
    await page.keyboard.press('Enter');
    await page.locator('(//span[@role="presentation"])[2]').click();
    await page.locator('//input[@class="select2-search__field"]').fill('02');
    await page.keyboard.press('Enter');
    await page.locator('(//span[@role="presentation"])[3]').click();
    await page.locator('//input[@class="select2-search__field"]').fill('10');
    await page.keyboard.press('Enter');


    await page.pause();

});