import { test, expect } from '@playwright/test'

test('Mocking API Response', async ({ page }) => {
    //Step1: Intercept API URL pattern before navigating
    //https://demo.playwright.dev/api-mocking/api/v1/fruits
    await page.route('**/api/v1/fruits', async (route) => {
        const fakeResponse = [
            { name: 'XYZ', id: 1 },
            { name: 'ABC', id: 2 }
        ]
        //Step2: Fulfill the request with the mock data
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(fakeResponse)
        })
    })

    //Step3: Go to the page and verify the UI displays the mocked data
    await page.goto('https://demo.playwright.dev/api-mocking')
    await expect(page.getByText('XYZ')).toBeVisible()
    await expect(page.getByText('ABC')).toBeVisible()
})

//We cannot mock directly api response using API request
test('Modify a live response', async ({ request }) => {
    const response = await request.get('https://demo.playwright.dev/api-mocking/api/v1/fruits')
    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy
    const jsonResponse = await response.json()
    console.log('Fruits', jsonResponse)

})

test('Modify API response', async ({ page }) => {
    await page.route('**/api/v1/fruits', async (route) => {
        //1. Fetch the actual response from the server
        const response = await route.fetch()
        const responseBody = await response.json()
        //2. Append or patch the real data
        responseBody.push({ name: 'XYZ', id: 100 })
        //3 Fulfill the route with the modified data
        await route.fulfill({
            response,
            json: responseBody //alternative for this line is: JSON.stringify(responseBody) }
        })
    })
    await page.goto('https://demo.playwright.dev/api-mocking')
    await expect(page.getByText('XYZ')).toBeVisible()
})

//Network Interception - Blocking specific image extensions
test('Blocking of images', async ({ page }) => {
    //block images - .png, .jpg, .jpeg, gif, svg, webp
    await page.route("**/*.{png,jpg,jpeg,gif,svg,webp}", async (route) => {
        console.log(route.request().url())//this will show what are all the urls blocked
        await route.abort()
    })
    await page.goto('https://demoblaze.com')
    await page.reload()
})