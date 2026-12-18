import { test, expect } from '@playwright/test'
import path from 'path'
import fs from 'fs'

test.describe('File Upload and Download Handling', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })
    test('Handling File Upload', async ({ page }) => {
        const singleFileInput = page.locator('#singleFileInput')
        const uploadSingleFileButton = page.getByRole('button', { name: 'Upload Single File', exact: true })
        const uploadFileStatus = page.locator('#singleFileStatus')
        await singleFileInput.setInputFiles("uploadFiles/file1.txt")
        await uploadSingleFileButton.click()
        await expect(uploadFileStatus).toHaveText(/file selected: file1.txt/)
        console.log(await uploadFileStatus.innerText())
    })
    test('Multiple File uploads', async ({ page }) => {
        const multipleFileInput = page.locator('#multipleFilesInput')
        const uploadMultipleFileButton = page.getByRole('button', { name: 'Upload Multiple Files', exact: true })
        const multipleFilesStatus = page.locator('#multipleFilesStatus')
        await page.waitForLoadState('load')
        await multipleFileInput.setInputFiles(["uploadFiles/file1.txt", "uploadFiles/file2.txt", "uploadFiles/pdfFile.pdf"])
        await uploadMultipleFileButton.click()
        const statusMessage = await multipleFilesStatus.innerText()
        expect(statusMessage).toContain('file1.txt')
        expect(statusMessage).toContain('file2.txt')
        expect(statusMessage).toContain('pdfFile.pdf')
    })

    test('Download a File', async ({ page }) => {
        const downloadFileButton = page.getByRole('button', { name: /Download File/, exact: true })
        const [download] = await Promise.all(
            [
                page.waitForEvent('download'),
                downloadFileButton.click()
            ]
        )
        expect(download.suggestedFilename()).toBe('sample.txt')
        const downloadPath = path.join('downloads', download.suggestedFilename())
        await download.saveAs(downloadPath)
        try {
            expect(fs.existsSync(downloadPath)).toBeTruthy()
        }finally{
            fs.unlinkSync(downloadPath)
            //Alternate way to delete the file
            //fs.rmSync(downloadPath,{force:true})
        }
    })

    test('Open a PDF in Web Page using browser fixture',async({browser})=>{
        const context = await browser.newContext()
        const page = await context.newPage()
        //add the below line when you want an isolated session to check using browser fixture
        await page.goto('https://sdetqa.vercel.app/autoplay')
        const [pdfPage] = await Promise.all(
            [
                context.waitForEvent('page'),
                page.locator('button',{hasText:'Open PDF'}).click()
            ]
        )
        expect(pdfPage).toBeTruthy()
        await pdfPage.close()
        await context.close()
    })

    test('Open PDF with Page Fixture',async({page})=>{
        const [pdfPage] = await Promise.all([
            page.context().waitForEvent('page'),
            page.locator('button',{hasText:'Open PDF'}).click()
        ])
        expect(pdfPage).toBeTruthy()
        await pdfPage.close()
    })
})
