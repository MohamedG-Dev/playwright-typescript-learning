import {expect,Locator,test } from "@playwright/test";

test('Hard Assertion Example',async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    await expect(page).toHaveTitle('Demo Web Shop2')
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
    const logo = page.getByAltText('Tricentis Demo Web Shop')
    await expect(logo).toBeVisible()
})

test('Soft Assertion Example',async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    await expect.soft(page).toHaveTitle('Demo Web Shop2')
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
    const logo = page.getByAltText('Tricentis Demo Web Shop')
    await expect(logo).toBeVisible()
})