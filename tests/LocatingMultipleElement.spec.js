import {test, expect}  from '@playwright/test'

test("LocatingMultipleElement ", async({page})=> {

    await page.goto ('https://demoblaze.com/index.html')


  //locate all the products displayed on home page

  page.waitForSelector("/div[@id='tbodyid']//div/h4/a")


  
   const products = await page.$$("//div[@id='tbodyid']//div/h4/a")
   //loop
   for(const product of products)
   {
        const productName= await products.textContent();
        console.log(productName)


   }






})