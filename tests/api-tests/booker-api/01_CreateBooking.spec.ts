import { test, expect } from '@playwright/test';

const BASE_URL = "https://restful-booker.herokuapp.com"

test('Create booking with static data', async ({ request }) => {

    const payload = {
        firstname: "Ada",
        lastname: "Shelby",
        totalprice: 199,
        depositpaid: true,
        bookingdates: {
            checkin: "2026-11-29",
            checkout: "2026-12-03"
        },
        additionalneeds: "Dinner"
    }

    //create a booking with post request
    const response = await request.post(`${BASE_URL}/booking`, { data: payload })
    const responseBody = await response.json()
    console.log(responseBody)//booking id: 4919
    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe('OK')
    expect(responseBody).toHaveProperty('bookingid')
    expect(responseBody.bookingid).toEqual(expect.any(Number))
    //comparing the response body and payload
    expect(responseBody.booking).toMatchObject(payload)
    expect(responseBody.booking.bookingdates).toMatchObject({
        checkin: '2026-11-29', checkout: '2026-12-03'
    })

})