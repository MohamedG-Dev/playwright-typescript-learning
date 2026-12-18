/*
Annotations:
================================================================================================================
Playwright includes five core built-in annotations that natively control test runner behavior
test.skip() => Marks the test as irrelevant and prevents Playwright from running it
test.fail() => Informs the playwright that the test is expected to fail.
                If the test is actually passed then the runner will throw error.
test.fixme() => Bypasses test execution because test is known to be broken, crashing or unstable.
test.slow() => triples the default test timeout for resource-heavy operations
test.only() => Focuses execution exclusively on this test, ignoring all other-tests in the project
test.describe()
test.step
*/
import { test, expect } from '@playwright/test'
const URL = "https://playwright.dev"

//1. test.skip() => Skip test using test() annotation
test.skip('Skip Example usint test.skip()', async ({ page }) => {
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})

test('Runtime skip example',async({page,browserName})=>{
    console.log(`running test in ${browserName}`)
    test.skip(browserName!=='firefox','Runs only in firefox')
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})

//2. test.fail() - Expected to fail
test.fail('Fail Example using test.fail()', async ({ page }) => {
    await page.goto(URL)
    await expect(page).toHaveTitle(/Wrong Title/)
})

//3. test.fixme() => Test is not ready - Skips the test case
test.fixme('Fixme Example usint test.fixme()', async ({ page }) => {
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})

//4. test.slow() => Marks test as slow. Slow test will be given triple the default timeout
//default timeout is 30seconds, so slow test will have 90 seconds timeout
test('slow example using test.slow()', async ({ page }) => {
    test.slow() //make the test wait for 90secs
    await page.goto(URL)
    await page.waitForTimeout(5000)
    await expect(page).toHaveTitle(/Playwright/)
})

test('Run time slow example using test.slow()', async ({ page }) => {
    const runLongScenario = true
    if (runLongScenario) {
        test.slow()
    }
    await page.goto(URL)
    await page.waitForTimeout(5000)
    await expect(page).toHaveTitle(/Playwright/)
})

//5. test.only
test.only('Only Example using test.only()', async ({ page }) => {
    await page.goto(URL)
    await expect(page).toHaveTitle(/Playwright/)
})
