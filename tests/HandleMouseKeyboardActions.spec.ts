import { test, expect, Locator, Page } from '@playwright/test'

test.describe('Handling Mouse Actions', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('1.Toggle button changes state when clicked', async ({ page }) => {
        const toggleButton = page.locator('#toggleBtn')
        const originaltext = await toggleButton.innerText()
        console.log('Button name', originaltext)
        await toggleButton.dblclick()
        await expect(toggleButton, 'toggle button name is not changed from Start to Stop')
            .toContainText('Stop', { timeout: 10000 })
        const changedText = await toggleButton.innerText()
        console.log('Button name', changedText)
        expect(changedText).not.toBe(originaltext)
    })

    test('2.Right Click or Context click', async ({ page }) => {
        const rightClickButton = page.locator('#rightClickBtn')
        await rightClickButton.click({ button: 'right' })
        const allOptions = page.locator('#customContextMenu button')
        await expect(allOptions, 'Right Click options are not displayed').not.toHaveCount(0, { timeout: 10000 })
        expect(await allOptions.allInnerTexts()).toEqual(['Edit', 'Cut', 'Copy', 'Paste', 'Delete', 'Quit'])
        page.once('dialog', dialog => {
            expect(dialog.message()).toContain('Quit')
            dialog.accept()
        })
        await allOptions.filter({ hasText: /Quit/ }).click()
    })

    test('3.Mouse Hover and Tooltip', async ({ page }) => {
        const hoverButton = page.locator('span:has-text("Hover me")')
        await hoverButton.hover()
        await expect(hoverButton).toBeVisible()
        expect(await hoverButton.getAttribute('title')).toBe('This is a tooltip')
    })

    test('4.Double-click button triggers the expected action', async ({ page }) => {
        page.once('dialog', dialog => {
            expect(dialog.message()).toContain('Double clicked')
            dialog.accept()
        })
        await page.getByRole('button', { name: 'Double click' }).click()
    })

    test('5.Copy Text button transfers value from field1 to field2', async ({ page }) => {
        const field1 = page.locator('#field1')
        const field2 = page.locator('#field2')
        const copyTextButton = page.getByRole('button', { name: 'Copy Text', exact: true })

        await field1.fill('Hello Thomas')
        await copyTextButton.dblclick()
        await expect(field2, 'field1 does not have the same value as field2')
            .toHaveValue('Hello Thomas', { timeout: 10000 })
        await expect(field2).toHaveValue(await field1.inputValue())
    })

    test('6.Drag and Drop the draggable element into drop zone', async ({ page }) => {
        const drag = page.getByText('Drag me', { exact: true })
        const drop = page.getByText('Drop zone', { exact: true })
        page.once('dialog', dialog => {
            expect(dialog.message()).toContain('Dropped!');
            dialog.accept();
        })
        await drag.dragTo(drop)
    })

    test('7.Range Slider', async ({ page }) => {
        const slider = page.locator('#priceSlider')
        const sliderValue = page.locator('#sliderVal')
        await slider.focus()
        await page.keyboard.press('Home')//slider goes to initial point
        await expect(sliderValue).toHaveText('0')
        //move the slider to reach 74
        for (let i = 0; i < 74; i++) {
            await page.keyboard.press('ArrowRight')
        }
        await expect(sliderValue).toHaveText('74')
        await page.keyboard.press('End')
        await expect(sliderValue).toHaveText('100')
        await slider.fill('55')
        await expect(sliderValue).toHaveText('55')
    })

})

test('Lab Assignment – Drag and Drop', async ({ page }) => {
    await page.goto('https://demo.guru99.com/test/drag_drop.html')
    const closebtn = page.locator('.cb-close')
    const popupAppeared = await closebtn.waitFor({ state: 'visible', timeout: 5000 })
        .then(() => true).catch(() => false)
    if (popupAppeared) {
        await closebtn.click()
    }
    const bank = page.locator('li#credit2', { hasText: 'BANK' })
    const sales = page.locator('li#credit1', { hasText: 'SALES' })
    const debitAccount = page.locator('ol#bank')
    const creditAccount = page.locator('ol#loan')
    const debitAmount = page.locator('ol#amt7')
    const creditAmount = page.locator('ol#amt8')
    const fiveK = page.locator('li#fourth', { hasText: '5000' }).nth(0)
    const fiveK1 = page.locator('li#fourth', { hasText: '5000' }).nth(1)
    await bank.dragTo(debitAccount)
    await fiveK.dragTo(debitAmount)
    await sales.dragTo(creditAccount)
    await fiveK1.dragTo(creditAmount)
    await expect(page.getByText('Perfect!')).toBeVisible()
})

