import {test,expect} from '@playwright/test';
/* syntax
test('title of the test', ()=>{

})
*/

test('Verify title and url of the page',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    let pageTitle = await page.title()
    console.log(`Title of the page is: ${pageTitle}`)
    await expect(page).toHaveTitle('Automation Testing Practice: PlaywrightPractice')
    let pageURL = await page.url();
    console.log(`url of the page is: ${pageURL}`)
    await expect(page).toHaveURL(/testautomationpractice/)// /..../ > represents regular expressions
})