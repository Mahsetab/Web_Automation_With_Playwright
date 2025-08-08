const {test, expect}= require('@playwright/test')

test('InputBox', async({page})=>{

//go to the url           Page has URL
await page.goto('https://testautomationpractice.blogspot.com/')

//name
await expect(await page.locator("//input[@id='name']")).toBeVisible();  //visible or not
await expect(await page.locator("//input[@id='name']")).toBeEmpty();   //empty or not
await expect(await page.locator("//input[@id='name']")).toBeEditable(); //edit
await expect(await page.locator("//input[@id='name']")).toBeEnabled(); //enable

await page.locator("//input[@id='name']").fill('siam')

//Email

await expect(await page.locator("//input[@id='email']")).toBeVisible();  //visible or not
await expect(await page.locator("//input[@id='email']")).toBeEmpty();   //empty or not
await expect(await page.locator("//input[@id='email']")).toBeEditable(); //edit
await expect(await page.locator("//input[@id='email']")).toBeEnabled(); //enable

await page.locator("//input[@id='email']").fill('siam@gmail.com')


//phone

await expect(await page.locator("//input[@id='phone']")).toBeVisible();  //visible or not
await expect(await page.locator("//input[@id='phone']")).toBeEmpty();   //empty or not
await expect(await page.locator("//input[@id='phone']")).toBeEditable(); //edit
await expect(await page.locator("//input[@id='phone']")).toBeEnabled(); //enable

await page.locator("//input[@id='phone']").fill('123456789')




await page.waitForTimeout(5000); // wait for 5seconds


})