import { expect, test, Locator } from '@playwright/test'

test('static web tale', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html?m=1')
    const table: Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();
    //1) count no of rows in the table
    const rows: Locator = table.locator("tr")
    console.log(await rows.count())
    await expect(rows).toHaveCount(7);
    expect(await rows.count()).toBe(7)
    //2) count number of columns or header
    const colsHeaders: Locator = rows.locator("th");
    console.log(await colsHeaders.count())
    await expect(colsHeaders).toHaveCount(4)
    //3) Read all the data from the 2nd row(index 2 means 3rd row including header)
    const secondRowCells: Locator = rows.nth(2).locator("td")
    const secondRowTexts: string[] = await secondRowCells.allInnerTexts();
    console.log(secondRowTexts)
    await expect(secondRowCells).toHaveText(['Learn Java', 'Mukesh', 'Java', '500'])
    console.log('Printing the second row data......')
    for (let data of secondRowTexts) {
        console.log(data)
    }
    //4) Read all data from table excluding header
    const rowLocators: Locator[] = await rows.all();
    for (let rowLocator of rowLocators.slice(1)) {//slice 1 - will skip header
        const currentRowData: string[] = await rowLocator.locator('td').allInnerTexts()
        console.log(currentRowData)
    }
    //5) print book names where author name is mukesh
    console.log('Printing books written by Mukesh')
    let mukeshBooks: string[] = [];
    for (let rowLocator of rowLocators.slice(1)) {
        const cells: string[] = await rowLocator.locator('td').allInnerTexts()
        const author = cells[1]
        const book = cells[0]
        if (author === 'Mukesh') {
            console.log(`${author} \t ${book}`)
            mukeshBooks.push(book)
        }
    }
    expect(mukeshBooks).toHaveLength(2);

    //6) calculate to total price of all books
    let totalPrice: number = 0
    for (let row of rowLocators.slice(1)) {
        const cells: string[] = await row.locator('td').allInnerTexts();
        const price: string = cells[3]
        totalPrice += parseInt(price);
    }
    console.log("totalPrice: ", totalPrice)
    expect(totalPrice).toBe(7100)
})

//Dynamic table handling and pagination
test('Verify Chrome CPU load in dynamic table', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dynamic-table')
    const tableBody: Locator = page.locator('table.table-striped tbody')
    await expect(tableBody).toBeVisible();
    const rows: Locator[] = await tableBody.locator('tr').all()
    const rowCount: number = rows.length
    console.log(`Total no of rows in the table is ${rowCount}`)
    expect(rowCount).toEqual(4);
    let cpuLoad = ''
    for (const row of rows) {
        const processName: string = await row.locator('td').nth(0).innerText()
        if (processName === 'Chrome') {
            // cpuLoad = await row.locator('td:has-text("%")').innerText()
            cpuLoad = await row.locator('td', { hasText: '%' }).innerText()
            console.log(`CPU load of Chrome is ${cpuLoad}`)
            break;
        }
    }
    const chromeCPU = await page.locator("p[id='chrome-cpu']").innerText()
    console.log(chromeCPU)
    expect(chromeCPU).toContain(cpuLoad)
})

test('Pagination - read data from all the table pages', async ({ page }) => {
    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')
    let hasmorePages: boolean = true;
    while (hasmorePages) {
        const rows = await page.locator('#example tbody tr').all();
        for (const row of rows) {
            console.log(await row.innerText());
        }
        const nextButton: Locator = page.locator('button[aria-label="Next"]')
        if (!await nextButton.isEnabled()) {
            hasmorePages = false;
        } else {
            await nextButton.click()
        }
    }
})

test('Filter rows and check the row count', async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html")
    const entriesPerPage: Locator = page.locator('select[class="dt-input"]')
    await entriesPerPage.selectOption({ label: '25' })
    const rows: Locator[] = await page.locator('#example tbody tr').all()
    console.log(rows.length)
    expect(rows.length).toBe(25)
})

test('Search for a specific data in the table', async ({ page }) => {
    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html")
    await page.locator("input[id='dt-search-0']").fill('Jena Gaines')
    const rows: Locator[] = await page.locator('#example tbody tr').all()
    if (rows.length >= 1) {
        for (const row of rows) {
            if ((await row.innerText()).includes('Jena Gaines')) {
                console.log('Record is found for Jena Gaines')
                break;
            }
        }
    } else {
        console.error('Searched text is not available in the table')
    }
})

//Assignment 1 - Lab 1: Handling Dynamic Web Tables
test('Assignment 1 - Scenario 1: CPU load of Chrome should match yellow label', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const rows: Locator[] = await page.locator('#taskTable tbody tr').all();
    for (const row of rows) {
        const processName: string = await row.locator('td').nth(0).innerText()
        if (processName === 'Chrome') {
            const cpuLoad: string = await row.locator('td', { hasText: '%' }).innerText()
            const expectedCPULoad: string = await page.locator("strong.chrome-cpu").innerText();
            expect(cpuLoad).toBe(expectedCPULoad)
            break;
        }
    }
})

