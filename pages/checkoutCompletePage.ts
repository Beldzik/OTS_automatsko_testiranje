import { Page, Locator } from '@playwright/test'
import { BasePage } from './basePage'

export class CheckoutCompletePage extends BasePage {

  readonly url = '/checkout-complete.html'
  readonly pdfButton: Locator
  readonly backButton: Locator


  constructor(page: Page) {
    super(page)

    this.pdfButton = page.getByTestId('generate-pdf-order')
    this.backButton = page.getByTestId('back-to-products')
  }

  clickGenerate(){
    this.pdfButton.click()
  }
    async clickBack(){
    await this.backButton.click()
  }
}