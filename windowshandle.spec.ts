import {test,expect} from '@playwright/test'

test('Window Handling', async ({page}) => {
  const popup = page.waitForEvent('popup');
  await page.goto('https://www.flipkart.com/');
  await page.locator('//span[@role="button"]').click();
  const searchbox = page.getByPlaceholder('Search for Products, Brands and More').first()
  await searchbox.click();
  await searchbox.fill('Hotwheel Voltage Spike');
  await searchbox.press('Enter');
  await page.getByText('Hotwheel Voltage Spike Orange Die Cast Racing Toy Car f...').click();
  const product = await popup
  await product.getByText('All details').click();
  await product.getByText('Description').first().click();
  await expect(product.getByText('Description')).toBeVisible();
  await searchbox.fill('hotwheel buggati bolide');
  await product.close();
  await searchbox.press('Enter');
  await page.pause();
});