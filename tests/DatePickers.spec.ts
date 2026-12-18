import { expect, test, Locator, Page } from '@playwright/test'

test('Demo JQuery Date Picker', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const datePicker1: Locator = page.locator('#datepicker1')
    await expect(datePicker1).toBeVisible()
    //Approach 1 : Directly enter the date value
    await datePicker1.fill('08/26/2026')
    await page.waitForTimeout(4000)
    await datePicker1.clear()
    //Approach 2: Select date through calendar
    await datePicker1.click()
    const targetDate = "14"
    const targetMonth = "June"
    const targetYear = "2027"
    await selectDate(page, targetDate, targetMonth, targetYear, true)//false - past and true -future
    console.log(await datePicker1.inputValue())
    await page.waitForTimeout(4000)

})

async function selectDate(page: Page, targetDate: string, targetMonth: string, targetYear: string, isFuture: boolean) {
    while (true) {
        const currentMonth = await page.locator('.ui-datepicker-month').innerText()
        const currentYear = await page.locator('.ui-datepicker-year').innerText()
        if (currentMonth === targetMonth && currentYear === targetYear) {
            break;
        }
        const navButton = isFuture ? page.locator('.ui-datepicker-next') : page.locator('.ui-datepicker-prev')
        await navButton.click()
    }
    //const dates = await page.locator('.ui-datepicker-calendar td').all()
    // for (const date of dates) {
    //     const currentDate = await date.innerText()
    //     if (currentDate === targetDate) {
    //         await date.click()
    //         break;
    //     }
    // }
    await page.locator('.ui-datepicker-calendar td', { hasText: new RegExp(`^${targetDate}$`) }).click()

}

test('Date Picker Range Selector', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const startDate = page.locator('#start-date')
    const endDate = page.locator('#end-date')
    await startDate.fill('2026-09-03')
    await endDate.fill('2026-09-23')
    const card = page.locator('div.card', { has: page.getByRole('heading', { name: /Date Range Selector/ }) })
    const submitButton = card.getByRole('button', { name: /Submit/ })
    await submitButton.click()
    const result = await page.locator('#result').innerText()
    expect(result).toContain('20 days')
})

test('Date Picker with Select', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const datePicker = page.locator('#datepicker2')
    await datePicker.click()
    const targetDay = '15'
    const targetMonth = 'Aug'
    const targetYear = '2028'
    const year = page.locator('.ui-datepicker-year')
    await year.selectOption({ label: targetYear })
    const month = page.locator('.ui-datepicker-month')
    await month.selectOption({ label: targetMonth })
    await page.locator('td[data-handler="selectDay"]')
        .filter({ hasText: new RegExp(`^${targetDay}$`) }).click()
    expect(await datePicker.inputValue()).toContain('2028')
    await expect(datePicker).toHaveValue(/2028/)
})

