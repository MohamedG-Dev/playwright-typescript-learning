import { test, expect } from '@playwright/test'

test.describe.configure({mode:'serial'})
test('Login as admin and check the dashboard', async ({ browser }) => {
    const context = await browser.newContext({ storageState: './storage-data/login_data_admin.json' })

    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await expect(page.getByText('Dashboard Welcome',{exact:true})).toBeVisible()
    await expect(page.locator('#displayUser')).toContainText('admin')
    await context.close()
})

test('Login as test user and check the dashboard', async ({ browser }) => {
    const context = await browser.newContext({ storageState: './storage-data/login_data_test.json' })
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await expect(page.getByText('Dashboard Welcome',{exact:true})).toBeVisible()
    await expect(page.locator('#displayUser')).toContainText('testuser1')
    await context.close()
})