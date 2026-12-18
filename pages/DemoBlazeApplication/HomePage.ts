import { Page, Locator } from '@playwright/test'

export class HomePage {
    private readonly page: Page
    private readonly productLinks: Locator
    private readonly addtoCartButton: Locator
    private readonly cartLink: Locator
    private readonly categoryLinks: Locator

    constructor(page: Page) {
        this.page = page
        this.productLinks = this.page.locator('div.card-block h4.card-title a')
        this.addtoCartButton = this.page.getByRole('link', { name: 'Add to cart', exact: true })
        this.cartLink = this.page.getByRole('link', { name: 'Cart', exact: true })
        this.categoryLinks = this.page.locator('.list-group a')
    }

    async navigateToCart(): Promise<void> {
        await this.cartLink.click()
    }

    async addProductToCart(productName: string): Promise<void> {
        await this.selectProductByName(productName)
        //handle the dialog that appears after clicking on the add to cart button
        this.page.on('dialog', async dialog => {
            if (dialog.message().includes('added')) {
                await dialog.accept();
            }
        })
        await this.addtoCartButton.click();
    }

    async selectProductByName(productName: string): Promise<void> {
        const productElements = await this.productLinks.all()
        for (const product of productElements) {
            const name = await product.innerText()
            if (name?.trim() === productName) {
                await product.click()
                return
            }
        }
        throw new Error(`Product: ${productName} not found in the page`)
    }

    // Category filtering
    async selectCategory(categoryName: string) {
        const categories = await this.categoryLinks.all()
        for (const category of categories) {
            const name = await category.innerText()
            if (name?.trim() === categoryName) {
                await category.click()
                await this.page.waitForLoadState('networkidle')
                break;
            }
        }
        throw new Error(`Category "${categoryName}" not found`)
    }

    async isProductAvailable(productName: string) {
        const products = await this.productLinks.all()
        for (const product of products) {
            const name = await product.innerText()
            if (name?.trim() === productName) {
                return true;
            }
        }
        return false;
    }

    async waitForProductsToLoad() {
        await this.page.waitForSelector('div#tbodyid div.card', { state: 'visible' });
    }
}