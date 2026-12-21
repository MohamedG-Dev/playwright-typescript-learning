/*
dependency install: npm install mysql2
Frontend url: http://localhost/opencart/upload/
Backend Admin url: http://localhost/opencart/upload/admin/index.php
admin/admin

DB Access URL: http://localhost/phpmyadmin


*/

import { expect, test } from '@playwright/test'
import { executeQuery } from '../utilities/dbClient'

test('Customer Registration and Database Validation', async ({ page, browser }) => {
    const timestamp = Date.now()
    const customer = {
        firstName: 'John',
        lastName: 'Cena',
        email: `john${timestamp}@gmail.com`,
        password: 'Password@123',
        telephone: '9876543210',
        status: 'Enabled'
    }
    //Step1: Front end registration
    await page.goto('http://localhost/opencart/upload/')
    await page.getByRole('link', { name: 'My Account', exact: true }).click()
    await page.getByRole('link', { name: 'Register' }).click()

    await page.getByPlaceholder('First Name').fill(customer.firstName)
    await page.getByPlaceholder('Last Name').fill(customer.lastName)
    await page.getByPlaceholder('E-Mail').fill(customer.email)
    await page.getByPlaceholder('Telephone').fill(customer.telephone)
    await page.getByPlaceholder('Password', { exact: true }).fill(customer.password)
    await page.getByPlaceholder('Password Confirm').fill(customer.password)
    await page.locator("input[name='agree']").check()
    await page.getByRole('button', { name: 'Continue' }).click()
    await expect(page.locator('#content h1')).toContainText('Your Account Has Been Created')
    console.log('Customer registered: ', customer)
    await page.close()

    //Step2: Backend admin login and customer search
    const adminPage = await browser.newPage()
    await adminPage.goto('http://localhost/opencart/upload/admin/index.php')
    await adminPage.getByPlaceholder('Username').fill('admin')
    await adminPage.getByPlaceholder('Password').fill('admin')
    await adminPage.getByRole('button', { name: /Login/, exact: true }).click()

    await expect(adminPage.locator('#content h1')).toContainText('Dashboard')

    await adminPage.getByRole('link', { name: 'Customers' }).click()
    await adminPage.getByRole('link', { name: 'Customers' }).nth(1).click()

    const row = adminPage.locator('table tbody tr', { hasText: customer.email })
    await expect(row).toHaveCount(1)
    await expect(row).toContainText(customer.firstName)
    await expect(row).toContainText(customer.lastName)
    await expect(row).toContainText(customer.email)
    await expect(row).toContainText(customer.status)

    //Step3: Database verification
    const sql = 'SELECT firstname,lastname,email,status,date_added FROM oc_customer WHERE email = ?';
    const dbResult = await executeQuery(sql, [customer.email] as any[])
    console.log('Database Result:', dbResult)
    expect(dbResult.length).toBe(1)
    expect(dbResult[0].firstname).toBe(customer.firstName)
    expect(dbResult[0].lastname).toBe(customer.lastName)
    expect(dbResult[0].email).toBe(customer.email)
    expect(dbResult[0].date_added).not.toBeNull()
    console.log('Database Validation successful for Customer: ', customer.email)
})