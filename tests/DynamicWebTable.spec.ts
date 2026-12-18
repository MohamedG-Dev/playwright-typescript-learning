import { expect, test, Locator } from "@playwright/test";
import fs from 'fs'
import path from 'path'

test.describe('Dynamic Table Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })
    test('Test Case - 1 : Chrome CPU Load Validation', async ({ page }) => {
        const table = page.locator('#taskTable')
        const tableRows = table.locator('tbody tr')
        await expect(tableRows.first()).toBeVisible()
        const chromeRow = tableRows.filter({ has: page.locator('td', { hasText: /^Chrome$/ }) })
        const cpuLoad = await chromeRow.locator('td').filter({ hasText: '%' }).innerText()
        const expectedCPULoad = await page.locator('strong.chrome-cpu').innerText()
        expect(cpuLoad).toEqual(expectedCPULoad)
    })
    test('Test Case 2 : Firefox Memory usage Validation', async ({ page }) => {
        const table = page.locator('#taskTable')
        const tableRows = table.locator('tbody tr')
        await expect(tableRows.first()).toBeVisible()
        const firfoxRow = tableRows.filter({ has: page.locator('td', { hasText: /^Firefox$/ }) })
        const memoryValue = await firfoxRow.locator('td').filter({ hasText: /MB$/ }).innerText()
        const firefoxMemory = await page.locator('strong.firefox-memory').innerText()
        expect(memoryValue).toEqual(firefoxMemory)
    })
    test('Test Case 3: Network speed of the Chrome process', async ({ page }) => {
        const table = page.locator('#taskTable')
        const tableRows = table.locator('tbody tr')
        await expect(tableRows.first()).toBeVisible()
        const chromeRow = tableRows.filter({ has: page.locator('td', { hasText: /Chrome/ }) })
        const networkSpeed = await chromeRow.locator('td', { hasText: 'Mbps' }).innerText()
        const chromeNetworkSpeed = await page.locator('strong.chrome-network').innerText()
        expect(networkSpeed).toEqual(chromeNetworkSpeed)
    })
    test('Test Case 4: Disk space of Firefox process', async ({ page }) => {
        const table = page.locator('#taskTable')
        const tableRows = table.locator('tbody tr')
        await expect(tableRows.first()).toBeVisible()
        const firefoxRow = tableRows.filter({ has: page.locator('td', { hasText: /Firefox/ }) })
        const diskspace = await firefoxRow.locator('td', { hasText: 'MB/s' }).innerText()
        const firefoxDiskSpace = await page.locator('strong.firefox-disk').innerText()
        expect(diskspace).toEqual(firefoxDiskSpace)
    })
})

test.describe('Pagination Validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')
        await expect(page.getByRole('heading', { name: /Zero configuration/ })).toBeVisible()
    })
    test('Extracting data from the pagination table', async ({ page }) => {
        const filePath = path.resolve(__dirname, '../testData/testdata.txt')
        //Clear the file from the path if already exists
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath)
        }
        const tableRows = page.locator('#example tbody tr')
        const nextButton = page.getByRole('link', { name: 'Next' })
        const allRows: string[][] = []
        let pageCount = 1;
        while (true) {
            await expect(tableRows.first()).toBeVisible()
            console.log(`Page Number: ${pageCount}`)
            for (const row of await tableRows.all()) {
                const cells = await row.locator('td').allInnerTexts()
                expect(cells.length).toBeGreaterThan(0)
                allRows.push(cells)
            }
            const isNextAvailable = await nextButton.isVisible() && await nextButton.isEnabled()
            if (!isNextAvailable) {
                console.log('Reached end of pagination')
                break;
            }
            const fileContent = allRows.map(row => row.join('||')).join('\n')
            fs.writeFileSync(filePath, fileContent)
            console.log(`Total rows extracted across ${pageCount} pages: ${allRows.length}`)
        }
    })
})
/*
What it is: tsconfig.json is the configuration file for the TypeScript compiler (tsc). 
    Its presence in a folder marks that folder as the root of a TypeScript project.

Purpose: It tells TypeScript which files belong to the project and how to
     compile and type-check them. Editors like VS Code also read it to decide what errors and IntelliSense to show.

Why we need it: Without it, TypeScript falls back to defaults that rarely fit a real 
    project. With it, the whole team compiles with the same settings, and the editor resolves types correctly (which is exactly what fixed your path error).

Key options in your file:
    target: which JavaScript version the output is compiled to (ES2020).
    module: the module system used in the output (commonjs means require/module.exports).
    esModuleInterop: lets you write import fs from 'fs' for CommonJS modules.
    skipLibCheck: skips type-checking of .d.ts files in node_modules, which speeds up builds and avoids third-party type conflicts.
    types: limits which @types/* packages are loaded globally (here, node).
    include: which files the project covers.

Other options you may be asked about are strict (turns on strict type-checking),
     outDir (where compiled JS goes), and exclude (files to ignore).

Playwright angle: Playwright runs .ts tests through its own built-in transpiler, 
    so tests run even without a tsconfig.json. It's still useful there because it gives proper type-checking and autocomplete in the editor, and Playwright reads it for settings like path aliases.

One-line answer for an interview: "tsconfig.json is the TypeScript project configuration file.
     It defines the compiler options and which files are included, so the compiler and the IDE handle the code consistently."
*/

