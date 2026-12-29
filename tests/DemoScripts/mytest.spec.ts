import { test,expect } from '@playwright/test';

//syntax
/*
test("title",async({page})=>{

});
*/

test("VerifyTitle Of the Application:",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await expect(page).toHaveTitle("Demo Web Shop")
  

});