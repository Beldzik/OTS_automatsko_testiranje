import { Page, Locator } from '@playwright/test'
import { BasePage } from './basePage'

export class InventoryPage extends BasePage {

  readonly sortDropdown: Locator
  readonly badge: Locator
  readonly cart: Locator

  readonly url = '/inventory.html'


  constructor(page: Page) {
    super(page)

    this.sortDropdown = page.getByTestId('product-sort-container')
    this.badge = page.getByTestId('shopping-cart-badge')
    this.cart = page.getByTestId('shopping-cart-link')
  }

  async sortBy(value: string) {
    await this.sortDropdown.selectOption(value)
  }

  async addToCart(value: string) {
    await this.page.getByTestId(value).click()
  }

  async clickCart() {
    await this.cart.click()
  }
}