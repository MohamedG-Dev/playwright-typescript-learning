import { test, expect } from '@playwright/test'

test('Handling New Tab', async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'),
            page.getByRole('button', { name: 'New Tab' }).click()
        ]
    )
    console.log(`Total Opened tabs are: ${context.pages().length}`)
    console.log(await newPage.title())
    await expect(newPage).toHaveTitle(/Playwright/)
    await expect(newPage).toHaveURL(/playwright/)
    await context.close()
})

test('New Window Handling', async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const [newWindow] = await Promise.all(
        [
            context.waitForEvent('page'),
            page.getByRole('button', { name: 'New Window' }).click()
        ]
    )
    console.log(`Total Opened windows are: ${context.pages().length}`)
    console.log(`New Window Title:${await newWindow.title()}`)
    await expect(newWindow).toHaveTitle(/Playwright/)
    await expect(newWindow).toHaveURL(/playwright/)
    await context.close();
})