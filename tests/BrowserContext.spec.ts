import { test, chromium } from '@playwright/test'

test("Browser Context Demo", async () => {
    const browser = await chromium.launch()
    const context1 = await browser.newContext()
    const context2 = await browser.newContext()
    const context1_page = await context1.newPage()
    const context2_page = await context2.newPage()
    await context1_page.goto('https://www.saucedemo.com/')
    await context2_page.goto('https://www.saucedemo.com/')

    await context1_page.waitForTimeout(4000)
    await context2_page.waitForTimeout(4000)

    await context1.close()
    await context2.close()

    await browser.close()
})

test('Browser Context Demo for Two Different users', async () => {
    const browser = await chromium.launch()

    //user1 Context
    const adminContext = await browser.newContext()
    const adminPage = await adminContext.newPage()
    //user2 Context
    const customerContext = await browser.newContext()
    const customerPage = await customerContext.newPage()
    //Login as Admin
    await adminPage.goto('https://www.saucedemo.com/')
    await adminPage.getByPlaceholder('Username').fill('standard_user')
    await adminPage.getByPlaceholder('Password').fill('secret_sauce')
    await adminPage.getByRole('button', { name: 'Login', exact: true }).click()

    await customerPage.goto('https://www.saucedemo.com/')
    await customerPage.getByPlaceholder('Username').fill('visual_user')
    await customerPage.getByPlaceholder('Password').fill('secret_sauce')
    await customerPage.getByRole('button', { name: 'Login', exact: true }).click()

    console.log('Both users are logged in successfully')

    await adminContext.close();
    await customerContext.close();

    await browser.close()
})

test('Context Fixture', async ({ context }) => {
    const page = await context.newPage()
    await page.goto('https://demowebshop.tricentis.com/')

    const page2 = await context.newPage()
    await page2.goto('https://sdetqa.vercel.app/autoplay')
})

test('Browser Fixture', async ({ browser }) => {
    const context1 = await browser.newContext()
    const context1_page1 = await context1.newPage()
    const context1_page2 = await context1.newPage()
    await context1_page1.goto('https://sdetqa.vercel.app/autoplay')
    await context1_page2.goto('https://demowebshop.tricentis.com/')

    const context2 = await browser.newContext()
    const context2_page1 = await context2.newPage()
    await context2_page1.goto('https://www.w3schools.com/html/html_tables.asp')
    const context2_page2 = await context2.newPage()
    await context2_page2.goto('https://blazedemo.com/')
})