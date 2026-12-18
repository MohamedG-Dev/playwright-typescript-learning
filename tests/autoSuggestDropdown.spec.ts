import { test, expect, Locator } from '@playwright/test'

test('Auto Suggest dropdown', async ({ page }) => {
    await page.goto('https://www.flipkart.com/')
    const loginPopUpCloseButton = page.locator('span[role="button"]')
    if (await loginPopUpCloseButton.isVisible(), { setTimeout: 5000 }) {
        await loginPopUpCloseButton.click()
    }
    await page.getByRole('textbox', { name: 'Search for Products, Brands and More' }).fill('smart');
    //Get all the suggested options --> ctrl+shift+p --> emulate focused page
    const options: Locator = page.locator('ul li');
    await expect(options.first()).toBeVisible()
    const count: number = await options.count();
    console.log('Number of options displayed', count)
    //
    console.log(await options.nth(3).innerText({ timeout: 4000 }))
    //printing all the values of suggested options
    console.log('Printing all the options')
    for (let i = 0; i < count; i++) {
        //console.log(await options.nth(i).innerText())
        const option = await options.nth(i).textContent()
        if (option === 'smartphone') {
            await options.nth(i).click()
            console.log('clicked on options')
            break;
        }
    }
    await page.waitForTimeout(3000)

})

test('bootstrap hidden dropdown', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button', { name: 'Login' }).click()
    await page.getByText('PIM').click()
    await page.locator('form i').nth(2).click()
    const options: Locator = page.locator('div[role="listbox"] span');
    await expect(options.first()).toBeVisible()
    console.log(await options.allTextContents())
    await options.filter({ hasText: 'Software Engineer' }).click()
    await page.waitForTimeout(4000)
})

test('Assignment: Myntra.com search slippers - Dynamic Dropdown', async ({ page }) => {
    await page.goto('https://www.myntra.com/')
    await page.locator('.desktop-searchBar').pressSequentially('slippers')
    const dropdownList: Locator = page.locator("ul>li[class='desktop-suggestion null']")
    await expect(dropdownList.first()).toBeVisible({ timeout: 4000 })
    const count: number = await dropdownList.count()
    console.log(`total suggestions: ${count}`)
    console.log('Printing all suggested dropdonws')
    console.log(await dropdownList.allTextContents())
    console.log('click on - "Slippers Nike"')
    await dropdownList.filter({ hasText: "Slippers Nike" }).click()
})

test.describe('Orange HRM app - dropdown validation', () => {
    const appURL = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    const username = "Admin"
    const password = "admin123"
    test('1.Bootstrap dropdown', async ({ page }) => {
        await page.goto(appURL)
        await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

        const usernameField = page.getByPlaceholder('Username')
        const passwordField = page.getByPlaceholder('Password')
        await usernameField.fill(username)
        await expect(usernameField).toHaveValue('Admin')
        await passwordField.fill(password)
        await expect(passwordField).toHaveValue('admin123')
        await page.getByRole('button', { name: 'Login' }).click()
        await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()

        const linkPIM = page.getByRole('link', { name: 'PIM' })
        await expect(linkPIM).toBeVisible()
        await linkPIM.click()
        await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible()

        const jobTitleLocator = page.locator('.oxd-input-group').filter({ hasText: 'Job Title' })
            .locator('.oxd-select-wrapper')
        await jobTitleLocator.click()
        const listbox = page.getByRole('listbox')
        await expect(listbox).toBeVisible()
        const optionValue = 'Automaton Tester'
        await listbox.getByRole('option', { name: optionValue, exact: true }).click()
        await expect(jobTitleLocator).toContainText(optionValue)
    })
})

test('Automating Auto-Suggest Dropdown in Flipkart', async ({ page }) => {
    await page.goto('https://www.flipkart.com/')
    const closeButton = page.locator("span[role='button']")
    const loginPopupAppeared = await closeButton.waitFor({ state: 'visible', timeout: 4000 })
        .then(() => true).catch(() => false)
    if (loginPopupAppeared) {
        await closeButton.click()
    }
    const searchBox = page.getByRole('textbox', { name: 'Search for Products, Brands and More' })
    await expect(searchBox).toBeVisible({ timeout: 4000 });
    await searchBox.fill('smart')

    const dropdownOptions: Locator = page.locator('a[href*="as-searchtext="]')

    await expect(dropdownOptions.first()).toBeVisible({ timeout: 10000 })
    console.log('Total dropdown options', await dropdownOptions.count())
    const totalSuggestions = await dropdownOptions.count()
    console.log(`Total suggestions displayed ${totalSuggestions}`)
    if (await dropdownOptions.nth(4).isVisible()) {
        console.log(`5th suggestion available is: ${await dropdownOptions.nth(4).innerText()}`)
    }
    const alloptions = await dropdownOptions.allInnerTexts()
    alloptions.forEach((option, index) => console.log(`Suggestion ${index + 1} : ${option}`))
    const targetOption = dropdownOptions.filter({ hasText: 'smartphone' }).first()
    await targetOption.waitFor({ state: 'visible', timeout: 5000 })
    await expect(targetOption).toBeVisible()
    await targetOption.click()
    await expect(page).toHaveURL(/smartphone/, { timeout: 5000 })
    await expect(searchBox).toHaveValue('smartphone')
})