import { test,Expect } from "@playwright/test";
const BaseUrl = "https://sauce-demo.myshopify.com/";
test.beforeEach("verify the page is launch or not ",async({page})=>{
    await page.goto(BaseUrl);



})
test.afterEach("close the Application",async({page})=>{
await page.close();

})
