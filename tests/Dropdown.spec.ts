import { test, expect, Locator } from '@playwright/test'

test('Single Select Dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const countryDropdown: Locator = page.locator('#country');
    await countryDropdown.selectOption('India');//visible Text
    await countryDropdown.selectOption({ value: 'uk' })//by using value attribute
    await countryDropdown.selectOption({ label: "Germany" })//by using label
    await countryDropdown.selectOption({ index: 4 })//by using index
    //check numer of options in hte dropdown
    const dropdownOptions: Locator = page.locator('#country option');
    await expect(dropdownOptions).toHaveCount(10)
    //check an option present in the dropdown
    const options: string[] = (await dropdownOptions.allTextContents()).map(text => text.trim());
    console.log(options)
    expect(options).toContain('Japan')
    //printing options from the dropdown
    options.forEach(option => console.log(option))
})

test('Multi Select Dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const multipDropdown: Locator = page.locator('#colors')
    await multipDropdown.selectOption(['Red', 'Blue', 'Green'])//using visible text
    await multipDropdown.selectOption(['red', 'white', 'green'])//using value attribute
    await multipDropdown.selectOption([{ label: 'Green' }, { label: 'Yellow' }, { label: 'White' }, { label: 'Red' }])//using labe
    await multipDropdown.selectOption([{ index: 0 }, { index: 3 }, { index: 5 }])
    //check the number of options in the dropdown(count)
    const dropdownOptions: Locator = page.locator('#colors option')
    await expect(dropdownOptions).toHaveCount(7)
    //check if dropdown contains 'Green'
    const optionsText: string[] = (await dropdownOptions.allTextContents()).map(text => text.trim())
    console.log(optionsText)
    expect(optionsText).toContain('Green')
    //print the options from the dropdown
    optionsText.forEach(option => console.log(option))
})

test('Validate the dropdown is in sorted or not', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    //below dropdown will fail the sorting validation
    //const dropdownOptions:Locator=page.locator('#colors option')
    //this dropdown passed the sorting validation
    const dropdownOptions: Locator = page.locator('#animals option')
    const options: string[] = (await dropdownOptions.allTextContents()).map(option => option.trim())
    const originalArray: string[] = [...options];
    console.log('Original List: ', originalArray)
    const sortedArray: string[] = [...options].sort()
    //sort() -> this method is mutable
    console.log('Sorted List: ', sortedArray)
    expect(originalArray).toEqual(sortedArray);
})

test('Verify dropdown contains duplicates', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    //below dropdown will have duplciates and fails the test case
    //const dropdownOptions:Locator=page.locator('#colors option')
    //this dropdown doesn't have duplicates and passes the test case
    const dropdownOptions: Locator = page.locator('#animals option')
    const optionsText: string[] = (await dropdownOptions.allTextContents()).map(text => text.trim())
    const uniqueArray = new Set<string>();//set - duplicates not allowed
    const duplicateArray: string[] = [];//array - can allow duplicates
    for (let option of optionsText) {
        if (uniqueArray.has(option)) {
            duplicateArray.push(option)
        } else {
            uniqueArray.add(option)
        }
    }
    console.log('Duplicates array is:', duplicateArray)
    expect(duplicateArray.length).toBe(0)
})

test('Dropdown Assignment 1', async ({ page }) => {
    //1. Navigate to the Webpage: 
    await page.goto('https://www.bstackdemo.com/')
    /*2. Interact with the "Order by" Dropdown: 
          o Locate the "Order by" dropdown element.  
          o Verify the dropdown is displayed and enabled. 
          o Select the option "Lowest to highest" from the dropdown. 
    */
    const orderBy: Locator = page.locator('div.sort select')
    await expect(orderBy).toBeVisible()
    await expect(orderBy).toBeEnabled()
    await orderBy.selectOption({ value: 'lowestprice' })
    // Wait for sorting to reflect
    await page.waitForTimeout(3000);
    /*
     3. Retrieve and Print Product Information: 
         o Retrieve the list of product price elements. 
         o Retrieve the list of product name elements. 
         o Verify Product names and their prices count are equal. 
         o Print each product name along with its corresponding price in the console. 
    */
    const productName: Locator = page.locator('p.shelf-item__title')
    const productPrice: Locator = page.locator('div.val')
    const productNames: string[] = await productName.allTextContents()
    const productPrices: string[] = await productPrice.allTextContents()
    const productNamesLength: number = await productName.count();
    const productPriceLength: number = await productPrice.count();
    console.log(`names length: ${productNamesLength}\nprices length: ${productPriceLength}`)
    expect(productNamesLength).toEqual(productPriceLength)
    for (let i = 0; i < productNamesLength; i++) {
        console.log(`${productNames[i]} -- ${productPrices[i]}`)
    }
    /*
        4. Identify and Print the Lowest Priced Product: 
            o Access the first element of the product prices list and the first element of the 
            product names list. 
            o Print the lowest priced product name and its price in the console. 
    */
    console.log(`Lowest priced product name: ${productNames[0]} and it's price is: ${productPrices[0]}`)
    /*
        5. Identify and Print the Highest Priced Product: 
            o Access the last element of the product prices list and the last element of the 
                product names list. 
            o Print the highest priced product name and its price in the console.
    */
    console.log(`Highest priced product name: ${productNames[productNamesLength - 1]} and it's price is: ${productPrices[productPriceLength - 1]}`)
})