test('Lab: Automate a Price Range Slider', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page.getByText('AutoPlay')).toBeVisible()
    await expect(page.getByText('Price range:')).toBeVisible()
    const priceRangeTextBox = page.locator('#amount')
    const minSlider = page.locator('#slider-range span').first()
    const maxSlider = page.locator('#slider-range span').last()
    await minSlider.focus()
    await page.keyboard.press('Home')
    await maxSlider.focus()
    await page.keyboard.press('End')
    const priceRangeText = (await priceRangeTextBox.inputValue()).trim()
    expect(priceRangeText).toContain('$0 - $500')
    const minPrice = priceRangeText.split('-')[0]
    await minSlider.focus()
    for (let i = 0; i < 100; i++) {
        await page.keyboard.press('ArrowRight')
    }
    const updatedMinValue = (await priceRangeTextBox.inputValue()).trim().split('-')[0].trim()
    expect(updatedMinValue).toEqual('$100')
    expect(updatedMinValue).not.toBe(minPrice)
    await maxSlider.focus()
    const maxValue = (await priceRangeTextBox.inputValue()).trim().split('-')[1].trim()
    for (let i = 500 - 1; i >= 300; i--) {
        await page.keyboard.press('ArrowLeft')
    }
    const updatedMaxValue = (await priceRangeTextBox.inputValue()).trim().split('-')[1].trim()
    expect(updatedMaxValue).not.toBe(maxValue)
    expect(updatedMaxValue).toEqual('$300')
    await expect(priceRangeTextBox).toHaveValue('$100 - $300')
    //Bonus challenge
    test.setTimeout(30000)
    await piceRangeSlider(page, minSlider, maxSlider, priceRangeTextBox, '$100 - $300')
    await piceRangeSlider(page, minSlider, maxSlider, priceRangeTextBox, '$50 - $450')
    await piceRangeSlider(page, minSlider, maxSlider, priceRangeTextBox, '$150 - $350')
})

async function piceRangeSlider(page: Page, minSlider: Locator, maxSlider: Locator, priceRangeTextBox: Locator, priceRange: string) {
    const [minRange, maxRange] = priceRange.split('-')
    console.log(`${minRange}--${maxRange}`)
    await minSlider.focus()
    await page.keyboard.press('Home')
    await maxSlider.focus()
    await page.keyboard.press('End')
    const maxRangeValue = parseInt((await priceRangeTextBox.inputValue()).split('-')[1].replace('$', ''))
    await minSlider.focus()
    const minVal = parseInt(minRange.replace('$', ''))
    const maxVal = parseInt(maxRange.replace('$', ''))
    for (let i = 0; i < minVal; i++) {
        await page.keyboard.press('ArrowRight')
        console.log(`Key Press#: ${i} --> ${(await priceRangeTextBox.inputValue()).split('-')[0]}`)
    }
    await maxSlider.focus()
    let count = 0;
    for (let i = maxRangeValue; i > maxVal; i--) {
        await page.keyboard.press('ArrowLeft')
        console.log(`Key Press#: ${count++} --> ${(await priceRangeTextBox.inputValue()).split('-')[1]}`)
    }
    await expect(priceRangeTextBox).toHaveValue(priceRange)

}

test('Keyboard Actions', async ({ page }) => {
    await page.goto('https://gotranscript.com/text-compare')
    const textArea1 = page.locator('textarea[name="text1"]')
    await textArea1.focus()
    //await textArea1.fill('Keyboard actions demo') //existing method to enter value in the field
    await page.keyboard.insertText('Keyboard actions demo')
    await page.keyboard.type('adding additional text')
    await page.keyboard.down('Control')
    await page.keyboard.press('A')
    await page.keyboard.up('Control')
    //copy the text from the input field1
    await page.keyboard.press('Control+C')
    await page.keyboard.press('Tab')
    //paste the copied text to field2
    await page.keyboard.press('Control+V')
    await expect(page.locator('textarea[name="text2"]'))
        .toHaveValue(await textArea1.inputValue())
})

test('Lab(Improved version): Automate a Price Range Slider', async ({ page }) => {
    test.setTimeout(60000)
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page.getByText('Price range:')).toBeVisible()
    await setPriceRange(page, 100, 300)
    //Bonus Challenge
    await setPriceRange(page, 50, 450)
    await setPriceRange(page, 150, 350)
})

async function setPriceRange(page: Page, min: number, max: number) {
    // An impossible range should fail early with a clear message instead of looping
    if (min >= max) throw new Error(`Invalid range: min ($${min}) must be below max ($${max})`)
    const box = page.locator('#amount')
    const handles = page.locator('#slider-range .ui-slider-handle')
    const minSlider = handles.nth(0)
    const maxSlider = handles.nth(1)
    await minSlider.focus()
    await page.keyboard.press('Home')
    await maxSlider.focus()
    await page.keyboard.press('End')
    await expect(box).toHaveValue('$0 - $500')
    await minSlider.focus()
    const minPresses = await moveUntil(page, box, 'ArrowRight', 0, min)
    await maxSlider.focus()
    const maxPresses = await moveUntil(page, box, 'ArrowLeft', 1, max)
    console.log(`$${min} - $${max}: min took ${minPresses} and max took ${maxPresses}`)
    await expect(box).toHaveValue(`$${min} - $${max}`)
}

// Moves one handle with the given key until the textbox shows the target value.
// partIndex: 0 = min price, 1 = max price. Returns the number of key presses used.
async function moveUntil(page: Page, priceBox: Locator, key: string, partIndex: number, targetNumber: number) {
    let presses = 0;
    const current = async () => parseInt((await priceBox.inputValue()).split('-')[partIndex].replace('$', '').trim())
    // Read once before the loop: if the handle is already at the target, no key is pressed
    let value = await current()
    while (value !== targetNumber) {
        await page.keyboard.press(key)

        presses++
        // One read per press, reused for both the log and the next loop check
        value = await current()
        console.log(`Key Press#: ${presses} --> $${value}`)
        if (presses > 500) throw new Error(`slider never reached $${targetNumber}`)//safety guard
    }
    return presses;
}
