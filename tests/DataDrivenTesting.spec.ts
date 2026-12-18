import { test, expect, Page } from '@playwright/test'
import fs from 'fs'

const searchterms: string[] = ['laptop', 'gift cards', 'smart phone', 'monitor']
//using for of loop
// for (const item of searchterms) {
//     test(`Search product ${item} test`, async ({ page }) => {
//         await page.goto('https://demowebshop.tricentis.com/')
//         await page.locator('input[id=small-searchterms]').fill(item)
//         await page.getByRole('button', { name: 'Search' }).click()
//         await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true })
//     })
// }

// //using forEach
// searchterms.forEach(item => {
//     test(`Search product ${item} test`, async ({ page }) => {
//         await page.goto('https://demowebshop.tricentis.com/')
//         await page.locator('input[id=small-searchterms]').fill(item)
//         await page.getByRole('button', { name: 'Search' }).click()
//         await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true })
//     })
// })

test.describe('searching items', () => {
    searchterms.forEach(item => {
        test(`Search product ${item} test`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/')
            await page.locator('input[id=small-searchterms]').fill(item)
            await page.getByRole('button', { name: 'Search' }).click()
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true })
        })
    })
})

const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"]
]

for (const [email, password, validity] of loginTestData) {
    test.describe('Data Driven - Login Test Validation', () => {
        test(`Login Test - ${validity} --- ${email}`, async ({ page }) => {
            await loginValidation(page, email, password, validity)
        })
    })
}

async function loginValidation(page: Page, email: string, password: string, validity: string): Promise<void> {
    await page.goto('https://demowebshop.tricentis.com/login')
    await page.getByLabel("Email:").fill(email)
    await page.getByLabel("Password:").fill(password)
    await page.getByRole('button', { name: 'Log in' }).click();
    if (validity.toLowerCase() === 'valid') {
        await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeVisible()
    } else {
        await expect(page.getByText(new RegExp(`Login was unsuccessful`))).toBeVisible()
    }
}

// get the data from json file and perform login validation
const jsonPath = "testData/loginTestData.json"
const loginData: any = JSON.parse(fs.readFileSync(jsonPath, "utf-8"))
test.describe('Data Driven Testing using JSON file', () => {
    for (const {email, password, validity} of loginData) {
        test(`Login Test for ${email}---${validity}`, async ({ page }) => {
            await loginValidation(page, email, password, validity)
        })
    }
})

//******** get the data from csv file and perform login validation */
import {parse} from 'csv-parse/sync'
const csvPath = "testData/loginTestData.csv"

// Shape of one row in loginTestData.csv.
// The property names must match the CSV header row exactly (case-sensitive).
interface LoginRecord {
    email: string
    password: string
    validity: string
}

const fileContent = fs.readFileSync(csvPath,'utf-8')
const records:LoginRecord[] = parse(fileContent,{columns:true,skip_empty_lines:true})
test.describe('Data Driven Testing using CSV file', () => {
    for (const record of records) {
        test(`Login Test for ${record.email}---${record.validity}`, async ({ page }) => {
            await loginValidation(page, record.email, record.password, record.validity)
        })
    }
})

//******* get the data from excel file and perform login validation **/
import * as XLSX from 'xlsx'
const excelPath = "testData/loginTestData.xlsx"
//excel file -> workbook -> sheets ->rows & cols
const workbook = XLSX.readFile(excelPath)
const sheetName = workbook.SheetNames[0]
const worksheet = workbook.Sheets[sheetName]
//convert sheet into json
const loginDataXlsx:any = XLSX.utils.sheet_to_json(worksheet);
test.describe('Data Driven Testing using XLSX file', () => {
    for (const {email,password,validity} of loginDataXlsx) {
        test(`Login Test for ${email}---${validity}`, async ({ page }) => {
            await loginValidation(page, email, password, validity)
        })
    }
})


