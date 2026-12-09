import { Page, Locator } from '@playwright/test'
import { BasePage } from './basePage'

export class CheckoutPage extends BasePage {

  readonly url = '/checkout-step-one.html'
  readonly first: Locator
  readonly second: Locator
  readonly third: Locator
  readonly continueButton: Locator


  constructor(page: Page) {
    super(page)

    this.first = page.getByTestId('firstName')
    this.second = page.getByTestId('lastName')
    this.third = page.getByTestId('postalCode')
    this.continueButton = page.getByTestId('continue')

  }

  async fillInfo(value1: string, value2: string, value3: string) {
    await this.first.fill(value1)
    await this.second.fill(value2)
    await this.third.fill(value3)
  }

  async clickContinue(){
    await this.continueButton.click()
  }
}