import { Page, Locator } from '@playwright/test'
import { BasePage } from './basePage'

export class CartPage extends BasePage {

  readonly url = '/cart.html'
  readonly item: Locator
  readonly checkoutButton: Locator


  constructor(page: Page) {
    super(page)

    this.item = page.getByTestId('inventory-item-name')
    this.checkoutButton = page.getByTestId('checkout')

  }

  async checkClick() {
    await this.checkoutButton.click()
  }
}