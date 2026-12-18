import { Page, Locator } from '@playwright/test'

export class ProductDetails {
    private readonly page: Page;
    private readonly productTitle: Locator;
    private readonly productPrice: Locator;
    private readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page
        this.productTitle = page.locator('h2.name')
        this.productPrice = page.locator('h3.price-container')
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' })
    }

    async getProductTitle(): Promise<string | null> {
        return await this.productTitle.innerText()
    }

    async getProductPrice(): Promise<string | null> {
        return await this.productPrice.innerText()
    }

    async isAddToCartButtonDisplayed(): Promise<boolean> {
        try {
            await this.addToCartButton.waitFor({ state: 'visible' })
            return true
        } catch (e) {
            console.log('Add to Cart Button is not displayed', e)
            return false
        }
    }

    // captureNextAlert():Promise<string>{
    //     return new Promise(resolve=>{
    //         this.page.once('dialog',async dialog=>{
    //             const message = dialog.message()
    //             await dialog.accept()
    //             resolve(message)
    //         })
    //     })
    // }

    async addToCartAndGetAlertMessage():Promise<string>{
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.addToCartButton.click()
        const dialog = await dialogPromise
        const alertMessage = dialog.message()
        await dialog.accept()
        return alertMessage
    }
}