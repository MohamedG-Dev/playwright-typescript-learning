import {Page,Locator} from '@playwright/test'

export class SignInPage{
    private readonly page:Page;
    private readonly loginLink:Locator;
    private readonly usernameInput:Locator
    private readonly passwordInput:Locator
    private readonly loginButton:Locator
    private readonly closeButton:Locator

    constructor(page:Page){
        this.page=page
        this.loginLink=this.page.getByRole('link',{name:'Log in',exact:true})
        this.usernameInput=this.page.locator('#loginusername')
        this.passwordInput=this.page.locator('#loginpassword')
        this.loginButton=this.page.getByRole('button',{name:'Log in'})
        this.closeButton=this.page.getByRole('button').getByText('Close',{exact:true})
    }

    async clickOnLoginLink():Promise<void>{
        await this.loginLink.click();
    }

    async fillUsername(username:string):Promise<void>{
        await this.usernameInput.clear()
        await this.usernameInput.fill(username)
    }

    async fillPassword(password:string):Promise<void>{
        await this.passwordInput.clear()
        await this.passwordInput.fill(password)
    }

    async clickLoginButton():Promise<void>{
        await this.loginButton.click()
    }

    async login(username:string,password:string):Promise<void>{
        await this.fillUsername(username)
        await this.fillPassword(password)
        await this.clickLoginButton()
    }

    async getUsername():Promise<string>{
        return await this.usernameInput.inputValue()
    }

    async getPassword():Promise<string>{
        return await this.passwordInput.inputValue()
    }
}