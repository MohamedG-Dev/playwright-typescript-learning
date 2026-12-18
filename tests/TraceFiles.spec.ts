import { test, chromium, expect } from '@playwright/test'

test('Capture Trace Manually', async ({ }, testInfo) => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    })
    const page = await context.newPage()
    await page.goto('https://www.demoblaze.com/index.html')
    await page.getByRole('link', { name: 'Log in' }).click()
    await page.locator('#loginusername').fill('thomasshelby')
    await page.locator('#loginpassword').fill('Thomas@2026')
    await page.getByRole('button', { name: 'Log in' }).click()
    await expect(page.getByText('Welcome thomasshelby')).toBeVisible()
    const tracePath = `traces/trace-${Date.now()}.zip`;
    await context.tracing.stop({
        path: tracePath
    })
    await testInfo.attach('Playwright-Trace', {
        path: tracePath,
        contentType: 'application/zip'
    })
    await browser.close()
})
//command for checking traces: npx playwright show-trace traces/trace-1795490408435.zip

test.describe.configure({mode:'parallel',retries:2})
test('Login Blaze application',async({page})=>{
    await page.goto('https://www.demoblaze.com/index.html')
    await page.getByRole('link', { name: 'Log in' }).click()
    await page.locator('#loginusername').fill('thomasshelby')
    await page.locator('#loginpassword').fill('Thomas@2026')
    await page.getByRole('button', { name: 'Log in' }).click()
    await expect(page.getByText('Welcome thomasshelby')).toBeVisible()
})

//command to run trace via CLI -> npx playwright test tests/TraceFiles.spec.ts --trace on