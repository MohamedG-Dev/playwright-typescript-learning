import { test, expect } from '@playwright/test'
import fs from 'fs'

test('Login as admin and check the dashboard session storage', async ({ browser }) => {
    const context = await browser.newContext()
    const sessionStorageData = JSON.parse(fs.readFileSync('./storage-data/session_storage_data.json', 'utf-8'))
    await context.addInitScript((storage) => {
        Object.keys(storage).forEach(key => {
            sessionStorage.setItem(key, storage[key]);
        });
    }, sessionStorageData)
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await expect(page.getByText('Dashboard Welcome', { exact: true })).toBeVisible()
    await expect(page.locator('#displayUser')).toContainText('admin')
    await context.close()
})