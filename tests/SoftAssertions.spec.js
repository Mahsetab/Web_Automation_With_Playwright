const {test, expect}= require('@playwright/test')

test('SoftAssertions', async({page})=>{

//go to the url           Page has URL
await page.goto('https://demoblaze.com/')

// //Hard Assertions

// await expect(page).toHaveTitle('STORE')
// await expect(page).toHaveTitle('https://demoblaze.com/')


//Soft Assersation

await expect.soft(page).toHaveTitle('STORE123')
await expect.soft(page).toHaveURL('https://demoblaze.com/')




})