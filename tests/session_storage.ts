import { chromium } from '@playwright/test'
import fs from 'fs'



async function saveAdminSessionStorage() {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/login_app')
    await page.getByRole('textbox', { name: 'Username' }).fill('admin')
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
    await page.getByRole('radio', { name: 'Session' }).check()
    await page.getByRole('button', { name: /Login/, exact: true }).click()
    await page.waitForSelector('text=Dashboard Welcome',{state:'visible',timeout:10000})
    //capture session storage information
    const sessionStorageData = await page.evaluate(()=>{
        return sessionStorage
    })
    fs.writeFileSync('./storage-data/session_storage_data.json',JSON.stringify(sessionStorageData))
    await browser.close()
}

saveAdminSessionStorage()