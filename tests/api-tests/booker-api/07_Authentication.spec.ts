import { test, expect } from '@playwright/test'
import dotenv from 'dotenv'//Import the dotenv package
dotenv.config() //Load environment variables from the .env file
import { Buffer } from 'buffer'


test.describe('API Authentication Examples', () => {

    test('1. No Authentication', async ({ request }) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        console.log(responseBody)
        expect(responseBody.userId).toBe(1)
        expect(responseBody).toHaveProperty('title')
        expect(responseBody.body).toContain('recusandae')
    })

    test('2. Basic Authentication or Pre-emptive Authentication', async ({ request }) => {
        const username = process.env.BASIC_AUTH_USERNAME
        const password = process.env.BASIC_AUTH_PASSWORD
        //this will convert the data to encoded string format
        const base64Credentials = Buffer.from(`${username}:${password}`).toString('base64')
        console.log('Encoded String: ', base64Credentials)

        const response = await request.get('https://postman-echo.com/basic-auth',
            {
                headers:{
                    Authorization:`Basic ${base64Credentials}`
                }
            }
        )
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        console.log(responseBody)
        expect(responseBody.authenticated).toBe(true)
    })

    //Note: You'll need to sign up for free API key at https://openweathermap.org.api
    test('3. API Key Authentication (Open Weather API',async({request})=>{
        const apiKey = process.env.OPENWEATHER_API_KEY
        const city = 'Chennai'
        //https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
        const response = await request.get('https://api.openweathermap.org/data/2.5/weather',
            {
                params:{
                    q: city,
                    appid:apiKey! // ! - representing not null
                }
            }
        );
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        console.log(responseBody)
        expect(responseBody.name).toBe(city)
        expect(responseBody).toHaveProperty('weather')
        expect(responseBody).toHaveProperty('main')
    })

    test('4. Bearer Token Authentication - Get User Properties',async({request})=>{
        const token = process.env.GITHUB_ACCESS_TOKEN
        const response = await request.get('https://api.github.com/user/repos',
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        )
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        //console.log(responseBody)
        for(const repository of responseBody){
            console.log(repository.name)
        }
    })
})