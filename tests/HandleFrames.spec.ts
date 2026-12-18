import { test, Locator, expect, Frame } from '@playwright/test'

test('Handle Frames', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    //Get all the frames in webpage
    const frames: Frame[] = page.frames()
    console.log(`Total frames in the page: ${frames.length}`)
    expect(frames.length).toBe(7)
    //Approach 1 - page.frame(locator) - not recommended -
    //page.frame() returns a Frame Object. It doesn't wait, can return null
    //After getting frame object, we can locate and interact with elements inside the frame
    const frame1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1' })
    //page.locator('frameset').locator('frame').nth(0)//another way of frame identification
    //page.locator('frame[src="frame_1.html"]')//another way of frame identification
    if (frame1) {
        await frame1.locator('input[name="mytext1"]').fill('John Apple')
    } else {
        console.error('Frame1 is not available')
    }
    //Approach 2: using frameLocator()
    //frameLocator() is the recommended approach because it directly locates elements inside a 
    //frame without creating a frameObject
    const nameField = page.frameLocator('frame[src="frame_1.html"]').locator('input[name="mytext1"]')
    await nameField.clear()
    await nameField.fill('John Kennedy')

})

test('Inner Frames', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    //Parent frame
    const frame3 = page.frameLocator('frame[src="frame_3.html"]')
    const inputField = frame3.locator('input[name="mytext3"]')
    await inputField.fill('Hello John')
    //Child frame
    const childFrame = frame3.frameLocator('iframe')
    const humanRadio = childFrame.getByRole('radio', { name: 'I am a human' })
    await humanRadio.check()
    await expect(humanRadio).toBeChecked()
    const autofillCheckbox = childFrame.getByRole('checkbox', { name: 'Form Autofilling' })
    await autofillCheckbox.check()
    await expect(autofillCheckbox).toBeChecked()
})

test('Nested Frames', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page.getByText(/AutoPlay/)).toBeVisible()
    const parentFrame = page.locator('iframe').first().contentFrame()
    const inputBox = parentFrame.frameLocator('iframe').locator('#innerInput')
    await inputBox.fill('Hello World')
    await expect(inputBox).toHaveValue('Hello World')
})

test('External IFrames loads the expected url', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page.getByText(/AutoPlay/)).toBeVisible()
    const iframe = page.locator("iframe[title='example']");
    await expect(iframe).toHaveAttribute('src', 'https://playwright.dev/')
    let innerFrame = iframe.contentFrame()
    await expect(innerFrame.getByAltText('Playwright logo').first()).toBeVisible()
})

test.describe('Lab Assignment - Handling Frames', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://ui.vision/demo/webtest/frames/')
    })
    test('TC001 - Verify Frame 1 input field', async ({ page }) => {
        const frame1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1' })
        const inputField = frame1?.locator("input[name='mytext1']")
        await inputField?.fill('Welcome')
        expect(await inputField?.inputValue()).toEqual('Welcome')
    })
    test('TC002 - Verify Frame 2 input field', async ({ page }) => {
        const frame2 = page.frameLocator('frame[src="frame_2.html"]')
        const inputField = frame2.locator("input[name='mytext2']")
        await inputField.fill('Suneel')
        await expect(inputField).toHaveValue('Suneel')
    })
    test('TC003 to TC011 - Frame3 Validation', async ({ page }) => {
        const frame3 = page.frameLocator('frame[src="frame_3.html"]')
        await expect(frame3.locator('iframe')).toBeVisible()
        //TC003 - Verify Frame 3 parent frame textbox
        const inputField = frame3.locator("input[name='mytext3']")
        await inputField.fill('You are in Frame 3 - Teal')
        await expect(inputField).toHaveValue('You are in Frame 3 - Teal')
        //TC004 - Access nested iframe inside Frame 3
        const childFrame = frame3.frameLocator('iframe')
        //await expect(childFrame).toBeVisible()
        //TC005 - Select radio button inside nested frame 
        const radioButton = childFrame.getByRole('radio', { name: 'Hi, I am the UI.Vision IDE' })
        await radioButton.check()
        await expect(radioButton).toBeChecked()
        //TC006 - Select checkbox inside nested frame
        const autofillingChkBox = childFrame.getByRole('checkbox', { name: 'Form Autofilling' })
        await autofillingChkBox.check()
        await expect(autofillingChkBox).toBeChecked()
        //TC007 - Navigate to next page of Google Form 
        await childFrame.getByRole('button', { name: 'Next' }).click()
        //TC008 - Fill short answer textbox 
        const shortText = childFrame.locator('input[aria-labelledby="i1 i4"]')
        await shortText.fill('We are here')
        await expect(shortText).toHaveValue('We are here')
        //TC009 - Fill long answer textbox 
        const longText = childFrame.locator('textarea')
        await longText.fill('We are able to access all element in child frame')
        await expect(longText).toHaveValue('We are able to access all element in child frame')
        //TC010 - Submit Google Form 
        await childFrame.getByRole('button', { name: 'Submit' }).click()
        //TC011 - Verify submission confirmation
        const message = childFrame.getByText(new RegExp(`^Thank you for testing`))
        await expect(message).toBeVisible()
    })
    test('TC012 - Verify Frame 4 textbox', async ({ page }) => {
        const frame4 = page.frameLocator('frame[src="frame_4.html"]')
        const inputField = frame4.locator('input[name="mytext4"]')
        await inputField.fill('Frame 4 Text')
        await expect(inputField).toHaveValue('Frame 4 Text')
    })
    test('TC013 and TC014 - Verify Frame5 Text Box and Logo', async ({ page }) => {
        //TC013 - Verify Frame 5 textbox 
        const frame5 = page.frameLocator('frame[src="frame_5.html"]')
        const inputField = frame5.locator("input[name='mytext5']")
        await inputField.fill('playwright')
        await expect(inputField).toHaveValue('playwright')
        //TC014 - Verify logo inside Frame 5 
        await frame5.getByRole('link', { name: 'https://a9t9.com' }).click()
        await expect(frame5.getByAltText('Ui.Vision by a9t9 software - Image-Driven Automation'))
            .toBeVisible()
    })
})