test.describe('Lab : Book a Dummy Flight Ticket', () => {
    test('Dummy Flight Booking', async ({ page }) => {
        const dateOfBirth = await convertToISODate('15-Jan-1995')
        //Step 1: Open Application 
        await page.goto('https://www.dummyticket.com/dummy-ticket-for-visa-application/')
        await expect(page.getByText('Dummy ticket booking')).toBeVisible()
        expect(await page.title()).toEqual('Dummy ticket for applying visa - Verifiable flight reservation for embassy')
        const placeOrder = page.getByRole('button', { name: 'Place order' })
        await expect(placeOrder).toBeVisible();
        //Step 2: Select Product
        const visaApplication = page.locator('.product-item', { hasText: 'Dummy ticket for Visa Application' })
            .locator('label input[type="radio"]')
        await visaApplication.check()
        await expect(visaApplication).toBeChecked();
        const visaApplicationMessage = page.locator('.woocommerce-message')
        await expect(visaApplicationMessage).toBeVisible();
        //expect(await visaApplicationMessage.innerText()).toContain('Dummy Ticket for Visa Application')
        //Step 3: Enter Passenger Details 
        const firstName = page.locator('#travname')
        await expect(firstName).toBeVisible()
        await firstName.fill('John')
        const lastName = page.locator('#travlastname')
        await expect(lastName).toBeVisible()
        await lastName.fill('Smith')
        await selectDateOfBirth(page, dateOfBirth)
        const genderMale = page.getByRole('radio', { name: 'Male', exact: true })
        await genderMale.check()
        await expect(genderMale).toBeChecked()
        //Step 4: Enter Travel Details 
        const roundTrip = page.getByRole('radio', { name: 'Round trip', exact: true })
        await roundTrip.check()
        await expect(roundTrip).toBeChecked()
        const fromCity = page.locator('#fromcity')
        await expect(fromCity).toBeEditable()
        await fromCity.fill('Hyderabad')
        const destinationCity = page.locator('#tocity')
        await expect(destinationCity).toBeEditable()
        await destinationCity.fill('London')
        const departureDate = page.locator('#departon')
        const returnDate = page.locator('#returndate')
        await expect(departureDate).toBeVisible()
        await expect(returnDate).toBeVisible()
        const currentDate = new Date()
        const departingDate = new Date(currentDate)
        departingDate.setDate(currentDate.getDate() + 30)
        const returningDate = new Date(departingDate)
        returningDate.setDate(departingDate.getDate() + 10)
        await selectTravelDate(page, departureDate, departingDate)
        await selectTravelDate(page, returnDate, returningDate)
        //Step 5: Enter Billing Information 
        const billingName = page.locator('#billname')
        await expect(billingName).toBeEditable()
        await billingName.fill('John Smith')
        await expect(billingName).toHaveValue('John Smith')
        const emailAddress = page.getByRole('textbox', { name: 'Email address', exact: true })
        await expect(emailAddress).toBeVisible()
        await emailAddress.fill('john.smith@test.com')
        await expect(emailAddress).toHaveValue('john.smith@test.com')
        const billingCountry = page.locator('#billing_country')
        await expect(billingCountry).toBeVisible()
        await billingCountry.selectOption({ value: 'IN' })
        await expect(billingCountry).toHaveValue('IN')
        const streetAddress = page.getByLabel('Street address')
        await expect(streetAddress).toBeVisible()
        await streetAddress.fill('Hitech City, Hyderabad')
        await expect(streetAddress).toHaveValue('Hitech City, Hyderabad')
        const billingCity = page.locator('#billing_city')
        await expect(billingCity).toBeVisible()
        await billingCity.fill('Hyderabad')
        await expect(billingCity).toHaveValue('Hyderabad')
        const state = page.locator('#billing_state')
        await expect(state).toBeVisible()
        await state.selectOption({ label: 'Telangana' })
        await expect(state).toHaveValue('TS')
        const pincode = page.locator('#billing_postcode')
        await expect(pincode).toBeVisible()
        await pincode.fill('500081')
        await expect(pincode).toHaveValue('500081')
        const billingPhone = page.locator('#billing_phone')
        await expect(billingPhone).toBeVisible()
        await billingPhone.fill('9876543210')
        await expect(billingPhone).toHaveValue('9876543210')
        //Step 7: Validate Order Summary
        const productDetails = page.locator('.product-details')
        expect(await productDetails.innerText()).toContain('Dummy ticket for Visa Application')
        const price = page.locator('tfoot tr.order-total td')
        expect(await price.innerText()).toContain('1,200')
        //Step 8: Place Order 
        await expect(placeOrder).toBeEnabled()
        await placeOrder.click()
        //Step 9: Verify Payment Page 
        await expect(page).toHaveTitle('Payment Page')
        await expect(page.getByRole('heading', { name: 'Checkout', exact: true })).toBeVisible()
    })

    async function selectDate(page: Page, dateToSelected: Locator, targetDate: Date) {
        const day = targetDate.getDate().toString()
        const month = targetDate.getMonth().toString()
        const year = targetDate.getFullYear().toString()
        await dateToSelected.click()
        const yearDropDown = page.locator('select.ui-datepicker-year')
        const monthDropDown = page.locator('select.ui-datepicker-month')
        await expect(yearDropDown).toBeVisible();
        await yearDropDown.selectOption(year)
        await monthDropDown.selectOption(month)
        await page.locator('td[data-handler] a').filter({ hasText: new RegExp(`^${day}$`) }).click()

    }

    async function selectDateOfBirth(page: Page, targetDate: Date) {
        const dateOfBirth = page.getByRole('textbox', { name: /Date of birth/ })
        await expect(dateOfBirth).toBeVisible()
        await expect(dateOfBirth).toBeEnabled()
        await selectDate(page, dateOfBirth, targetDate)
    }

    async function selectTravelDate(page: Page, dateSelector: Locator, travelDate: Date) {
        await selectDate(page, dateSelector, travelDate)
    }

    async function convertToISODate(dateInput: string) {
        // Map of month abbreviations to their two-digit numeric values
        const monthMap: Record<string, string> = {
            jan: '01', feb: '02', mar: '03', apr: '04',
            may: '05', jun: '06', jul: '07', aug: '08',
            sep: '09', oct: '10', nov: '11', dec: '12'
        }
        // Split the input string on the "-" delimiter -> ["15", "jan", "1995"]
        const [day, monthAbbr, year] = dateInput.split('-')
        const month = monthMap[monthAbbr.toLowerCase()]
        if (!month) {
            throw new Error(`Invalid month abbreviation: ${monthAbbr}`)
        }
        const paddedDay = day.padStart(2, '0')
        return new Date(`${year}-${month}-${paddedDay}`)
    }
})

