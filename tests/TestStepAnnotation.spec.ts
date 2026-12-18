import { test, expect } from '@playwright/test'

test('Login without test.step()', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
    await page.fill('#user-name', 'standard_user')
    await page.fill('#password', "secret_sauce")
    await page.click('#login-button')
    await expect(page).toHaveURL(/inventory/)
    await expect(page.locator('.title')).toHaveText('Products')
})

test('Login using test.step()', async ({ page }) => {
    await test.step('Launch the appliation', async () => {
        await page.goto('https://www.saucedemo.com/')
    })

    await test.step('Enter Credentials', async () => {
        await page.fill('#user-name', 'standard_user')
        await page.fill('#password', "secret_sauce")
    })

    await test.step('Click on Login Button', async () => {
        await page.click('#login-button')
    })

    await test.step('Verify successful login', async () => {
        await expect(page).toHaveURL(/inventory/)
        await expect(page.locator('.title')).toHaveText('Products')
    })

})

//returning values from test.step
test('Return value from test.step()',async({page})=>{
    await test.step('Launch the appliation', async () => {
        await page.goto('https://www.saucedemo.com/')
    })
    const username = await test.step('Get username',async()=>{
        return 'standard_user'
    })
    await test.step('Login Step',async()=>{
        await page.fill('#user-name', username)
        await page.fill('#password', "secret_sauce")
        await page.click('#login-button')
    })
    await expect(page).toHaveURL(/inventory/)
})