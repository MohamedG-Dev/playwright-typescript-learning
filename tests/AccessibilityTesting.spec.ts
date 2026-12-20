import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility Tests', async () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/accessibility_test_app')
    })

    test('1. Basic Accessibility Scan', async ({ page }) => {
        const results = await new AxeBuilder({ page }).analyze();//returns all accessibility
        console.log(results.violations)
        //expect(resutls.violations).toEqual([])//fails the test if any violations 
    })

    test('2. Print Accessibility Violations', async ({ page }) => {
        const results = await new AxeBuilder({ page }).analyze()
        console.log(`Total Violations: ${results.violations.length}`)
        for (const violation of results.violations) {
            console.log(`\nRule ---> ${violation.id}`)
            console.log(`Impact ---> ${violation.impact}`)
            console.log(`Description ---> ${violation.description}`)
        }
    })

    test('3. Scan a specific section', async ({ page }) => {
        const results = await new AxeBuilder({ page }).include('#section-login').analyze()
        console.log(results.violations)
    })

    test('4. Exclude Advertisement and Footer',async({page})=>{
        const results = await new AxeBuilder({page}).exclude('.ad-banner').exclude('footer').analyze()
        console.log(results.violations)
    })

    test('5. Scan WCAG 2.0 AA Rules',async({page})=>{
        const results = await new AxeBuilder({page}).withTags(['wcag2a','wcag244','wcag412']).analyze()
        console.log(results.violations.length)
        console.log(results.violations)
    })

    test('6. Disable Rules',async({page})=>{
        const result = await new AxeBuilder({page}).disableRules(['color-contrast','image-alt']).analyze()
        console.log(result)
    })

    test('7. Export scan results as Test Attachment',async({page},testInfo)=>{
        const results = await new AxeBuilder({page}).analyze();
        await testInfo.attach('accessibility_report.json',
            {
                body:JSON.stringify(results),
                contentType:'application/json'
            }
        )
        console.log('Accessibility report attached')
    })
})