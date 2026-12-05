import {test} from '@playwright/test'

test('Open the application', async ({page}) => {
  await page.goto('https://www.flipkart.com/');
  await page.locator('//span[@role="button"]').click();
  await page.getByText('Fashion', {exact: true}).click();
  const searchbox = page.getByPlaceholder('Search for Products, Brands and More').first()
  await searchbox.click();
  await searchbox.fill('hotwheels f1');
  await searchbox.press('Enter');
  await page.getByTitle('Flipkart').click();
  await page.getByRole('link', {name: 'Mobiles'}).click();
  await page.getByLabel('Flipkart Stories').click();
  await page.pause();

});