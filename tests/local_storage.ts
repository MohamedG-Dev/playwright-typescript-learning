import { chromium } from '@playwright/test'

async function saveAdminStorage() {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.getByRole('textbox', { name: 'Username' }).fill('admin')
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
    //await page.getByRole('radio', { name: 'cookie' }).check()
    await page.getByRole('radio', { name: 'Local' }).check()
    await page.getByRole('button', { name: /Login/, exact: true }).click()
    await page.waitForSelector('text=Dashboard Welcome',{state:'visible',timeout:10000})
    await context.storageState({path:'./storage-data/login_data_admin.json'})
}

async function saveUserStorage() {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.getByRole('textbox', { name: 'Username' }).fill('testuser1')
    await page.getByRole('textbox', { name: 'Password' }).fill('testuser123')
    //await page.getByRole('radio', { name: 'cookie' }).check()
    await page.getByRole('radio', { name: 'Local' }).check()
    await page.getByRole('button', { name: /Login/, exact: true }).click()
    await page.waitForSelector('text=Dashboard Welcome',{state:'visible',timeout:10000})
    await context.storageState({path:'./storage-data/login_data_test.json'})
}

saveAdminStorage()
saveUserStorage()