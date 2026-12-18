import { expect, test, Locator } from '@playwright/test'

test('Text Input Actions', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const name: Locator = page.locator('#name')
    await expect(name).toBeEnabled()
    await expect(name).toBeVisible()
    const maxLength: string | null = await name.getAttribute('maxlength')
    expect(maxLength).toBe("15")
    await name.fill('John Doe')
    const enteredValue: string = await name.inputValue();
    console.log('Input value of the Name field: ', enteredValue)
    expect(enteredValue).toBe('John Doe')
})

test('Radio buttons Actions', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const maleRadio: Locator = page.getByRole('radio', { name: 'Male', exact: true })
    await expect(maleRadio).toBeEnabled()
    await expect(maleRadio).toBeVisible()
    expect(await maleRadio.isChecked()).toBe(false)
    await maleRadio.check()
    expect(await maleRadio.isChecked()).toBe(true)
    await expect(maleRadio).toBeChecked()
})

test('Checkbox Actions', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const sundayCheckBox: Locator = page.getByLabel('Sunday')
    await sundayCheckBox.check()
    await expect(sundayCheckBox).toBeChecked()
    await sundayCheckBox.uncheck()
    //select all the checkboxes
    const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const checkboxes: Locator[] = days.map(day => page.getByLabel(day))
    expect(checkboxes.length).toBe(7)
    for (let checkbox of checkboxes) {
        await checkbox.check()
        await expect(checkbox).toBeChecked()
    }

    //to unselect last 3 checkboxes
    for (const checkbox of checkboxes.slice(-3)) {
        await checkbox.uncheck()
        await expect(checkbox).not.toBeChecked()
    }

    //Toggle checkboxes: if checked? uncheck boxes and if unchecked? check the boxes
    for (const checkbox of checkboxes) {
        if (await checkbox.isChecked()) {
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked()
        } else {
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }
    }

    //select checkboxes randomly
    const indexes: number[] = [1, 3, 6]
    for (const i of indexes) {
        await checkboxes[i].check()
        await expect(checkboxes[i]).toBeChecked()
    }

    //select the checkbox based on label
    const dayName: string = 'Friday'
    for (const day of days) {
        if (day.toLowerCase() === dayName.toLowerCase()) {
            const checkbox: Locator = page.getByLabel(day)
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }
    }
})

test('Assignment on Input Text, Radio Buttons & Checkboxes', async ({ page }) => {
    page.goto('https://demoqa.com/automation-practice-form')
    //1. Input Box Validation: "FirstName"
    const firstName: Locator = page.locator('#firstName')
    await expect(firstName).toBeVisible({ timeout: 30000 })
    await expect(firstName).toBeEnabled()
    expect(await firstName.getAttribute('required')).not.toBeNull()
    expect(await firstName.getAttribute('placeholder')).toBe('First Name')
    await firstName.fill('Kevin')
    console.log('entered data is:', await firstName.inputValue())

    //2. Radio Button Validation: "Gender" 
    const maleRadio: Locator = page.getByRole('radio', { name: 'Male', exact: true })
    console.log('status of the radio button', await maleRadio.isChecked())
    await maleRadio.check()
    console.log('is male radio button clicked?', await maleRadio.isChecked())

    //3. Checkbox Validation: "Hobbies" 
    const sports: Locator = page.getByRole("checkbox", { name: 'Sports' })
    await sports.check()
    await expect(sports).toBeChecked()
    await sports.uncheck()
    const checkboxes: Locator = page.getByRole('checkbox')
    const count: number = await checkboxes.count();
    console.log('length of checkboxes is', count)
    for (let i = 0; i < count; i++) {
        await checkboxes.nth(i).check();
    }
    for (let i = 0; i < count; i++) {
        await checkboxes.nth(i).uncheck();
    }

    for (let i = count - 2; i < count; i++) {
        await checkboxes.nth(i).check();
    }

    //check random hobbies
    for (let i = 0; i < count; i++) {
        if (i === 0 || i === count - 1) {
            await checkboxes.nth(i).check()
        }
    }

    const selectHobby: string = 'Reading'
    switch (selectHobby) {
        case 'Sports':
            await page.getByRole('checkbox', { name: 'Sports' }).check()
            break;
        case 'Reading':
            await page.getByRole('checkbox', { name: 'Reading' }).check()
            break;
        case 'Music':
            await page.getByRole('checkbox', { name: "Music" }).check()
            break;
        default:
            console.error('Invalid option, select option as Sports, Reading, Music')
    }
})