test.describe('Dropdowns Validation', () => {
    const applURL = "https://sdetqa.vercel.app/autoplay";
    test.beforeEach(async ({ page }) => {
        await page.goto(applURL);
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })
    test('1. Single Select DropDown', async ({ page }) => {
        const countrySelect = page.locator('#country')
        await expect(countrySelect).toBeVisible()
        const selectedOption = countrySelect.locator('option:checked');
        //Default Selection should be India
        await expect(countrySelect).toHaveValue('india')
        await expect(selectedOption).toHaveText('India')
        //3 ways to select the dropdown
        //1- using label
        //2- using attribute (if it is available in the dom)
        //3- using index
        await countrySelect.selectOption({ label: 'USA' });
        await expect(countrySelect).toHaveValue('usa')
        await expect(selectedOption).toHaveText('USA')
        await countrySelect.selectOption('Germany')
        await expect(countrySelect).toHaveValue('germany')
        await expect(selectedOption).toHaveText('Germany')

        //using attribute value
        await countrySelect.selectOption({ value: 'uk' })
        await expect(countrySelect).toHaveValue('uk')
        //using index value
        await countrySelect.selectOption({ index: 4 })
        await expect(selectedOption).toHaveText('France')

        //select by combination of value and label
        await countrySelect.selectOption({ label: 'India', value: 'india' })
        await expect(countrySelect).toHaveValue('india')
        await expect(selectedOption).toHaveText('India')

        //Validate dropdown options count
        const options = countrySelect.locator('option')
        await expect(options).toHaveCount(5)
        expect(await options.count()).toEqual(5)

        //Get all options and check it should have Germany
        const countries: string[] = await options.allTextContents()
        expect(countries).toContain('Germany')

        //print down all options in the console
        console.log(countries)
    })

    test('2. Multi Select Dropdown (Colors)', async ({ page }) => {
        const colors = page.locator('#colors')
        await expect(colors).toBeVisible()
        //default value and it should be blue
        await expect(colors).toHaveValue('blue')
        //Select multiple options using labels (Red, Green, Yellow) 
        await colors.selectOption([{ label: 'Red' }, { label: 'Green' }, { label: 'Yellow' }])
        //Select multiple options using value attribute
        await colors.selectOption([{ value: 'blue' }, { value: 'red' }, { value: 'yellow' }])
        //Select multiple options using index
        await colors.selectOption([{ index: 1 }, { index: 2 }, { index: 3 }])
        await expect(colors).toHaveValues(['blue', 'green', 'yellow'])
    })

    test('3. Sorted Dropdown Validation', async ({ page }) => {
        const fruitList = page.locator('#sorted option')
        const originalArray = await fruitList.allInnerTexts()
        console.log('Default Fruits List:', originalArray)
        //sort an array
        const sortedList = [...originalArray].sort()
        console.log('Sorted fruit list: ', sortedList)
        //compare original array and sorted list
        expect(originalArray).toEqual(sortedList)
    })
})

test.describe('Lab: Verify Product Sorting and Information Retrieval', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.bstackdemo.com/')
        await expect(page.getByText('Sign In')).toBeVisible()
        await expect(page).toHaveTitle('StackDemo')
    })
    test('Verify product sorting and information', async ({ page }) => {
        //Interact with the "Order by" Dropdown 
        const orderBy = page.locator('.sort select')
        await expect(orderBy).toBeVisible()
        await expect(orderBy).toBeEnabled()
        await orderBy.selectOption({ label: 'Lowest to highest' })
        const price = page.locator('.shelf-item__price .val')
        await expect.poll(async () => {
            const pricesText = await price.allInnerTexts()
            const prices = pricesText.map(text => parseFloat(text.replace(/[^0-9.]/g, '')))
            const sorted = [...prices].sort((a, b) => a - b)
            return JSON.stringify(prices) === JSON.stringify(sorted)
        }, {
            timeout: 10000,
            message: 'Prices are not sorted in Low to High within the timeout'
        }).toBe(true)
        //Retrieve and Print Product Information
        const pricesText = (await price.allInnerTexts())
            .map(text => parseFloat(text.replace(/[^0-9.]/g, '')))
        const productNames = await page.locator('.shelf-item__title').allInnerTexts();
        expect(productNames.length).toEqual(pricesText.length)
        const productInfo = productNames.map((name, index) => ({ name, price: pricesText[index] }))
        console.table(productInfo)
        //Identify and Print the Lowest Priced Product 
        console.log(`first product name: ${productInfo[0].name}`)
        console.log(`first product price: ${productInfo[0].price}`)
        //Identify and Print the Highest Priced Product 
        console.log(`last product name: ${productInfo[productInfo.length - 1].name}`)
        console.log(`last product price: ${productInfo[productInfo.length - 1].price}`)


    })
})