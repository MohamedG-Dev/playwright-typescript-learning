/*
2 approaches to capture screenshots in playwright
    1. Programmatically
    2. Globally via Playwright.config.ts file
*/

import { test } from '@playwright/test'
test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev/')
})

//1.Screenshot of only the visible viewport (default)
test('Viewport Screenshot', async ({ page }) => {
    await page.screenshot({ path: 'screenshots/01-viewport.png' })
})

//2. Capture the full page screenshot
test('Full page screenshot', async ({ page }) => {
    await page.screenshot({ path: 'screenshots/02-fullpage.png', fullPage: true })
})

//3. JPEG Screenshot with Quality - Quality works only with JPEG.
test('JPEG screenshot', async ({ page }) => {
    await page.screenshot({ path: 'screenshots/03-jpeg_screenshot.jpg', type: 'jpeg', quality: 70, fullPage: true })
})

//4. Capture specific area(Clip) - x,y,z,width,height
test('Clip Screenshot', async ({ page }) => {
    await page.screenshot({
        path: 'screenshots/04-clip.png',
        clip: {
            x: 100,
            y: 100,
            width: 700,
            height: 400
        }
    })
})

//5. Screenshot of specific element
test('Specific Element screenshot', async ({ page }) => {
    const logo = page.locator('.navbar__brand')
    await logo.screenshot({ path: 'screenshots/05-element_screenshot.png', })
})

//6. screenshot after scrolling
test('Scroll the page and take screenshot', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))//scrolls to the bottom of the page
    await page.screenshot({ path: 'screenshots/06-scrollBottom.png' })
})

//7. Mask sensitive element
test('Screenshot with mask', async ({ page }) => {
    const searchBox = page.locator('.DocSearch-Button')
    await page.screenshot({ path: 'screenshots/07-mask_sensitiveElement.png', mask: [searchBox] })
})

//8- Hide Caret - useful while handling forms
test('Hide Caret', async ({ page }) => {
    await page.keyboard.press("/")
    await page.screenshot({ path: 'screenshots/08-hide-caret.png', caret: 'hide' })
})

//9-Omitting the background
test('Omitting Background', async ({ page }) => {
    await page.screenshot({ path: 'screenshots/09-transparent.png', omitBackground: true })
})

//10. Disbale Animations
test('Disbale Animations', async ({ page }) => {
    await page.screenshot({ path: 'screenshots/10-disbale_animations.png', animations: 'disabled' })
})

//11. Full page + Mask + Disable Animation
test('Multiple screenshot options', async ({ page }) => {
    const searchBox = page.locator('.DocSearch-Button')
    await page.screenshot({
        path: 'screenshots/11-multipleOptions.png',
        mask: [searchBox],
        animations: 'disabled',
        fullPage: true
    })
})

//12. Save screenshots with timestamps (Dynmaic) - Preserves old screenshots
test('Dynamic Name', async ({ page }, testInfo) => {
    const timestamp = Date.now()
    //Method1: Adding Current Milliseconds
    let fileName = `screenshots/12-homePage_${timestamp}.png`
    await page.screenshot({ path: fileName })
    //Method2: Adding testname to the screenshot name
    fileName = `screenshots/12-homePage_${timestamp}_${testInfo.title}.png`
    await page.screenshot({ path: fileName })
})

//13 - Capture screenshot into Buffer - no file will be created
test('Screenshot Buffer', async ({ page }) => {
    const imageBuffer = await page.screenshot();
    console.log(`Buffer image size ${imageBuffer.length} in bytes`)
})

//14. Attach screenshot to the html report
test('Attach screenshot to html report', async ({ page }, testInfo) => {
    const screenshot = await page.screenshot()
    await testInfo.attach('HomePage Screenshot', {
        body: screenshot,
        contentType: 'image/png'
    })
})

//15. first save the screenshot and attach the same ot html report
test('Attach saved screenshot',async({page},testInfo)=>{
    const fileName = `screenshots/15_home_${Date.now()}.png`
    await page.screenshot({path:fileName})
    await testInfo.attach('Homepage Screenshot',{
        path:fileName,
        contentType:'image/png'

    })
})