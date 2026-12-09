import { Page, Locator } from '@playwright/test'
import { BasePage } from './basePage'

export class CheckoutSecondPage extends BasePage {

  readonly url = '/checkout-step-two.html'
  readonly item: Locator
  readonly finishButton: Locator


  constructor(page: Page) {
    super(page)

    this.item = page.getByTestId('inventory-item-name')
    this.finishButton = page.getByTestId('finish')
  }

  async clickFinish(){
    await this.finishButton.click()
  }
}