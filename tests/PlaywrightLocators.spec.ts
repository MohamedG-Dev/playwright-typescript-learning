import {test,expect,Locator} from '@playwright/test'

test('Verify Playwright Built-in Locators',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    const logo:Locator = page.getByAltText('logo image')
    await expect(logo).toBeVisible()
    await expect(page.getByText('Locate elements by their text content.')).toBeVisible()
    //regular expression example
    await expect(page.getByText(/Locate\s+Elements\s+By\s+Their\s+Text\s+Content./i)).toBeVisible()
    await page.getByRole('link',{name:/home/i}).first().click()
    await expect(page.getByRole('heading',{name:'Data Entry Form'})).toBeVisible();
    await page.getByPlaceholder('Enter Name').fill('Thomas Shelby')
    await page.getByPlaceholder('Enter EMail').fill('thomasshelby@gmail.com')
    await page.getByLabel('Address:').fill('55,Dayton street, London')
    await page.getByRole('link',{name:'PlaywrightPractice'}).click()
    await expect(page.getByRole('heading',{name:'PlaywrightPractice'})).toBeVisible()
    await expect(page.getByTitle('Home page link')).toBeVisible()
    await expect(page.getByTitle('HyperText Markup Language')).toBeVisible()
    await expect(page.getByTestId('profile-name')).toHaveText('John Doe')
    await expect(page.getByTestId('profile-email')).toHaveText('john.doe@example.com')
})

test('CRM application Login Validation',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page.getByAltText('company-branding')).toBeVisible({timeout:30000})
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button',{name:'Login'}).click()
    await expect(page.getByText('manda user')).toBeVisible({timeout:60000})////user can be changed. Please check manually once.
})

test('Assignment on Playwright Built-in Locators',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    // 1.page.getByAltText() to locate an element, usually image, by its text alternative. */
    await expect(page.getByAltText('logo image')).toBeVisible()
    // 2. page.getByText() to locate by text content (non interactive element)
    await expect(page.getByText('List item 1')).toBeVisible()
    await expect(page.getByText(/List item 2 with/)).toBeVisible()
    await expect(page.getByText(/Special: Unique text identifier/)).toBeVisible()
    // 3. page.getByRole() to locate by explicit and implicit accessibility attributes.
    await expect(page.getByText('Locate elements by their explicit or implicit ARIA roles.')).toBeVisible()
    await expect(page.getByRole('heading',{name:'Buttons'})).toBeVisible()
    await expect(page.getByRole('button',{name:'Primary Action'})).toBeVisible()
    await expect(page.getByRole('button',{name:'Toggle Button'})).toBeVisible()
    await expect(page.getByRole('button',{name:'Div with button role'})).toBeVisible()
    await expect(page.getByRole('textbox',{name:'username'})).toBeVisible()
    await expect(page.getByRole('checkbox',{name:/Accept terms/})).toBeEditable()
    await expect(page.getByText(/This is an important alert message!/)).toBeVisible()
    await page.getByRole('link',{name:'Home'}).nth(1).click()
    await page.getByRole('link',{name:'Products'}).first().click()
    await page.getByRole('link',{name:'Contact'}).first().click()
    //4. page.getByLabel() to locate a form control by associated label's text.
    await page.getByLabel('Email Address:').fill('thomasshelby@gmail.com')
    await page.getByLabel(/Password:/).fill('Thomas@123')
    await page.getByLabel('Your Age:').fill('45')
    await page.getByLabel(/Standard/).check()
    await page.getByLabel(/Express/).check()
    //5. page.getByPlaceholder() to locate an input by placeholder.
    await page.getByPlaceholder('Enter your full name').fill('Thomas Shelby')
    await page.getByPlaceholder('Phone number (xxx-xxx-xxxx)').fill('999-888-1234')
    await page.getByPlaceholder('Type your message here...').fill('Hello, How are you?')
    await page.getByPlaceholder('Search products...').fill('Apple')
    await page.getByRole('button',{name:'Search'}).click()
    // 6. page.getByTitle() to locate an element by its title attribute.
    await expect(page.getByTitle('Home page link')).toHaveText('Home')
    await expect(page.getByTitle('HyperText Markup Language')).toHaveText('HTML')
    await expect(page.getByTitle('Tooltip text')).toHaveText('This text has a tooltip')
    // 7. page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured)
    await expect(page.getByTestId('profile-name')).toHaveText('John Doe')
    await expect(page.getByTestId('profile-email')).toHaveText('john.doe@example.com')
    await page.getByTestId('edit-profile-btn').click()
    await page.getByTestId('nav-home').click()
    await page.getByTestId('nav-products').click()
    await page.getByTestId('nav-contact').click()
})

test.only('Playwright Locators',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app')
    const projectsLink:Locator = page.getByRole('link',{name:'Projects'})
    await expect(projectsLink).toBeVisible();
    const createAccount:Locator = page.getByRole('button',{name:'Create Account'})
    await expect(createAccount).toBeVisible();
    await createAccount.click()
    const welcomeText:Locator = page.getByText('Welcome, John! 👋')
    await expect(welcomeText).toBeVisible()
    const firstName:Locator = page.getByLabel('First Name')
    await expect(firstName).toBeVisible()
    const emailText:Locator = page.getByPlaceholder('name@company.com')
    await expect(emailText).toBeVisible()
    await emailText.fill('abc@cde.com')
    await expect(page.getByAltText('Red apple fruit')).toBeVisible();
    expect(await page.getByTitle('Tests failed today').innerText()).toContain('217')
    const contactSales:Locator = page.getByTestId('add-to-cart-enterprise')
    await expect(contactSales).toBeVisible()

    
})