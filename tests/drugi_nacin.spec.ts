//za razliku od prvog nacina, ovde se testovi oslanjaju na POM

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage'
import { InventoryPage } from '../pages/inventoryPage'
import { CartPage } from '../pages/cartPage'
import { CheckoutPage } from '../pages/checkoutPage';
import { CheckoutSecondPage } from '../pages/checkoutSecondPage';
import { CheckoutCompletePage } from '../pages/checkoutCompletePage';

test('e2e test', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const inventoryPage = new InventoryPage(page)
  const cartPage = new CartPage(page)
  const checkoutPage = new CheckoutPage(page)
  const checkoutSecondPage = new CheckoutSecondPage(page)
  const checkoutCompletePage = new CheckoutCompletePage(page)

  await loginPage.open('')
  await expect(page).toHaveURL(loginPage.url)
  await loginPage.login('standard_user','secret_sauce')
  await expect(page).toHaveURL(inventoryPage.url)
  
  await inventoryPage.sortBy('lohi')
  await expect(inventoryPage.sortDropdown).toHaveValue('lohi')

  await inventoryPage.addToCart('add-to-cart-sauce-labs-onesie')
  await expect(inventoryPage.badge).toBeVisible()
  await expect(inventoryPage.badge).toHaveText('1')

  await inventoryPage.addToCart('add-to-cart-sauce-labs-bike-light')
  await expect(inventoryPage.badge).toBeVisible()
  await expect(inventoryPage.badge).toHaveText('2')

  await inventoryPage.addToCart('remove-sauce-labs-bike-light')
  await expect(inventoryPage.badge).toBeVisible()
  await expect(inventoryPage.badge).toHaveText('1')

  await inventoryPage.clickCart()
  await expect(page).toHaveURL(cartPage.url)
  await expect(cartPage.item).toHaveText('Sauce Labs Onesie')

  await cartPage.checkClick()
  await expect(page).toHaveURL(checkoutPage.url)

  await checkoutPage.fillInfo('abc', 'abc', 'abc')
  await checkoutPage.clickContinue()
  await expect(page).toHaveURL(checkoutSecondPage.url)
  await expect(checkoutSecondPage.item).toHaveText('Sauce Labs Onesie')

  await page.getByTestId('finish').click()
  await expect(page).toHaveURL(checkoutCompletePage.url)

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    checkoutCompletePage.clickGenerate(),
  ])
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i)

  await checkoutCompletePage.clickBack()
  await expect(page).toHaveURL(inventoryPage.url)
});
