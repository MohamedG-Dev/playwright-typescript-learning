import { test, expect } from '@playwright/test'
import fs from 'fs'

const BASE_URL = "https://restful-booker.herokuapp.com"

test('Create, get, partial update and update Booking details', async ({ request }) => {
    //POST Request
    const payload = readJson('./testData/post_request_body.json')
    const createBookingResponse = await request.post(`${BASE_URL}/booking`, { data: payload })
    expect(createBookingResponse.status()).toBe(200)
    const createBookingResponseBody = await createBookingResponse.json()
    const bookingID = createBookingResponseBody.bookingid;
    //GET Request
    const getResponse = await request.get(`${BASE_URL}/booking/${bookingID}`)
    expect(getResponse.status()).toBe(200)
    expect(getResponse.ok()).toBeTruthy()
    console.log('Booking details: ', await getResponse.json())

    //Create a token for put/patch/delete request
    const tokenData = readJson('./testData/token_request.json')
    const tokenResponse = await request.post(`${BASE_URL}/auth`, { data: tokenData })
    expect(tokenResponse.status()).toBe(200)
    expect(tokenResponse.ok()).toBeTruthy()
    const tokenResponseBody = await tokenResponse.json()
    const token = tokenResponseBody.token
    console.log(`token value: ${token}`)

    //PATCH Request
    const partialUpdateData = readJson('./testData/patch_request.json')
    const patchResponse = await request.patch(`${BASE_URL}/booking/${bookingID}`,
        {
            headers: {
                "Content-Type": "application/json",
                "Cookie": `token=${token}`
            },
            data: partialUpdateData
        }
    );
    expect(patchResponse.status()).toBe(200)
    expect(patchResponse.ok()).toBeTruthy
    const patchResponseBody = await patchResponse.json()
    console.log(`Partial Updated Data: `, patchResponseBody)
    expect(patchResponseBody.firstname).toEqual('Scott')
    expect(patchResponseBody.lastname).toEqual('Boland')
    expect(patchResponseBody.additionalneeds).toEqual('Cherry')

    //PUT Request
    const putRequestInput = readJson('./testData/put_request_body.json')
    const putResponse = await request.put(`${BASE_URL}/booking/${bookingID}`,
        {
            headers: {
                "Content-Type": "application/json",
                "Cookie": `token=${token}`
            },
            data: putRequestInput
        }
    );
    expect(putResponse.status()).toBe(200)
    expect(putResponse.statusText()).toBe('OK')
    const putResponseBody = await putResponse.json()
    expect(putResponseBody.firstname).toEqual('Tara')
    expect(putResponseBody.lastname).toEqual('White')
    expect(putResponseBody.additionalneeds).toEqual('apple')
    console.log('Put Response Body: ', putResponseBody)

    //Delete method
    const deleteResponse = await request.delete(`${BASE_URL}/booking/${bookingID}`,
        {
            headers: {
                "Cookie": `token=${token}`
            }
        }
    );
    expect(deleteResponse.status()).toBe(201)
    expect(deleteResponse.statusText()).toEqual('Created')
})

function readJson(filePath: string) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}