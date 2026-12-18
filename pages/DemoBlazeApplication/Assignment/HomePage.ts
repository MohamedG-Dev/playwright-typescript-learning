import { Page, Locator } from '@playwright/test'

export class HomePage {
    private readonly page: Page
    private readonly signupLink: Locator
    private readonly signInLink: Locator
    private readonly cartLink: Locator
    private readonly productCards: Locator

    constructor(page: Page) {
        this.page = page;
        this.signupLink = page.getByRole('link', { name: 'Sign up', exact: true })
        this.signInLink = page.getByRole('link', { name: 'Log in', exact: true })
        this.cartLink = page.getByRole('link', { name: 'Cart', exact: true })
        this.productCards = page.locator('#tbodyid .card')
    }

    async clickSignUpLink(): Promise<void> {
        await this.signupLink.click()
    }

    async clickSignInLink(): Promise<void> {
        await this.signInLink.click()
    }

    async clickCartLink(): Promise<void> {
        await this.cartLink.click()
    }

    async filterByCategory(category: 'Phones' | 'Laptops' | 'Monitors'): Promise<void> {
        await this.page.getByRole('link', { name: category }).click()
    }

    async verifyWelcomUserTabDisplayed(username: string): Promise<boolean> {
        const welcomeLink = this.page.getByRole('link', { name: `Welcome ${username}` })
        try {
            await welcomeLink.waitFor({ state: 'visible' }) // uses actionTimeout from config
            return true
        } catch (e) {
            console.error(`Welcome link check failed for "${username}":`, e);
            return false
        }
    }

    async isProductVisible(productName: string): Promise<boolean> {
        const product = this.page.locator('.card-title').getByRole('link', { name: productName })
        try {
            await product.waitFor({ state: 'visible' })
            return true
        } catch (e) {
            console.error(`Product is not displayed: ${productName}`, e)
            return false
        }
    }

    async clickProductByName(productName: string): Promise<void> {
        await this.page.locator('.card-title').getByRole('link', { name: productName }).click()
    }

}