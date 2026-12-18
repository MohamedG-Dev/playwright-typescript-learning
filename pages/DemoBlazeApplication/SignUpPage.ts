import { Page, Locator } from '@playwright/test'

export class SignUpPage {
    //Define Properties
    private readonly page: Page;
    private readonly signupLink: Locator;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly signupButton: Locator;

    //Initialize page context and elements
    constructor(page: Page) {
        this.page = page;
        this.signupLink = this.page.getByRole('link', { name: 'Sign up', exact: true });
        this.usernameInput = this.page.getByLabel(/Username/);
        this.passwordInput = this.page.getByLabel(/Password/);
        this.signupButton = this.page.getByRole('button', { name: 'Sign up' });
    }

    //create reusable actions
    async navigateToSignUp(): Promise<void> {
        await this.signupLink.click();
    }

    async fillUsername(name: string): Promise<void> {
        await this.usernameInput.clear();
        await this.usernameInput.fill(name);
    }

    async fillPassword(password: string): Promise<void> {
        await this.passwordInput.clear();
        await this.passwordInput.fill(password)
    }

    async clickSignUpButton(): Promise<void> {
        await this.signupButton.click()
    }

    async signUp(username:string,password:string):Promise<string>{
        await this.navigateToSignUp()
        await this.fillUsername(username)
        await this.fillPassword(password)
        await this.clickSignUpButton()

        const dialogPromise = this.page.waitForEvent('dialog')
        await this.clickSignUpButton()
        const dialog = await dialogPromise
        const message = dialog.message()
        await dialog.accept()

        return message;


    }
}