test.describe('Assignment: Book Lowest Price Flight Successfully ', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://blazedemo.com/')
        await expect(page.getByRole('heading', { name: 'Welcome to the Simple Travel Agency!' })).toBeVisible()
    })
    test('Test Case: Book Lowest Price Flight Successfully ', async ({ page }) => {
        const departure = page.locator('select[name="fromPort"]')
        const destination = page.locator('select[name="toPort"]')
        const findFlights = page.getByRole('button', { name: 'Find Flights' })
        await expect(departure).toBeVisible()
        await expect(destination).toBeVisible()
        await departure.selectOption({ label: 'Boston' })
        await destination.selectOption({ label: 'London' })
        await expect(findFlights).toBeEnabled()
        await findFlights.click();
        const table = page.locator('.table')
        await expect(table).toBeVisible()
        const rows = await table.locator('tbody tr').all()
        console.log(`total number of rows are: ${rows.length}`)
        expect(rows.length).toBeGreaterThan(0)
        const prices: string[] = []
        for (const row of rows) {
            const priceCell = row.locator('td', { hasText: '$' })
            const price = await priceCell.innerText()
            prices.push(price)
        }
        console.log(`Prices of the flights are: ${prices}`)
        const lowestValue = prices.reduce((a, b) => {
            const previous = parseFloat(a.replace('$', ''))
            const current = parseFloat(b.replace('$', ''))
            return previous < current ? a : b
        })
        console.log(`The lowest price among all flights is: ${lowestValue}`)
        let chooseFlightButton;
        for (const row of rows) {
            const priceText = await row.locator('td', { hasText: '$' }).innerText()
            if (priceText == lowestValue) {
                chooseFlightButton = row.getByRole('button', { name: 'Choose This Flight' })
                break;
            }
        }
        await chooseFlightButton?.click()
        const nameField = page.getByPlaceholder('First Last')
        await expect(nameField).toBeVisible()
        await nameField.fill('John')
        const address = page.locator('#address')
        await expect(address, 'Address Field is not visible').toBeVisible()
        await address.fill('1403 American Beauty Ln ')
        const city = page.locator('#city')
        await expect(city, 'City Input field is not visible').toBeVisible()
        await city.fill('Columbus')
        const state = page.locator('#state')
        await expect(state, 'State Input field is not visible').toBeVisible()
        await state.fill('OH')
        const zipCode = page.getByRole('textbox', { name: 'Zip Code' })
        await expect(zipCode, 'zip code field is not visible in the field').toBeVisible()
        await zipCode.fill('43240')
        const cardType = page.locator('#cardType')
        await expect(cardType, 'Card Type dropdown is not visible').toBeVisible()
        await cardType.selectOption({ label: ' American Express' })
        const cardNumber = page.locator('#creditCardNumber')
        await expect(cardNumber, 'Card Number input field is not visible').toBeVisible()
        await cardNumber.fill('6789067345231267')
        const cardMonth = page.locator('#creditCardMonth')
        await expect(cardMonth, 'Card Month field is not visible').toBeVisible()
        await cardMonth.fill('10')
        const cardYear = page.locator('#creditCardYear')
        await expect(cardYear, 'Card Year field is not available').toBeVisible()
        await cardYear.fill('2024')
        const nameOnCard = page.locator('#nameOnCard')
        await expect(nameOnCard, 'Name on the card Field is not visible').toBeVisible()
        await nameOnCard.fill('John Canedy')
        const purchaseFlight = page.getByRole('button', { name: 'Purchase Flight' })
        await expect(purchaseFlight, 'purchase flight is not available').toBeEnabled()
        await purchaseFlight.click()
        await expect(page.getByRole('heading', { name: 'Thank you for your purchase today!' })).toBeVisible()

    })
})