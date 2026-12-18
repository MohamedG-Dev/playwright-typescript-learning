import { test, expect } from '@playwright/test'
import Ajv from 'ajv'
import fs from 'fs'

test('Schema Validation', async ({ request }) => {
    const response = await request.get(`https://mocktarget.apigee.net/json`)
    const responseBody = await response.json()
    console.log(responseBody)
    const jsonSchemaFilePath = "testData/json_schema.json"
    const jsonSchema = JSON.parse(fs.readFileSync(jsonSchemaFilePath, 'utf-8'))
    const ajv = new Ajv()
    const validate = ajv.compile(jsonSchema)//returns a validator function
    const isValid = validate(responseBody)
    expect(isValid).toBeTruthy()
})

test.describe('File Upload and Download', () => {
    let uploadFile = fs.readFileSync('testData/test1.txt')
    test('File Upload and download', async ({ request }) => {
        const response = await request.post('https://tmpfiles.org/api/v1/upload', {
            multipart: {
                file: {
                    name: 'test1.txt',
                    mimeType: 'text/plain',
                    buffer: uploadFile
                }
            }
        })
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        console.log(responseBody)
        expect(responseBody.status).toEqual('success')
        expect(responseBody.data.url).toContain('test1.txt')
        const downloadUrl = responseBody.data.url.replace('tmpfiles.org/', 'tmpfiles.org/dl/');
        const downloadResponse = await request.get(downloadUrl)
        const downloadResponseBody = await downloadResponse.text()
        console.log(downloadResponseBody)
    })
})
