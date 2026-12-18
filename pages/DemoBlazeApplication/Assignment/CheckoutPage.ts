import { Page, Locator } from '@playwright/test'

export class CheckoutPage {
    readonly page: Page;
    readonly nameInput: Locator;
    readonly countryInput: Locator;
    readonly cityInput: Locator;
    readonly creditCardInput: Locator;
    readonly monthInput: Locator;
    readonly yearInput: Locator;
    readonly purchaseButton: Locator;
    readonly purchaseConfirmation: Locator;
    readonly purchaseConfirmationOkButton: Locator;

    constructor(page: Page) {
        this.page = page
        this.nameInput = page.getByRole('textbox',{name:/Name/})
        this.countryInput = page.getByRole('textbox',{name:/Country/})
        this.cityInput = page.getByRole('textbox',{name:/City/})
        this.creditCardInput = page.getByRole('textbox',{name:/Credit card/})
        this.monthInput = page.getByRole('textbox',{name:/Month/})
        this.yearInput = page.getByRole('textbox',{name:/Year/})
        this.purchaseButton = page.getByRole('button', { name: 'Purchase' })
        this.purchaseConfirmation = page.getByRole('heading', { name: 'Thank you for your purchase!' })
        this.purchaseConfirmationOkButton = page.getByRole('button', { name: 'OK' })
    }

    async fillName(name: string): Promise<void> {
        await  this.nameInput.clear()
        await this.nameInput.fill(name);
    }

    async fillCountry(country: string): Promise<void> {
        await  this.countryInput.clear()
        await this.countryInput.fill(country);
    }

    async fillCity(city: string): Promise<void> {
        await  this.cityInput.clear()
        await this.cityInput.fill(city);
    }

    async fillCreditCard(creditCard: string): Promise<void> {
        await  this.creditCardInput.clear()
        await this.creditCardInput.fill(creditCard);
    }

    async fillMonth(month: string): Promise<void> {
        await  this.monthInput.clear()
        await this.monthInput.fill(month);
    }

    async fillYear(year: string): Promise<void> {
        await  this.yearInput.clear()
        await this.yearInput.fill(year);
    }

    async clickPurchase(): Promise<void> {
        await this.purchaseButton.click();
    }

    async closePurchaseConfirmation(): Promise<void> {
        await this.purchaseConfirmationOkButton.click();
    }

    async captureNextAlert():Promise<string>{
        const dialogPromise = await this.page.waitForEvent('dialog',{timeout:10_000})
        const message =  dialogPromise.message()
        await dialogPromise.accept()
        return message
    }
    
}