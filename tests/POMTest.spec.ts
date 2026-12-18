import { test, expect } from '@playwright/test'
import { SignUpPage } from '../pages/DemoBlazeApplication/SignUpPage'
import { SignInPage } from '../pages/DemoBlazeApplication/SignInPage'
import { HomePage } from '../pages/DemoBlazeApplication/HomePage'
import { CartPage } from '../pages/DemoBlazeApplication/CartPage'

test.describe.configure({mode:'serial'})
test.describe('DemoBlaze Application Test Cases', () => {
    
    const baseURL = "https://www.demoblaze.com/index.html"
    const testProduct = 'Nexus 6'
    const testPassword = "Test@1234"
    let signedUpUser: { username: string; password: string } | undefined;

    test.beforeEach(async ({ page }) => {
        await page.goto(baseURL)
    })

    test('User can signup with the new account',async({page})=>{
        const signUpPage = new SignUpPage(page)
        signedUpUser ={
            username : `thomas_${Date.now()}`,
            password : testPassword
        };
        const alerMessage = await signUpPage.signUp(signedUpUser.username,signedUpUser.password)
        expect(alerMessage).toContain('Sign up successful')
    })

    test('User can login, add a product to cart and verify it',async({page})=>{
        expect(signedUpUser).toBeDefined()

        const loginPage = new SignInPage(page)
        const homePage = new HomePage(page)
        const cartPage = new CartPage(page)

        await loginPage.clickOnLoginLink()
        await loginPage.login(signedUpUser!.username,signedUpUser!.password)
        await homePage.addProductToCart(testProduct)
        await homePage.navigateToCart()

        await cartPage.waitForCartToLoad()
        const isProductInCart = await cartPage.isProductInCart(testProduct)
        expect(isProductInCart).toBe(true)
    })
})