import { test, expect } from '@playwright/test'

//approach1 for providing tag
test('Verify Sauce title', { tag: '@sanity' }, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
    await expect(page).toHaveTitle('Swag Labs')
})

//approach2 for providing tag
test('@regression Verify playwright dev title', async ({ page }) => {
    await page.goto('https://playwright.dev/')
    await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright')
})

test('@sanity verify demo web shop title', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/')
    await expect(page).toHaveTitle('Demo Web Shop')
})

test('verify Demo QA website title', { tag: ['@sanity', '@regression'] }, async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form')
    await expect(page).toHaveTitle('demosite')
})

// command to run tags => npx playwright test /tests/Tags.spec.ts --grep "@sanity" --project=chromium
// command to run both with sanity and regression tags: npx playwright test /tests/Tags.spec.ts --grep "(?=.*@sanity)(?=.*@regression)" --project=chromium
    //(?= ) => Positive Look head
    // .* => Any number of characters
    // @sanity => followed by @sanity
// command to run sanity or regression tags => npx playwright test /tests/Tags.spec.ts --grep "@sanity|@regression" --project=chromium
// command to run sanity and not part of regression => npx playwright test /tests/Tags.spec.ts --grep "@sanity" --grep-invert "@regression" --project=chromium