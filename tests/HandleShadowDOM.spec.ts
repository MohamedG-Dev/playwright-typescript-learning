import { test, expect, Locator } from '@playwright/test'

test('Shadow DOM', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const shadowHeading = page.locator('h3', { hasText: 'Shadow DOM' })
    await shadowHeading.scrollIntoViewIfNeeded()
    await expect(shadowHeading).toBeVisible()

    const shadowHost = page.locator('#shadow_host')
    await expect(shadowHost).toBeVisible()

    await expect(shadowHost.getByText('Mobiles')).toBeVisible()
    await expect(shadowHost.getByText('Laptops')).toBeVisible()

    const textInput = shadowHost.locator('input[type="text"]')
    const checkbox = shadowHost.locator("input[type='checkbox']")
    const fileUpload = shadowHost.locator("input[type='file']")

    await textInput.fill('John Campbell')
    await expect(textInput).toHaveValue('John Campbell')
    await checkbox.check()
    await expect(checkbox).toBeChecked()
    await fileUpload.setInputFiles("uploadFiles/file1.txt")
    await expect(fileUpload).toHaveValue(/file1.txt/)

    const blogLink = page.getByRole('link', { name: 'Youtube' })
    await expect(blogLink).toBeVisible()
    await expect(blogLink).toHaveAttribute('href', 'https://www.youtube.com/@sdetpavan/videos')
})

test('SVG - Scalable Vector Graphics',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await page.locator('svg rect').nth(1).click()
    const bars = page.locator('svg').nth(1).locator('rect')
    const barCount = await bars.count()
    expect(barCount).toBe(5)
    const lables = page.locator('svg').nth(1).locator('text')
    expect(await lables.count()).toBe(5)
    expect(barCount).toEqual(await lables.count())
    for(let i=0;i<barCount;i++){
        const label = await lables.nth(i).textContent()
        const heigth = await bars.nth(i).getAttribute('height')
        console.log(`${label}:${heigth}`)
    }
    let maxHeight = 0;
    for(let i=0;i<barCount;i++){
        const height = Number(await bars.nth(i).getAttribute('height'))
        if(height>maxHeight){
            maxHeight = height
        }
    }
    expect(maxHeight).toBe(70)
})