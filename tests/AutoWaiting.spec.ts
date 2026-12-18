import { test, expect, Locator } from '@playwright/test'

test('Auto Waiting', async ({ page }) => {
    //test.setTimeout(20000) -> test level timeout
    //test.slow() //90secs
    await page.goto('https://demowebshop.tricentis.com/')
    //Autowaiting
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/', { timeout: 10000 })
    await expect(page.getByText('Welcome to our store')).toBeVisible({ timeout: 10000 })
    //Actions
    await page.locator('#small-searchterms').fill('Laptop')
    //Disables non-essential actionability checks
    //will not check that target element actually receives click event
    await page.getByRole('button', { name: 'Search' }).click({force:true})
})