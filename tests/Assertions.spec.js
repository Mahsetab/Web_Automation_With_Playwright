const {test, expect}= require('@playwright/test')

test('AssertionsTest', async({page})=>{

//go to the url           Page has URL
await page.goto('https://demo.nopcommerce.com/register')


//expect(page).toHaveURL        Page has URL
await expect(page).toHaveURL('https://demo.nopcommerce.com/register')

//  expect(page).toHaveTitle            Page has title
await expect(page).toHaveTitle('nopCommerce demo store. Register')

//expect(page).toBeVisible
const logoElement = await page.locator('.header-logo')
await expect(logoElement).toBeVisible()

//expect(locator).toBeEnabled()          Raio/Checkbox is checked
const searchStoreBox = await page.locator('#small-searchterms')
await expect (searchStoreBox).toBeEnabled()

//check box
const maleCheckBox = await page.locator('#gender-male')
await maleCheckBox.click()
await expect (maleCheckBox).toBeChecked()

const mailInput = await page.locator('#Email')
await mailInput.fill('test@demo.com')
await expect (mailInput).toHaveValue('test@demo.com')





})