const pageUrl = "https://sdetqa.vercel.app/autoplay"
//test.describe() is used to group related Playwright test cases into a single 
// logical suite so they can share hooks, configuration, and better organization.
test.describe('Data Entry Form validation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(pageUrl)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('1. Page load validation', async ({ page }) => {
        await expect(page).toHaveURL(pageUrl)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('2. Input Fields Validation', async ({ page }) => {
        const nameField: Locator = page.getByLabel('Full name')
        const emailField: Locator = page.getByLabel('Email')
        const phoneField: Locator = page.getByLabel('Phone')
        const addressField: Locator = page.getByLabel('Address')

        await expect(nameField).toBeVisible()
        await expect(nameField).toBeEnabled()
        expect(await nameField.getAttribute('maxlength')).toBe('15')
        await expect(nameField).toHaveAttribute('maxlength', '15')
        await nameField.fill('John Canedy')
        await expect(nameField).toHaveValue('John Canedy')

        await expect(emailField).toBeVisible()
        emailField.fill('johncanedy@gmail.com')
        await expect(emailField).toHaveValue('johncanedy@gmail.com')

        await expect(phoneField).toBeVisible()
        await phoneField.fill('1234567890')
        await expect(phoneField).toHaveValue('1234567890')

        await expect(addressField).toBeVisible()
        await addressField.fill("123 XYZ \nDelhi \nIndia")
        await expect(addressField).toHaveValue('123 XYZ \nDelhi \nIndia')
    })

    test('3. Radio Button (Gender) Validation', async ({ page }) => {
        const male: Locator = page.getByLabel('Male', { exact: true })
        const female: Locator = page.getByLabel('Female', { exact: true })
        await expect(male).toBeVisible()
        await expect(female).toBeVisible()
        await female.check()
        await expect(female).toBeChecked()
        await expect(male).not.toBeChecked()
    })

    test('4. Checkbox (Days) Validation', async ({ page }) => {
        const sundayCheckBox = page.getByLabel('Sun')
        await sundayCheckBox.check()
        await sundayCheckBox.uncheck()
        await sundayCheckBox.setChecked(true)

        //Why check() fails but setChecked() often works (interview point)
        // check() performs a single user-like click and expects the checkbox to become checked.
        // setChecked(true) ensures the final desired state, making it more reliable with custom-styled 
        // checkboxes and browser-specific quirks.

        const allDays: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        const allCheckboxes = allDays.map((day) => {
            return page.locator('.check-group label').filter({ hasText: day }).locator('input');
        });

        for (const checkbox of allCheckboxes) {
            await checkbox.scrollIntoViewIfNeeded();
            // retry loop: click, then verify — repeat if React reset it
            //below solution for following error: locator.check: Clicking the checkbox did not 
            // change its state
            await expect(async () => {
                await checkbox.click();
                await expect(checkbox).toBeChecked({ timeout: 1000 })
            }).toPass({ timeout: 10000 })
        }
        //"toPass() retries the whole action-and-verification block, whereas toBeChecked() 
        // alone only retries the assertion. For browser-specific flakiness, retrying the 
        // complete interaction is often the more reliable approach."

        //uncheck fri, sat and sun
        for (const day of ['Fri', 'Sat', 'Sun']) {
            const checkbox = page.getByLabel(day)
            await expect(async () => {
                await checkbox.click();
                await expect(checkbox).not.toBeChecked({ timeout: 1000 })
            }).toPass({ timeout: 10000 })
        }

        //Toggle Checkboxes, if checked -> unCheck and vice versa
        for (const day of allDays) {
            const checkbox = page.getByLabel(day)
            const wasChecked = await checkbox.isChecked()
            await expect(async () => {
                if (wasChecked) {
                    await checkbox.uncheck()
                    await expect(checkbox).not.toBeChecked()
                } else {
                    await checkbox.check()
                    await expect(checkbox).toBeChecked()
                }
            }).toPass({ timeout: 10000 })
        }

        // select Tue (1), Thu (3), Sun (6) based on allDays order
        const indexes = [1, 3, 6]
        for (const index of indexes) {
            await expect(async () => {
                await allCheckboxes[index].check()
                await expect(allCheckboxes[index]).toBeChecked()
            }).toPass({ timeout: 10000 })

        }

        //select the checkbox 'Fri' checkbox with label
        const FridayCheckbox = page.getByLabel('Fri')
        await FridayCheckbox.check()
        await expect(FridayCheckbox).toBeChecked();

    })

    test('5.Submit Button Validation', async ({ page }) => {
        const submitButton = page.getByRole('button', { name: 'Submit' }).first()
        //visiblity
        await expect(submitButton).toBeVisible()
        //click on submit button
        await submitButton.click()
        //enabled or not
        await expect(submitButton).toBeEnabled()
    })

    test('6. Empty Form submission - error messages validation', async ({ page }) => {
        const nameField: Locator = page.getByLabel('Full name')
        const emailField: Locator = page.getByLabel('Email')
        const phoneField: Locator = page.getByLabel('Phone')
        const addressField: Locator = page.getByLabel('Address')
        const submitButton = page.getByRole('button', { name: 'Submit' }).first()
        const errorMessageField = page.locator('#formErrors')

        await nameField.clear()
        await emailField.clear()
        await phoneField.clear()
        await addressField.clear()

        await submitButton.click()

        await expect(errorMessageField).toBeVisible()
        await expect(errorMessageField).toContainText('Please fix the following:')
        //email field error validation
        await emailField.fill('aaaaaaa.com')
        await submitButton.click()
        await expect(errorMessageField).toContainText('Please enter a valid email address.')
        //Enter more than 15 characters in name field,input should be restricted
        await nameField.fill('qazxswedcvfrtgbnhyujm')
        expect((await nameField.inputValue()).length).toEqual(15)
        await expect(nameField).toHaveValue('qazxswedcvfrtgb')
        await expect(nameField).toHaveValue(/.{15}/)//this check it should have exact 15 values in it

        //enter alphabets in phonenumber field and validate
        await phoneField.fill('ABCD12345CDE2233XYZ')
        await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/)
    })
})

//Regular Expression:
/*
1. /../ -> These are just delimiters used in many languages(like JS) to define a regex
2. ^(Start Anchor)  -> Ensures the match starts from beginning of the string
3. [^A-Za-z]    -> This is a negated character class
    A-Za-z  -> all upper case and lower case alphabets
    [^A-Za-z]   -> anythig that is not a letter

*/