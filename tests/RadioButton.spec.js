const {test, expect}= require('@playwright/test')

test('RadioButton', async({page})=>{

//go to the url           Page has URL
await page.goto('https://testautomationpractice.blogspot.com/')

///radio button

await page.locator("//input[@id='male']").check(); //male
await expect (await page.locator("//input[@id='male']")).toBeChecked();
await expect (await page.locator("//input[@id='male']").isChecked()).toBeTruthy();



await expect (await page.locator("//input[@id='female']").isChecked()).toBeFalsy();   //female



await page.waitForTimeout(10000); // wait for 5seconds


})