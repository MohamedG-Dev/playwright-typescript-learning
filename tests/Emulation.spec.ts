import { test, devices } from '@playwright/test'

test('Emulator test on iPhone 15', async ({ browser }) => {
    const context = await browser.newContext({ ...devices['iPhone 16'] })
    const page = await context.newPage()
    await page.goto('https://sdetqa.vercel.app/autoplay')

})

test.describe('context options', () => {
    test('context options demo', async ({ browser }) => {
        const context = await browser.newContext({
            colorScheme: 'dark',
            permissions: [
                'notifications',
                'geolocation',
                'microphone'
            ],
            locale: 'en-IN',
            timezoneId: 'Asia/Kolkata',
            viewport: {
                width: 1280,
                height: 720
            },
            //Fake geolocation
            geolocation: {
                latitude: 17.3843,
                longitude: 78.4583
            },
            ignoreHTTPSErrors: true
        })
        const page = await context.newPage()
        await page.goto('https://expired.badssl.com/')

    })

    test('Page options demo',async({page})=>{
        await page.setViewportSize({width:1080,height:720})
        await page.goto('https://www.google.com')
    })
})