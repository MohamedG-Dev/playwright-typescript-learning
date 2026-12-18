/*
Hooks: beforeAll(), afterAll(), beforeEach(), afterEach()
*/
import { test, expect } from '@playwright/test'

test.beforeAll(async () => {
    console.log('Start the execution')
})

test.afterAll(async () => {
    console.log('end of the execution')
})

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
    await page.fill('#user-name', 'standard_user')
    await page.fill('#password', "secret_sauce")
    await page.click('#login-button')
    console.log('Login Completed')
})

test.afterEach(async ({ page }, testInfo) => {
    console.log(`Test Name: ${testInfo.title}`)
    console.log(`Test Status: ${testInfo.status}`)
})

test('verify products page', async ({ page }) => {
    await expect(page).toHaveURL(/inventory/)
    await expect(page.locator('.title')).toHaveText('Products')
})

test('verify product count', async ({ page }) => {
    const products = page.locator('.inventory_item')
    await expect(products).toHaveCount(6)
})

test('verify shopping cart', async ({ page }) => {
    await expect(page.locator('.shopping_cart_link')).toBeVisible()
})