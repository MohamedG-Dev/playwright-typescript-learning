import { test, expect, Locator } from '@playwright/test'

test('Pop up Verification and Validation', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/autoplay')
    await expect(page.getByText('AutoPlay')).toBeVisible()
    await page.locator('#PopUp').click()
    const popBox = page.locator('#inlinePopup')
    await expect(popBox).toBeVisible()
    await expect(popBox.getByRole('heading', { name: 'Be always in touch', exact: true })).toBeVisible()
    const yesButton = popBox.getByRole('button', { name: 'Yes', exact: true })
    await yesButton.click()
    await expect(popBox).toBeHidden()
})

test.describe('Handle Alerts/Dialogs', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })
    test('Simple Alert/Dialog', async ({ page }) => {
        page.on('dialog', (dialog) => {
            expect(dialog.type()).toBe('alert')
            expect(dialog.message()).toContain('Simple alert!')
            dialog.accept()
        })
        await page.getByRole('button', { name: 'Simple', exact: true }).click()
    })

    test('Confirm Dialog/Alert', async ({ page }) => {
        page.on('dialog', dialog => {
            expect(dialog.type()).toBe('confirm')
            expect(dialog.message()).toContain('Confirm?')
            dialog.dismiss()
        })
        await page.getByRole('button', { name: 'Confirm', exact: true }).click()
    })

    test('Prompt Dialog', async ({ page }) => {
        page.on('dialog', dialog => {
            if (dialog.type() === 'prompt') {
                dialog.accept('Welcome')
            } else if (dialog.type() === 'alert') {
                dialog.accept()
            }
        })

        await page.getByRole('button', { name: 'Prompt', exact: true }).click()
    })
})