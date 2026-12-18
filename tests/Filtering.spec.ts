import { test, expect, Locator } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')
})


test('Playwright filters', async ({ page }) => {
    //1- Verify Add to cart for Product2
    const product2AddToCartButton = page.getByRole('listitem')
        .filter({ hasText: 'Product 2' }).getByRole('button', { name: 'Add to cart' })
    await expect(product2AddToCartButton).toBeVisible()
    await product2AddToCartButton.click();
    //2 - count items not having out of stock
    const instock: Locator = page.locator('.card').nth(1).getByRole('listitem')
        .filter({ hasNotText: 'Out of stock' })
    console.log(`Count of instock items are: ${await instock.count()}`)
    //3 - count items in stock
    const stock: Locator = page.getByRole('listitem').filter({ hasText: 'In stock' })
    console.log(`Count of instock items are: ${await stock.count()}`)
    //4 - Verify elements using data-testid
    const apple: Locator = page.getByTestId('apple')
    const banana: Locator = page.getByTestId('banana')
    const orange: Locator = page.getByTestId('orange')
    await expect(apple).toBeVisible()
    await expect(banana).toBeVisible()
    await expect(orange).toBeVisible()
    await expect(apple).toContainText('apple')
    await expect(banana).toContainText('banana')
    await expect(orange).toContainText('orange')
    //5 - first(), last() and nth()
    const fruits: Locator = page.locator('li[data-testid]')
    console.log('first element of fruits:', await fruits.first().innerText())
    console.log('last element of the fruits:', await fruits.last().innerText())
    console.log('nth element of the fruits: ', await fruits.nth(2).innerText())
    //6 - Chaining Filters - Find say good bye button for john
    const johnGoodBye: Locator = page.getByRole('listitem')
        .filter({ hasText: 'John' }).getByRole('button', { name: 'Say goodbye' })
    await expect(johnGoodBye).toBeVisible()
    await expect(johnGoodBye).toHaveText('Say goodbye')
    //7 - say hello to mary
    const marySayHello: Locator = page.getByRole('listitem')
        .filter({ hasText: 'Mary' }).getByRole('button', { name: 'Say hello' })
    await expect(marySayHello).toBeVisible()
    await expect(marySayHello).toHaveText('Say hello')
    //8 - Matching multiple locators using .and()
    //find subscribe buttons using multiple conditions
    //role='button' and have title="Subscribe"
    const subscribeButtons = page.getByRole('button')
        .and(page.getByTitle('Subscribe', { exact: true }))
    console.log('count of subscribe buttons are:', await subscribeButtons.count())
    await expect(subscribeButtons).toHaveCount(2)
    await expect(subscribeButtons.first()).toBeVisible()
    await expect(subscribeButtons.last()).toBeVisible()

    //9 - Find "Details" button for done tasks
    const done = page.getByRole('listitem').filter({ hasText: 'done' })
        .getByRole('button', { name: 'details' })
    await expect(done).toHaveCount(2)

    //10 - verify stock status count
    const instockItems: Locator = page.getByRole('listitem')
        .filter({ hasText: 'In stock' })
    const outofStockItems = page.getByRole('listitem')
        .filter({ hasText: 'Out of stock' })
    await expect(instockItems).toHaveCount(3)
    await expect(outofStockItems).toHaveCount(2)

    //11 - Count "Say hello" buttons for John
    const johnSayHello = page.getByRole('listitem').filter({hasText:'John'})
            .getByRole('button',{name:'Say hello'})
    await expect(johnSayHello).toHaveCount(1)

    //12 - Count "Say goodbye" buttons for Mary
    const maryGoodBye = page.getByRole('listitem').filter({hasText:'Mary'})
            .getByRole('button',{name:'Say goodbye'})
    await expect(maryGoodBye).toHaveCount(1)

    //13 - Count all buttons for John
    const johnButtons = page.getByRole('listitem').filter({hasText:'John'})
        .getByRole('button')
    await expect(johnButtons).toHaveCount(2)

    //14 - Find "Unsubscribe" button
    const UnsubscribeButton = page.getByRole('button').and(page.getByTitle('Unsubscribe'))
    await expect(UnsubscribeButton).toContainText('Unsubscribe')

    //15 - Find "details" button for pending tasks
    const pendingTasks = page.getByRole('listitem')
            .filter({hasText:'pending'}).getByRole('button',{name:'details'})
    await expect(pendingTasks).toHaveCount(1)

    //16 - Find tasks not marked "done"
    const notDone = page.locator('.card').nth(5).getByRole('listitem').filter({hasNotText:'done'})
    await expect(notDone).toHaveCount(2)

    //17 - Verify Product 2 button
    const product2Button = page.getByRole('listitem').filter({hasText:'Product 2'})
            .getByRole('button')
    await expect(product2Button).toBeVisible()
    await expect(product2Button).toHaveText('Add to cart')
})