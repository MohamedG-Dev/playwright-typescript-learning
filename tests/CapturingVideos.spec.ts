import { test, chromium, expect } from '@playwright/test'

test('Record Video for single test', async ({ }, testInfo) => {
    const browser = await chromium.launch()
    const context = await browser.newContext({
        recordVideo: {
            dir: 'videos/',
            size: {
                width: 1280,
                height: 720
            }
        }
    })

    const page = await context.newPage()

    await page.goto('https://www.demoblaze.com/index.html')
    await page.getByRole('link',{name:'Log in'}).click()
    await page.locator('#loginusername').fill('thomasshelby')
    await page.locator('#loginpassword').fill('Thomas@2026')
    await page.getByRole('button',{name:'Log in'}).click()
    await expect(page.getByText('Welcome thomasshelby')).toBeVisible()
    await context.close();//this is mandatory for video to save

    const videoPath = await page.video()?.path() //get the save video path
    await testInfo.attach('Execution video',{
        path:videoPath,
        contentType:'video/webm'
    })
})