test('Assignment 1 - Scenario 2:Memory usage of Firefox should match blue label', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const rows: Locator[] = await page.locator('#taskTable tbody tr').all();
    for (const row of rows) {
        const processName: string = await row.locator('td').nth(0).innerText()
        if (processName === 'Firefox') {
            const memoryUsage = await row.locator('td', { hasText: /MB$/ }).innerText()
            const expectedMemoryUsage = await page.locator('strong.firefox-memory').innerText()
            expect(memoryUsage).toBe(expectedMemoryUsage)
            break;
        }
    }
})

test('Assignment 1 - Scenario 3:Network speed of Chrome should match orange label', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const rows: Locator[] = await page.locator('#taskTable tbody tr').all();
    for (const row of rows) {
        const processName: string = await row.locator('td').nth(0).innerText();
        if (processName === 'Chrome') {
            const networkSpeed: string = await row.locator('td', { hasText: 'Mbps' }).innerText();
            const expectedNetworkSpeed = await page.locator('strong.chrome-network').innerText()
            expect(networkSpeed).toBe(expectedNetworkSpeed)
        }
    }
})

test('Assignment 1 - Scenario 4:Disk space of Firefox should match violet label', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const rows: Locator[] = await page.locator('#taskTable tbody tr').all();
    for (const row of rows) {
        const processName: string = await row.locator('td').nth(0).innerText();
        if (processName === 'Firefox') {
            const diskSpace: string = await row.locator('td', { hasText: 'MB/s' }).innerText();
            const expectedDiskSpace = await page.locator('strong.firefox-disk').innerText();
            expect(diskSpace).toBe(expectedDiskSpace)
        }
    }
})

//Assignment 2 - Pagination table read all the data from the table of all the pages and click on checkboxes of each row
test('Assignment 2 - Pagination table - Read all data of all pages and click on all checkboxes',
    async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/')
        const pages: Locator[] = await page.locator('ul#pagination li').all()
        for (let i = 0; i < pages.length; i++) {
            await pages[i].click();
            const rows: Locator[] = await page.locator('#productTable tbody tr').all()
            for (const row of rows) {
                const id: string = await row.locator('td').nth(0).innerText()
                const name: string = await row.locator('td').nth(1).innerText()
                const price: string = await row.locator('td').nth(2).innerText()
                await row.locator('td').nth(3).locator("input[type='checkbox']").click()
                console.log(`${id} -- ${name} -- ${price}`)
            }
        }
    }
)

//Assignment 3 - BlazeDemo - Flight Booking Automation
test('Assignment 3 - BlazeDemo - Flight Booking Automation', async ({ page }) => {
    await page.goto('https://blazedemo.com/')
    await page.locator("select[name='fromPort']").selectOption({ label: 'Boston' })
    await page.locator("select[name='toPort']").selectOption({ label: 'London' })
    await page.getByRole('button', { name: 'Find Flights' }).click()
    await expect(page.locator("table.table tbody tr").nth(0)).toBeVisible()
    const rows: Locator[] = await page.locator("table.table tbody tr").all()
    //expect(rows).toBeGreaterThan(0)
    let prices: string[] = []
    for (const row of rows) {
        const priceText: string = await row.locator('td', { hasText: '$' }).innerText();
        prices.push(priceText)
    }
    console.log("Price Array====>", prices)
    const sortedPrices = [...prices].sort()
    console.log(sortedPrices)
    const miniumPrice: string = sortedPrices[0]
    expect(miniumPrice).toBeDefined()
    for (const row of rows) {
        const priceText: string = await row.locator('td', { hasText: '$' }).innerText();
        if (priceText === miniumPrice) {
            await row.locator('td').getByRole('button', { name: 'Choose This Flight' }).click()
            break;
        }
    }
    await page.getByLabel('Name', { exact: true }).fill('John')
    await page.getByLabel('Address').fill('1403 American Beauty Ln')
    await page.getByLabel('City').fill('Columbus')
    await page.getByLabel('State').fill('OH')
    await page.getByLabel('Zip Code').fill('43240')
    await page.locator('select#cardType').selectOption({ label: 'American Express' })
    await page.locator('#creditCardNumber').fill('6789 0673 4523 1267')
    await page.locator('#creditCardMonth').clear()
    await page.locator('#creditCardMonth').fill('10')
    await page.locator('#creditCardYear').clear()
    await page.locator('#creditCardYear').fill('2024')
    await page.locator('#nameOnCard').fill('John Kennedy')
    await page.getByRole('button', { name: 'Purchase Flight' }).click()
    const confirmationMessage: string = await page.locator('div.container h1').innerText()
    expect(confirmationMessage).toContain('Thank you for your purchase')
})

