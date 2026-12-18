import {expect,test,Locator} from '@playwright/test'

test('Comparing methods',async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    const products:Locator = page.locator('.product-title')
    //1) innerText() vs TextContent
    console.log(await products.nth(1).innerText());//14.1-inch Laptop
    //Note: innerText() -> extracts the plain text and eliminates the Whitespaces and line break
    console.log(await products.nth(1).textContent())//            14.1-inch Laptop

    //2 For Loop
    const count:number = await products.count()
    console.log('Printing all products using loop')
    for(let i=0;i<count;i++){
        console.log(await products.nth(i).innerText())
    }

    //3 allInnerText() vs allTextContents()
    const arrayProducts:string[] = await products.allTextContents();
    arrayProducts.forEach(product => console.log(product.trim()))
    const arr1:string[] = arrayProducts.map(product =>product.trim())
    console.log(arr1)
    console.log(await products.allInnerTexts())

    //4) all() - returns array of locators, converts Locator type to Locator[]
    const productLocators:Locator[] = await products.all()
    console.log(productLocators)
})