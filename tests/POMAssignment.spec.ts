import { expect, test } from '@playwright/test'
import { SignUpPage } from '../pages/DemoBlazeApplication/Assignment/SignUpPage'
import { SignInPage } from '../pages/DemoBlazeApplication/Assignment/SignInPage'
import { HomePage } from '../pages/DemoBlazeApplication/Assignment/HomePage'
import { ProductDetails } from '../pages/DemoBlazeApplication/Assignment/ProductDetails'
import { CartPage } from '../pages/DemoBlazeApplication/Assignment/CartPage'
import { CheckoutPage } from '../pages/DemoBlazeApplication/Assignment/CheckoutPage'

test.describe.configure({ mode: 'serial' })
test.describe('Assignment Demo Blaze Application', () => {
    const appURL = "https://www.demoblaze.com/index.html"
    const password = 'Test@12345'
    let signedUpUser: { username: string, password: string } | undefined
    let homePage: HomePage;
    let signInPage: SignInPage;
    let signUpPage: SignUpPage
    let productDetails: ProductDetails;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        signUpPage = new SignUpPage(page)
        homePage = new HomePage(page)
        signInPage = new SignInPage(page)
        productDetails = new ProductDetails(page)
        cartPage = new CartPage(page)
        checkoutPage = new CheckoutPage(page)
        await page.goto(appURL)
    })
    test('TC-01_Successful SignUp', async ({ page }) => {
        signedUpUser = {
            username: `TestUser_${Date.now()}`,
            password: password
        }
        await homePage.clickSignUpLink()
        const message = await signUpPage.signUp(signedUpUser!.username, signedUpUser!.password)
        expect(message).toBe('Sign up successful.')
    })
    test('TC-02_Duplicate SignUp', async ({ page }) => {
        await homePage.clickSignUpLink()
        const message = await signUpPage.signUp(signedUpUser!.username, signedUpUser!.password)
        expect(message).toBe('This user already exist.')
    })
    test('TC-03_Successful Login', async ({ page }) => {
        await homePage.clickSignInLink()
        await signInPage.signIn(signedUpUser!.username, signedUpUser!.password)
        expect(await homePage.verifyWelcomUserTabDisplayed(signedUpUser!.username)).toBe(true);
    })
    test('TC-04_InValid Login', async ({ page }) => {
        await homePage.clickSignInLink()
        const message = await signInPage.invalidSignIn('thomasshelby', '123')
        expect(message).toBe('Wrong password.')
    })
    test('TC-05_Category Filtering', async ({ page }) => {
        //Filter by phone category and phones are displayed
        await homePage.filterByCategory('Phones')
        const isPhoneVisible = await homePage.isProductVisible('Samsung galaxy s6')
        expect(isPhoneVisible).toBeTruthy()
        //Filter by Laptops category and Laptops are displayed
        await homePage.filterByCategory('Laptops')
        const isLaptopVisible = await homePage.isProductVisible('Sony vaio i5')
        expect(isLaptopVisible).toBeTruthy()
        // Filter by Monitors category
        await homePage.filterByCategory('Monitors')
        const isMonitorVisible = await homePage.isProductVisible('ASUS Full HD')
        expect(isMonitorVisible).toBeTruthy()
    })
    test('TC-06_Product Details', async ({ page }) => {
        const productName = 'Samsung galaxy s6'
        await homePage.clickProductByName(productName)
        const actualName = await productDetails.getProductTitle()
        expect(actualName).toBe(productName)
        const actualPrice = await productDetails.getProductPrice()
        expect(actualPrice).toContain('360')
        const isCartButtonDisplayed = await productDetails.isAddToCartButtonDisplayed()
        expect(isCartButtonDisplayed).toBeTruthy()
    })
    test('TC-07 to TC-09 Cart Flow', async ({ page }) => {
        const productName = 'Samsung galaxy s6'
        await test.step('TC-07_Add Item to Cart', async () => {
            await homePage.clickProductByName(productName)
            const message = await productDetails.addToCartAndGetAlertMessage()
            expect(message).toContain('Product added')
        })
        await test.step('TC-08_Cart Total Verification', async () => {
            await homePage.clickCartLink()
            const totalCartPrice = await cartPage.getCartTotal()
            expect(totalCartPrice).toBe('360')
            const totalItems = await cartPage.getCartTotalItems()
            expect(totalItems).toBeGreaterThan(0)
        })
        await test.step('TC-09_Remove Item from Cart', async () => {
            await cartPage.deleteItemFromCart(productName)
            await expect(cartPage.getProductRows(productName)).toHaveCount(0)
        })
    })
    test('TC-10_Complete Purchase', async ({ page }) => {
        const productName = 'Samsung galaxy s6'
        await homePage.clickProductByName(productName)
        const message = await productDetails.addToCartAndGetAlertMessage()
        expect(message).toContain('Product added')
        await homePage.clickCartLink()
        const totalCartPrice = await cartPage.getCartTotal()
        expect(totalCartPrice).toBe('360')
        const totalItems = await cartPage.getCartTotalItems()
        expect(totalItems).toBeGreaterThan(0)
        await cartPage.clickPlaceOrderButton()
        await checkoutPage.fillName('John Doe');
        await checkoutPage.fillCountry('USA');
        await checkoutPage.fillCity('New York');
        await checkoutPage.fillCreditCard('4111111111111111');
        await checkoutPage.fillMonth('12');
        await checkoutPage.fillYear('2025');
        await checkoutPage.clickPurchase();
        await expect(checkoutPage.purchaseConfirmation).toBeVisible();
        await expect(checkoutPage.purchaseConfirmation).toContainText('Thank you for your purchase!');
        await checkoutPage.closePurchaseConfirmation();
    })
    test('TC-11_Missing Required Fieldsw', async ({ page }) => {
        const productName = 'Samsung galaxy s6'
        await homePage.clickProductByName(productName)
        const message = await productDetails.addToCartAndGetAlertMessage()
        expect(message).toContain('Product added')
        await homePage.clickCartLink()
        const totalCartPrice = await cartPage.getCartTotal()
        expect(totalCartPrice).toBe('360')
        const totalItems = await cartPage.getCartTotalItems()
        expect(totalItems).toBeGreaterThan(0)
        await cartPage.clickPlaceOrderButton()
        await checkoutPage.fillCountry('USA');
        await checkoutPage.fillCity('New York');
        await checkoutPage.fillMonth('12');
        await checkoutPage.fillYear('2025');
        const alertMessage = checkoutPage.captureNextAlert()
        await checkoutPage.clickPurchase()
        expect(await alertMessage).toBe('Please fill out Name and Creditcard.')
    })
})