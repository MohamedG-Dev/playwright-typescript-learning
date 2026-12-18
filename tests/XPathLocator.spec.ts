 import {test,expect,Locator} from '@playwright/test'

test('Verify XPath Locator',async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    const logo:Locator = page.locator('//img[@alt="Tricentis Demo Web Shop"]')
    await expect(logo).toBeVisible()
    const computers:Locator= page.locator("//h2/a[contains(@href,'computer')]")
    const size:number = await computers.count()
    console.log('number of computers are: ',size)
    expect(size).toBeGreaterThan(0)
    const contents:string[] = await computers.allTextContents()
    console.log(contents)
    console.log(await computers.first().textContent())
    console.log(await computers.last().textContent())
    console.log(await computers.nth(2).textContent())
    for(let product in contents){
        console.log(`${product} -- ${contents[product]}`)
    }
    const startsWithProducts:Locator = page.locator("//h2/a[starts-with(@href,'/build')]")
    const countOfProducts:number = await startsWithProducts.count()
    console.log(`count of computers startsWith ${countOfProducts}`)
    expect(countOfProducts).toBeGreaterThan(0)
    const products:string[] = await startsWithProducts.allTextContents()
    products.forEach((product)=>console.log(product))
    await expect(page.locator("//ul[@class='list']//a[normalize-space()='Electronics']")).toBeVisible()
    const last:Locator = page.locator("//div[@class='column follow-us']//li[last()]")
    console.log(await last.textContent())
    const positionItem:Locator = page.locator("//div[@class='column follow-us']//li[position()=3]")
    console.log(await positionItem.textContent())
})

test('Handle Dynamic Elements using XPath',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    for(let i=0;i<5;i++){
        const button:Locator = page.locator("//button[@name='start' or @name='stop']")
        await button.click()
        await page.waitForTimeout(2000)
    }
})

test('Handle Dynamic Elements using CSS',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    for(let i=0;i<5;i++){
        const button:Locator = page.locator("button[name='start'] ,button[name='stop']")
        await button.click()
        await page.waitForTimeout(2000)
    }
})

test('Handle Dynamic Elements using getByRole()',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    for(let i=0;i<5;i++){
        const button:Locator = page.getByRole('button',{name:/START|STOP/})
        await button.click()
        await page.waitForTimeout(2000)
    }
})

test.only('XPath Axes Demo',async ({page})=>{
    await page.goto('https://www.w3schools.com/html/html_tables.asp')
    //1. self axes
    const germanySelf:Locator = page.locator("//td[text()='Germany']/self::td");
    await expect(germanySelf).toHaveText('Germany')
    //2. Parent axes
    const germanyParent:Locator = page.locator("//td[text()='Germany']/parent::tr");
    //await expect(germanyParent).toContainText('Maria Anders')
    await expect(germanyParent).toContainText('Alfreds Futterkiste Maria Anders Germany')
    //3. Child axes
    const secondRow:Locator = page.locator("//table[@id='customers']/tbody/tr[2]/child::td")
    await expect(secondRow).toHaveCount(3)
    //4. Ancestor axes
    const ancestorAxes:Locator = page.locator("//td[text()='Germany']/ancestor::table")
    await expect(ancestorAxes).toHaveAttribute('id')
    //5. Descendant axes
    const descendants:Locator = page.locator("//table[@id='customers']/descendant::td")
    await expect(descendants).toHaveCount(18)
    //6. following axes
    const following:Locator = page.locator("//td[normalize-space()='Germany']/following::td[1]")
    await expect(following).toHaveText('Centro comercial Moctezuma')
    //7. following-sibling axes
    const sibling:Locator = page.locator("//td[normalize-space()='Maria Anders']/following-sibling::td")
    await expect(sibling).toHaveText('Germany')
    //8. preceding axes
    const preceding:Locator = page.locator("//td[normalize-space()='Germany']/preceding::td[1]")
    await expect(preceding).toContainText('Maria Anders')
    //9. preceding-sibling axes
    const precedingSibling:Locator = page.locator("//td[normalize-space()='Germany']/preceding-sibling::td")
    await expect(precedingSibling).toHaveCount(2)
    await expect(precedingSibling.nth(0)).toContainText('Alfreds Futterkiste')
    await expect(precedingSibling.nth(1)).toContainText('Maria Anders')
})