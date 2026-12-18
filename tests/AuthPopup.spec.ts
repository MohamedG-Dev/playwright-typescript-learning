import { test, expect } from '@playwright/test'

test('Basic Auth Popup Handling', async ({ browser }) => {
    const userContext = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin'
        }
    })

    const page = await userContext.newPage()
    await page.goto('https://the-internet.herokuapp.com/basic_auth')
    await expect(page.locator("text=Congratulations")).toBeVisible()
    await page.waitForTimeout(3000)
})