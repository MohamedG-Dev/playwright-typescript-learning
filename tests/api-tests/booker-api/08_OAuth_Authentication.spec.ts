import { expect, test } from '@playwright/test'
import dotenv from 'dotenv'
dotenv.config()

const GITHUB_CONFIG = {
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    authorizationCode: process.env.GITHUB_AUTHORIZATION_CODE!,
    tokenUrl: process.env.GITHUB_TOKEN_URL!,
    apiBaseUrl: process.env.GITHUB_API_BASE_URL,
    owner: process.env.GITHUB_USERNAME
};

let access_token = '';
let repoName = ''
const updatedDescription = 'Repository updated using Playwright API'
test.describe.serial('Login Feature', () => {
    test('1.Generate OAuth2 Access Token', async ({ request }) => {
        const response = await request.post(GITHUB_CONFIG.tokenUrl,
            {
                headers: {
                    Accept: 'application/json'
                },
                form: {
                    client_id: GITHUB_CONFIG.clientId,
                    client_secret: GITHUB_CONFIG.clientSecret,
                    code: GITHUB_CONFIG.authorizationCode
                }
            }
        );
        expect(response.status()).toBe(200)
        const responseBody = await response.json()
        access_token = responseBody.access_token
        console.log('Access Token: ', access_token)
        expect(access_token).toBeTruthy()
        console.log('Access Token Granted Successfully')
    })

    test('2. Create a new Repository', async ({ request }) => {
        repoName = `playwright_api_auth_${Date.now()}`
        const response = await request.post(`${GITHUB_CONFIG.apiBaseUrl}/user/repos`,
            {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                    Accept: 'application/vnd.github+json'
                },
                data: {
                    name: repoName,
                    description: 'Repository created using playwright',
                    private: false
                }
            }
        );
        expect(response.status()).toBe(201)
        const responseBody = await response.json()
        console.log(responseBody)
        expect(responseBody.name).toBe(repoName)
        console.log('Repository created successfully')
    })

    test('3. Get Repository', async ({ request }) => {
        const response = await request.get(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
            {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                    Accept: 'application/vnd.github+json'
                }
            }
        );
        expect(response.status()).toBe(200)
        const body = await response.json()
        console.log(body)
        expect(body.name).toBe(repoName)
        expect(body.owner.login).toBe(GITHUB_CONFIG.owner)
        console.log(`Repository details fetched successfully`)
    })

    test('4. Update Repository', async ({ request }) => {
        const response = await request.patch(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
            {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                    Accept: 'application/vnd.github+json'
                },
                data: {
                    description: updatedDescription,
                    homepage: 'https://playwright.dev',
                    has_issues: true
                }
            }
        );
        expect(response.status()).toBe(200)
        const body = await response.json()
        expect(body.description).toBe(updatedDescription)
        console.log('Repository updated successfully')
    })

    test('5. Delete the repository', async ({ request }) => {
        const response = await request.delete(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
            {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                    Accept: 'application/vnd.github+json'
                }
            }
        );
        console.log('Delete Repository Response Status: ', response.status())
        expect(response.status()).toBe(204)
        console.log('Repository Deleted successfully')
    })

    test('6. Verify Repository Deletion', async ({ request }) => {
        const response = await request.get(`${GITHUB_CONFIG.apiBaseUrl}/repos/${GITHUB_CONFIG.owner}/${repoName}`,
            {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                    Accept: 'application/vnd.github+json'
                }
            }
        );
        console.log('Verify Repository Deletion Response', response.status())
        expect(response.status()).toBe(404)
        console.log('Repository deletion verified successfully')
    })
})