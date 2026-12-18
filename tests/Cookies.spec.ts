/*
In real world applications, cookies are commonly sed for 
    - Remember login sessions
    - Saving user preferences(language,theme,currency)
    - Authentication(JWT - JSON Web Token/session id)
    - Tracking user activities
    - Personalizing the application

    1. Create Browser Context   -browser.newContext()
    2. Create New Page          -context.newPage()
    3. Add Cookies              -context.addCookies()
    4. Get Cookies              -context.cookies()
    5. Clear Cookies            -context.clearCookies
*/

import { test, chromium, expect } from '@playwright/test'
import fs from 'fs'

test('Cookies demo', async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://playwright.dev')
    //Add Cookies
    await context.addCookies([
        {
            name: 'username',
            value: 'mohamed',
            domain: 'playwright/dev',
            path: '/',
            httpOnly: false,
            secure: true,
            sameSite: 'Lax'
        },
        {
            name: 'auth-token',
            value: 'zaw1234secret',
            url: 'https://example.com'
        }
    ])

    //Get All Cookies
    let cookies = await context.cookies()
    console.log('cookies======>', cookies)
    //Clear cookies
    await context.clearCookies()
    cookies = await context.cookies()
    console.log('Clear cookies===>', cookies)
})
/*
_________________________________________________________________________________
|Part               |Purpose                                                    |
|-------------------|-----------------------------------------------------------|
|fs                 |Node.js file system module                                 |
|writeFileSync      |Writes data to a file synchronously                        |
|cookieFile         |File path where cookie to be saved                         |
|cookies            |Javascrip object/array containing cookie data              |
|JSON.stringify()   |Converts the object into json string                       |
|null               |Includes all object properties(no custom filtering)        |
|2                  |Formats the JSON with 2-space identation for readability   |
---------------------------------------------------------------------------------
*/
test.describe('Cookies real time example', () => {
    test.describe.configure({ mode: 'serial' })
    const cookieFile = './storage-data/cookies_data.json'
    const appURL = 'https://sdetqa.vercel.app/login_app'
    // test.afterAll(async()=>{
    //     if(fs.existsSync(cookieFile)){
    //         fs.unlinkSync(cookieFile)
    //     }
    // })
    test('Login and save cookies', async ({ browser }) => {
        const context = await browser.newContext()
        const page = await context.newPage()
        await page.goto(appURL)
        //login to application
        await page.getByRole('textbox', { name: 'Username' }).fill('admin')
        await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
        await page.getByRole('radio', { name: 'cookie' }).check()
        await page.getByRole('button', { name: /Login/, exact: true }).click()
        await expect(page.getByText('Dashboard Welcome', { exact: true })).toBeVisible()
        //Get all cookies
        const cookies = await context.cookies()
        fs.writeFileSync(cookieFile, JSON.stringify(cookies, null, 2), 'utf-8')
        console.log('Cookies saved successfully')
    })

    test('Verification of successful login using save cookies', async ({ browser }) => {
        const context = await browser.newContext()
        const savedCookies = JSON.parse(fs.readFileSync(cookieFile, 'utf-8'))
        await context.addCookies(savedCookies)
        const page = await context.newPage()
        await page.goto(appURL)
        await expect(page.getByText('Dashboard Welcome', { exact: true })).toBeVisible()
    })
})