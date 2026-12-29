import{test,expect} from '@playwright/test'
test("DemoJQueryDatepicker",async({page})=>{
await page.goto("https://sdetqa.vercel.app/autoplay");
await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");

const datepicker = await page.locator("input#datepicker1");
await expect(datepicker).toBeVisible();



})