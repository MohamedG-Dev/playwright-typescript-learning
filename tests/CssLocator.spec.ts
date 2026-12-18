import {test,expect,Locator} from '@playwright/test'

test('Verify CSS Locators',async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    const searchBox:Locator = page.locator('input#small-searchterms');
    await searchBox.fill('Apple')
    await expect(searchBox).toBeVisible()
    await page.locator('input.search-box-text').clear();
    await page.locator('input[name="q"]').fill('Banana')
    await page.locator('input.search-box-text[value="Search store"]').clear()
    await page.locator('.poll-options li:nth-child(2) input').click()

    await page.waitForTimeout(5000)
})