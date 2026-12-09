import { test, expect } from '@playwright/test';

test('e2e test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/.*inventory\.html/);

  await page.getByTestId('product-sort-container').selectOption('lohi');
  await expect(page.getByTestId('product-sort-container')).toHaveValue('lohi');

  await page.getByTestId('add-to-cart-sauce-labs-onesie').click();
  await expect(page.getByTestId('shopping-cart-badge')).toBeVisible();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
  await expect(page.getByTestId('shopping-cart-badge')).toBeVisible();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

  await page.getByTestId('remove-sauce-labs-bike-light').click();
  await expect(page.getByTestId('shopping-cart-badge')).toBeVisible();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/.*cart\.html/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Onesie');

  await page.getByTestId('checkout').click();
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);

  await page.getByTestId('firstName').fill('abc');
  await page.getByTestId('lastName').fill('abc');
  await page.getByTestId('postalCode').fill('abc');
  await page.getByTestId('continue').click();
  await expect(page).toHaveURL(/.*checkout-step-two\.html/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Onesie');

  await page.getByTestId('finish').click();
  await expect(page).toHaveURL(/.*checkout-complete\.html/);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByTestId('generate-pdf-order').click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);

  await page.getByTestId('back-to-products').click();
  await expect(page).toHaveURL(/.*inventory\.html/);
});
