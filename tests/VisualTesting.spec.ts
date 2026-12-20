import {test,expect} from '@playwright/test'

test('Visual Testing',async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    //method1
    expect(await page.screenshot()).toMatchSnapshot('homepage.png')

    //compare snapshot of the element
    const logo = page.locator('img[alt="Tricentis Demo Web Shop"]')
    expect(await logo.screenshot()).toMatchSnapshot('logo.png')

    //Method2
    await expect(page).toHaveScreenshot()
})