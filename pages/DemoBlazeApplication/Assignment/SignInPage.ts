import { Page, Locator } from '@playwright/test'

export class SignInPage {
    private readonly page: Page;
    private readonly usernameField: Locator
    private readonly passwordField: Locator
    private readonly loginButton: Locator

    constructor(page: Page) {
        this.page = page
        
        this.usernameField = page.locator('#loginusername')
        this.passwordField = page.locator('#loginpassword')
        this.loginButton = page.getByRole('button').getByText('Log in', { exact: true })
    }

    async fillUsername(username: string): Promise<void> {
        await this.usernameField.clear()
        await this.usernameField.fill(username)
    }

    async fillPassword(password: string): Promise<void> {
        await this.passwordField.clear()
        await this.passwordField.fill(password)
    }

    async clickSignInButton(): Promise<void> {
        await this.loginButton.click()
    }

    async signIn(username: string, password: string): Promise<void> {
        await this.fillUsername(username)
        await this.fillPassword(password)
        await this.clickSignInButton()
    }

    async invalidSignIn(username: string, password: string): Promise<string> {
        await this.fillUsername(username)
        await this.fillPassword(password)
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.clickSignInButton()
        const dialog = await dialogPromise
        const message = dialog.message()
        await dialog.accept()
        return message
    }

    

}