test.describe('Test Case: Booking.com Date Picker', () => {
    test('Verify Date Selection on Booking.com Search ', async ({ page }) => {
        const destinationCity = 'Mumbai'
        await page.goto('https://www.booking.com/')
        const dismissSignInfo = page.getByRole('button', { name: 'Dismiss sign-in info.' })
        const popupAppeared = await dismissSignInfo.waitFor({ state: 'visible', timeout: 15000 })
            .then(() => true).catch(() => false)
        if (popupAppeared) {
            await dismissSignInfo.click()
        }
        const destination = page.getByRole('combobox', { name: 'Enter destination' })
        await expect(destination).toBeVisible()
        await destination.fill(destinationCity)
        const optionsResult = page.getByTestId('autocomplete-results-options')
        const option = optionsResult.getByTestId('autocomplete-result').filter({ has: page.locator('div', { hasText: new RegExp(`^${destinationCity}$`) }) })
        await option.click()
        await expect(destination).toHaveValue(new RegExp(destinationCity))
        const checkIn_checkOut = page.getByTestId('searchbox-dates-container')
        const datePicker = page.getByTestId('searchbox-datepicker')
        const date = new Date()
        const fromDate = new Date(date)
        fromDate.setDate(date.getDate() + 30)
        const toDate = new Date(fromDate)
        toDate.setDate(fromDate.getDate() + 10)
        console.log(`From Date:${fromDate}`)
        console.log(`To Date:${toDate}`)

        await selectDate(page, datePicker, fromDate);
        await selectDate(page, datePicker, toDate);
        console.log(await checkIn_checkOut.textContent())
        const dateRange = await checkIn_checkOut.textContent()
        expect(dateRange).toContain(fromDate.getDate().toString())
        expect(dateRange).toContain(toDate.getDate().toString())

    })
    async function selectDate(page: Page, datePickerContainer: Locator,
        date: Date, locale: string = 'en-US'): Promise<void> {
        const MAX_MONTHS_TO_SEARCH = 12

        const targetday = date.getDate().toString()
        const targetMonthName = date.toLocaleString(locale, { month: 'long' })
        const targetYear = date.getFullYear().toString()

        // Matches the calendar's aria-label format, e.g. "September 25, 2026".
        const targetDateLabel = `${targetMonthName} ${targetday}, ${targetYear}`

        const nextMonthButton = datePickerContainer.getByRole('button', { name: 'Next month' })

        for (let i = 0; i <= MAX_MONTHS_TO_SEARCH; i++) {
            const candidateDate = datePickerContainer
                .locator(`[aria-label*="${targetDateLabel}"]:not([aria-disabled="true"])`)
                .first();
            const isDateVisibleThisMonth = await candidateDate.isVisible()
                .catch(() => false)
            if (isDateVisibleThisMonth) {
                await candidateDate.click()
                return
            }
            if (!(await nextMonthButton.isVisible())) {
                throw new Error(
                    `Could not reach "${targetDateLabel}": "Next month" button became unavailable ` +
                    `after checking ${i} month(s). The date picker may have a booking limit.`
                );
            }
            await nextMonthButton.click()
        }
        throw new Error(
            `Date "${targetDateLabel}" not found after searching ${MAX_MONTHS_TO_SEARCH} months forward.`
        );

    }
})