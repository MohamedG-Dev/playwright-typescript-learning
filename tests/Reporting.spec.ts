import { test, expect, Locator } from '@playwright/test'

test.describe('Demo Web Shop Home Page Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/')
    })
    test('@P2 @Regression logo test', async ({ page }) => {
        await expect(page.getByAltText('Tricentis Demo Web Shop')).toBeVisible();
    })
    test('@P2 @Regression title test', async ({ page }) => {
        await expect(page).toHaveTitle('Demo Web Shop')
    })
})

test.describe('Demo web shop Login Tests', () => {
    test('@P1 @Sanity Login Test with invalid credentials', async ({ page }) => {
        console.log('This test case is expected to fail due to invalid credentials')
        await test.step('Launch the application with Login page', async () => {
            await page.goto('https://demowebshop.tricentis.com/login')
        })
        await test.step('Enter Login Credentials', async () => {
            await page.fill('#Email', 'hellow@example.com');
            await page.fill('#Password', 'World')

        })
        await test.step('Click on Login Button', async () => {
            await page.getByRole('button', { name: 'Log in' }).click()
        })
        await test.step('Login unsuccessful verification', async () => {
            await expect(page.getByText('Login was unsuccessful')).toBeVisible()
        })
    })
    test('@P1 @Sanity Login Test with valid credentials', async ({ page }) => {
        console.log('This test case is expected to fail due to invalid credentials')
        await test.step('Launch the application with Login page', async () => {
            await page.goto('https://demowebshop.tricentis.com/login')
        })
        await test.step('Enter Login Credentials', async () => {
            await page.fill('#Email', 'laura.taylor1234@example.com');
            await page.fill('#Password', 'test123')

        })
        await test.step('Click on Login Button', async () => {
            await page.getByRole('button', { name: 'Log in' }).click()
        })
        await test.step('Login successful verification', async () => {
            await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible({ timeout: 5000 })
        })
    })

    test.skip('@P2 @Regression Verify CSS Locators', async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/')
        const searchBox: Locator = page.locator('input#small-searchterms');
        await searchBox.fill('laptop')
        await expect(searchBox).toBeVisible()
        await expect.soft(page.locator('h2 a').nth(0)).toContainText('laptop', { ignoreCase: true })
    })

    test('@P1 @Sanity Demo blaze login', async ({ page }) => {
        await page.goto('https://www.demoblaze.com/index.html')
        await page.getByRole('link', { name: 'Log in' }).click()
        await page.locator('#loginusername').fill('thomasshelby')
        await page.locator('#loginpassword').fill('Thomas@20261')
        await page.getByRole('button', { name: 'Log in' }).click()
        await expect(page.getByText('Welcome thomasshelby')).toBeVisible()
    })
    
})