import { Page, Locator } from '@playwright/test'

export class SignUpPage {
    private readonly page: Page;
    private readonly usernameInput: Locator
    private readonly passwordInput: Locator
    private readonly signUpButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByLabel(/Username/, { exact: true })
        this.passwordInput = page.getByLabel(/Password/, { exact: true })
        this.signUpButton = page.getByRole('button', { name: 'Sign up', exact: true })
    }

    async fillUsername(username: string): Promise<void> {
        await this.usernameInput.clear()
        await this.usernameInput.fill(username)
    }

    async fillPassword(password: string): Promise<void> {
        await this.passwordInput.clear()
        await this.passwordInput.fill(password)
    }

    async clickSignUpButton(): Promise<void> {
        await this.signUpButton.click()
    }

    async signUp(username: string, password: string): Promise<string> {
        await this.fillUsername(username)
        await this.fillPassword(password)
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.signUpButton.click()
        const dialog = await dialogPromise
        const message = dialog.message()
        await dialog.accept()
        return message
    }


}