test.describe('Static Web Table Validations', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })
    test('static table - functional validation', async ({ page }) => {
        //1. Count number of rows in the table → Expected: 4 
        //2. Count number of columns in the table → Expected: 5
        const card = page.locator('div.card', { has: page.getByRole('heading', { name: /Static Web Table/i }) })
        const table = card.getByRole('table')
        const tableHeader = table.locator('th');
        const columns = await tableHeader.allInnerTexts();
        console.log(columns);
        const tableRows = table.locator('tbody tr')
        await expect(tableHeader).toHaveCount(5)
        await expect(tableRows).toHaveCount(4)
        //3.Read all data from 2nd row (index 2 → 3rd row including header) → Expected: Keyboard | 
        //Electronics | $79 | 0 | Out of Stock 
        const secondRowData = await tableRows.nth(2).locator('td').allInnerTexts()
        expect(secondRowData).toEqual(['Keyboard', 'Electronics', '$79', '0', 'Out of Stock'])
        //4.Read all data from the table (excluding header) → Expected: 4 rows of product data 
        const tableData: string[][] = []
        for (const row of await tableRows.all()) {
            const currentRowData = await row.locator('td').allInnerTexts()
            tableData.push(currentRowData)
        }
        console.table(tableData)
        //5. Print all product names → Expected: Laptop, Mouse, Keyboard, Monitor 
        const productNameColIndex = columns.findIndex(value => value === 'Product Name')
        expect(productNameColIndex, 'Product Name column not found in the table').not.toBe(-1)
        const productNames: string[] = tableData.map(row => row[productNameColIndex])
        expect(productNames).toEqual(['Laptop', 'Mouse', 'Keyboard', 'Monitor'])
        //6. Print products where Stock = 0 → Expected: Keyboard 
        const stockColumnIndex = columns.findIndex(value => value === 'Stock')
        const rowIndex = tableData.findIndex(row => row[stockColumnIndex] === '0')
        expect(rowIndex, 'No product found with 0 stock').not.toBe(-1)
        expect(tableData[rowIndex][productNameColIndex]).toEqual('Keyboard')
        const outOfStockProducts = tableData.filter(row => row[stockColumnIndex] === '0')
            .map(row => row[productNameColIndex])
        expect(outOfStockProducts).toEqual(['Keyboard'])
        //7. Print products where Status = "In Stock" → Expected: Laptop, Mouse, Monitor
        const statusColumnIndex = columns.findIndex(value => value === 'Status')
        const inStockProducts = tableData.filter(row => row[statusColumnIndex] === 'In Stock')
            .map(row => row[productNameColIndex])
        expect(inStockProducts).toEqual(['Laptop', 'Mouse', 'Monitor'])
        //8. Count number of products "In Stock" → Expected: 3 
        expect(inStockProducts).toHaveLength(3)
        //9. Count number of products "Out of Stock" → Expected: 1 
        expect(outOfStockProducts).toHaveLength(1)
        //10. Get price of a specific product (e.g., Mouse) → Expected: $29 
        const priceColumnIndex = columns.findIndex(value => value === 'Price')
        const mousePrice = tableData.find(row => row[productNameColIndex] === 'Mouse')
            ?.[priceColumnIndex]
        expect(mousePrice).toEqual('$29')
        //11.Calculate total price of all products → Expected: 999 + 29 + 79 + 349 = 1456 
        const sum = tableData.map(row => parseFloat(row[priceColumnIndex].replace('$', '')))
            .reduce((total, price) => total + price, 0)
        expect(sum).toEqual(1456)
        //12. Find product with highest price → Expected: Laptop ($999) 
        const highestPricedRow: string[] = tableData.reduce((highest, current) => {
            const currentPrice = parseFloat(current[priceColumnIndex].replace('$', ''))
            const highestPrice = parseFloat(highest[priceColumnIndex].replace('$', ''))
            return currentPrice > highestPrice ? current : highest
        })
        const highestPricedProduct = `${highestPricedRow[productNameColIndex]} (${highestPricedRow[priceColumnIndex]})`
        console.log(`Product with highest price is: ${highestPricedProduct}`)
        expect(highestPricedProduct).toEqual('Laptop ($999)')
        //13. Find product with lowest price → Expected: Mouse ($29)
        const lowestPricedRow: string[] = tableData.reduce((lowest, current) => {
            const currentPrice = parseFloat(current[priceColumnIndex].replace('$', ''))
            const lowestPrice = parseFloat(lowest[priceColumnIndex].replace('$', ''))
            return currentPrice < lowestPrice ? current : lowest
        })
        const lowestPriceProduct = `${lowestPricedRow[productNameColIndex]} (${lowestPricedRow[priceColumnIndex]})`
        expect(lowestPriceProduct).toEqual('Mouse ($29)')
        //14. Print products with price greater than $100 → Expected: Laptop, Monitor
        const productsGreaterThan100: string[] = tableData.filter(row =>
            parseFloat(row[priceColumnIndex].replace('$', '')) > 100)
            .map(row => row[productNameColIndex])
        expect(productsGreaterThan100).toEqual(['Laptop', 'Monitor'])
    })
})

