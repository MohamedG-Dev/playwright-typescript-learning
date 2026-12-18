import { Page, Locator } from '@playwright/test'

export class CartPage {
    private readonly page: Page
    private readonly cartRows: Locator
    private readonly cartTotal: Locator;
    private readonly placeOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartRows = page.locator('#tbodyid tr')
        this.cartTotal = page.locator('#totalp')
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' })
    }

    async getCartTotal(): Promise<string | null> {
        await this.cartRows.first().waitFor()
        return await this.cartTotal.innerText()
    }

    async getCartTotalItems(): Promise<number> {
        await this.cartRows.first().waitFor({ state: 'visible' })
        return await this.cartRows.count()
    }

    async deleteItemFromCart(productName: string): Promise<void> {
        await this.cartRows.first().waitFor({ state: 'visible' })
        const count: number = await this.cartRows.count()
        for (let i = 0; i < count; i++) {
            const row = this.cartRows.nth(i)
            const cellText = await row.innerText()
            if (cellText && cellText.includes(productName)) {
                await row.getByRole('link', { name: 'Delete' }).click()
                await row.waitFor({ state: 'detached' })
                break;
            }
        }
    }

    async clickPlaceOrderButton(): Promise<void> {
        await this.placeOrderButton.click()
    }

    getProductRows(productName:string):Locator{
        return this.cartRows.filter({hasText:productName})
    }
}