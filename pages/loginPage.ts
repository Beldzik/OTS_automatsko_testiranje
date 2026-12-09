import { Page, Locator } from '@playwright/test'
import { BasePage } from './basePage'


export class LoginPage extends BasePage {

  readonly username: Locator
  readonly password: Locator
  readonly loginButton: Locator
  readonly loginCredentials: Locator

  readonly url = '/'

  constructor(page: Page) {
    super(page)

    this.username = page.getByTestId('username')
    this.password = page.getByTestId('password')
    this.loginButton = page.getByTestId('login-button')
    this.loginCredentials = page.getByTestId('login-credentials')
  }

  async login(username: string, password: string) {
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginButton.click()
  }
}