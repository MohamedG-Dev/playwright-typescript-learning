import {test,expect} from '@playwright/test'

test('Javascript Alert Demo',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    let dialogType;
    let dialogMessage;
    page.once('dialog', async (dialog)=>{
        dialogType = dialog.type()
        dialogMessage = dialog.message()
        await dialog.accept()
    })
    await page.getByRole('button',{name:'Click for JS Alert'}).click()
    expect(dialogType).toBe('alert')
    expect(dialogMessage).toContain('I am a JS Alert')
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert')
})