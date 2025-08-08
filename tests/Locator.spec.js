//const {test, expect} = require ('@playwright/test');
import {test,expect} from "@playwright/test"
import { log } from "console"


test("Locator ", async({page})=> {

    //go to the link
    await page.goto("https://demoblaze.com/")

    //click on the login button 
   await page.click('id=login2', 'siam')

   //username
    await page.fill('id=loginusername','test@123')


    //password
    await page.fill('id=loginpassword','test@123')

  //click on the login button --css

  await page.click("//button[normalize-space()='Log in']")


   // verify logout

   const  logOut =await page.locator('id=logout2')
   await expect(logOut).toBeVisible();


   await page.close();


 } )