test.describe('Validate Web Table with CRUD Operations', () => {
    test('CRUD operation validation', async ({ page }) => {
        //1. Open the CRUD Web Table page. 
        await page.goto('https://sdetqa.vercel.app/autoplay')
        const tableHeading = page.getByRole('heading', { name: 'Web Table with CRUD' })
        await expect(tableHeading).toBeVisible()
        //2. Verify the CRUD table is displayed. 
        const table = page.locator('#dynamicTable')
        await expect(table).toBeVisible()
        const tableHeaders = table.locator('thead th')
        const columns: string[] = await tableHeaders.allInnerTexts()
        expect(columns).toEqual(['#', 'Name', 'Role', 'Action'])
        //3. Verify the input fields and buttons
        const nameInputField = page.getByPlaceholder('Name')
        const roleInputFiled = page.getByPlaceholder('Role')
        const addButton = page.getByRole('button', { name: /Add/ })
        const dynamicButton = page.getByRole('button', { name: /Dynamic/ })
        const searchInputFiled = page.getByPlaceholder('Search table...')
        await expect(nameInputField).toBeVisible()
        await expect(nameInputField).toBeEditable()
        await expect(roleInputFiled).toBeVisible()
        await expect(roleInputFiled).toBeEditable()
        await expect(addButton).toBeVisible()
        await expect(addButton).toBeEnabled()
        await expect(dynamicButton).toBeVisible()
        await expect(dynamicButton).toBeEnabled()
        await expect(searchInputFiled).toBeVisible()
        await expect(searchInputFiled).toBeEditable()
        //4. Verify the default table data.
        const defaultTableData: string[][] = []
        const tableRows = page.locator('#tableBody tr')
        for (const row of await tableRows.all()) {
            const currentRowData = await row.locator('td').allInnerTexts();
            defaultTableData.push(currentRowData)
        }
        console.table(defaultTableData)
        const nameColumnIndex = columns.findIndex(value => value === 'Name')
        const namesArray = defaultTableData.map(row => row[nameColumnIndex])
        expect(namesArray).toContain('Alice')
        expect(namesArray).toContain('Bob')
        //5. Enter Sam Tester as Name and QA Lead as Role. Click Add. 
        await nameInputField.fill('Sam Tester')
        await roleInputFiled.fill('QA Lead')
        await addButton.click()
        await expect.poll(async () => {
            return await tableRows.locator('td', { hasText: 'Sam Tester' }).isVisible()
        }, {
            timeout: 10000,
            message: 'New Record with "Sam Tester" is not displaying in the table'
        }).toBe(true)
        //6. Verify the total number of rows.
        await expect(tableRows).toHaveCount(3)
        //7. Search for Alice in the search box.
        const AliceRecord = tableRows.locator('td', { hasText: 'Alice' })
        const BobRow = tableRows.filter({hasText:'Bob'})
        await searchInputFiled.fill('Alice')
        await expect(searchInputFiled).toHaveValue('Alice')
        await expect(AliceRecord).toBeVisible()
        await expect(BobRow).toBeHidden()
        await expect(page.locator("#tableBody tr:visible")).toHaveCount(1)
        //8. Clear the search box. 
        await searchInputFiled.clear()
        await expect(page.locator("#tableBody tr:visible")).toHaveCount(3)
        await expect(AliceRecord).toBeVisible()
        await expect(BobRow).toBeVisible()
        //9. Delete the Bob record by clicking Delete and accept the confirmation dialog.
        page.once('dialog', dialog => dialog.accept())
        await BobRow.getByRole('button', { name: /Delete/ }).click()
        await expect(AliceRecord).toBeVisible()
        await expect(BobRow).not.toBeVisible()
        await expect(page.locator("#tableBody tr:visible")).toHaveCount(2)
        //10. Click the + Dynamic button. 
        await dynamicButton.click()
        await expect(dynamicButton).toBeEnabled()
        await expect(tableRows.locator('td', { hasText: "New" })).toBeVisible()
        await expect(tableRows.locator('td', { hasText: 'Dev' })).toBeVisible()
        await expect(page.locator("#tableBody tr:visible")).toHaveCount(3)
    })
})