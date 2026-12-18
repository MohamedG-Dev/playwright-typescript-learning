import { test, expect, Locator } from '@playwright/test'
const url = 'https://www.worldometers.info/geography/flags-of-the-world/'
test('1. Automatic Scrolling', async ({ page }) => {
    await page.goto(url)
    const usFlag = page.getByAltText('Flag of United States')
    await expect(usFlag).toBeVisible()
})

test('2. Scroll By Pixel Values', async ({ page }) => {
    await page.goto(url)
    await page.evaluate(() => {
        window.scrollBy(0, 2000)
    })
    const scrollPosition = await page.evaluate(() => {
        return window.scrollY
    })
    expect(scrollPosition).toBe(2000)
})

test('2. Scroll To Pixel Values', async ({ page }) => {
    await page.goto(url)
    await page.evaluate(() => window.scrollTo(0, 2000))
    const scrollPosition = await page.evaluate(() => window.scrollY)
    expect(scrollPosition).toBe(2000)
})

test('3. Scroll to a specific element', async ({ page }) => {
    await page.goto(url)
    const usFlag = page.getByAltText('Flag of United States')
    await usFlag.scrollIntoViewIfNeeded()
    await expect(usFlag).toBeVisible()
})

test('4.Scroll to Bottom and top of the page', async ({ page }) => {
    await page.goto(url)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    //key press - Home and End
    await page.keyboard.press('Home')
    await page.keyboard.press('End')
    await expect(page.locator('.text-zinc-200')).toBeVisible()
    await page.evaluate(() => window.scrollTo(0, document.body.scrollTop))
    await expect(page.getByAltText('Flag of Afghanistan')).toBeVisible()
})

test('4. Infinite Scrolling/Lazy loading page', async ({ page }) => {
    test.setTimeout(60000)
    await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500')
    let previousHeight = 0;
    
    while (true) {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
        // Returns as soon as the page grows; resolves false if nothing new loads in 5s
        const heightIncreased = await page
            .waitForFunction(prev => document.body.scrollHeight > prev, previousHeight, { timeout: 5000 })
            .then(() => true)
            .catch(() => false)
        /*
            page.waitForFunction(fn, arg, options)
            This tells Playwright to run a function inside the browser page again and again until it returns a truthy value. It takes three parameters:
            fn is prev => document.body.scrollHeight > prev. It runs in the browser, not in your Node test process.
            arg is previousHeight. It’s the value Playwright passes into fn as prev.
            options is { timeout: 5000 }. It’s the maximum time to keep trying.
        */
        //get current scroll height
        const currentHeight = await page.evaluate(() => document.body.scrollHeight)
        console.log('========================')
        console.log(`Previous Height:${previousHeight}`)
        console.log(`Current Height ${currentHeight}`)
        if (!heightIncreased) {
            console.log('No new content loaded. Reached the end of the page.')
            break
        }
        previousHeight = currentHeight
    }
    let books:string[]=await page.locator('h3').allInnerTexts()
    books.forEach(book=>console.log(book))
    console.log(`Total elements count:${books.length}`)
    expect(books).toContain('The Rough Guide to Girl Stuff')
})

test('Select an item 50 from dropdown', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const dropdown = page.locator('#scrollable')
    //keep scrolling dropdown till the item is visible
    scrollDropdownUntilOptionsLoaded(dropdown,'Item 50')
    await dropdown.selectOption({ label: 'Item 50' })
    await expect(dropdown.locator('option:checked')).toHaveText('Item 50')

})

async function scrollDropdownUntilOptionsLoaded(dropdown: Locator, optionLabel: string) {
    const options = dropdown.locator('option')
    const targetOption = options.filter({ hasText: new RegExp(`^${optionLabel}$`) })
    while (await targetOption.count() === 0) {
        const loadedBefore = await options.count()
        await dropdown.evaluate((select: HTMLSelectElement) => {
            select.scrollTop = select.scrollHeight
        })
        await expect.poll(() => options.count(), {
            timeout: 5000,
            message: `Dropdown stopped loading before "${optionLabel}" appeared`
        }).toBeGreaterThan(loadedBefore)
    }

}