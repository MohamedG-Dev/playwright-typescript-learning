import { test, expect } from '@playwright/test'
import fs from 'fs'
import { faker } from '@faker-js/faker'
import { DateTime } from 'luxon'

const BASE_URL = "https://restful-booker.herokuapp.com"

test('Create booking by fetching data from json file', async ({ request }) => {
    const jsonFile = 'testData/post_request_body.json'
    const requestPayload = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'))
    console.log(requestPayload)
    const response = await request.post(`${BASE_URL}/booking`, { data: requestPayload })
    const responseBody = await response.json()
    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe('OK')
    expect(responseBody).toHaveProperty('bookingid')
    expect(responseBody.bookingid).toEqual(expect.any(Number))
    expect(responseBody.booking).toMatchObject(requestPayload)
    expect(responseBody.booking.bookingdates).toMatchObject({
        checkin: requestPayload.bookingdates.checkin,
        checkout: requestPayload.bookingdates.checkout
    })
})

test('Create booking by faker data', async ({ request }) => {
    const firstName = faker.person.firstName()
    const lastName = faker.person.lastName()
    const totalPrice = faker.number.int({ min: 100, max: 500 })
    const depositPaid = faker.datatype.boolean()
    const checkinDate = DateTime.now().toFormat('yyyy-MM-dd')
    const checkoutDate = DateTime.now().plus({ day: 5 }).toFormat('yyyy-MM-d')
    const additionalNeeds = "Brunch"
    const payload = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: depositPaid,
        bookingdates: {
            checkin: checkinDate,
            checkout: checkoutDate
        },
        additionalneeds: additionalNeeds
    }
    const response = await request.post(`${BASE_URL}/booking`, { data: payload })
    const responseBody = await response.json()
    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe('OK')
    expect(responseBody).toHaveProperty('bookingid')
    expect(responseBody.bookingid).toEqual(expect.any(Number))
    expect(responseBody.booking).toMatchObject(payload)
    expect(responseBody.booking.bookingdates).toMatchObject({
        checkin: payload.bookingdates.checkin,
        checkout: payload.bookingdates.checkout
    })
})