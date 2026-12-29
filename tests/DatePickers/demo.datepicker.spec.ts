import{test,expect,Page} from '@playwright/test'
async function SelectDate(page:Page,targetMonth:String,targetday:String,targetyear:String,isFuture:Boolean){
while(true){
const currentMonth = await page.locator('.ui-datepicker-month').innerText();
const currentYear = await page.locator('.ui-datepicker-year').innerText();

if(currentMonth===targetMonth&&currentYear ===targetyear){
   break;

}
if(isFuture){
   await page.locator(".ui-datepicker-next").click();
}else{

   await page.locator(".ui-datepicker-prev").click();
}
}
//select date.....
const dates = await page.locator("table.ui-datepicker-calendar td").all();

/*
for (const date of dates){
const dayText = await date.innerText();
if(dayText === targetdate){
    await date.click();
    break;

}

}
*/
//single statement Alternative..//
  await page.locator("table.ui-datepicker-calendar td",{hasText:targetday}).first().click()



}
test("DemoJQueryDatepicker",async({page})=>{
await page.goto("https://sdetqa.vercel.app/autoplay");
await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");

const datepicker = await page.locator("input#datepicker1");
await expect(datepicker).toBeVisible();
//concpet use to fill direct the date in input passing mm/dd/yyyy...
// await datepicker.fill("12/29/2026");
//Select date through calender without fill input field....
//click on DateInputField....
await datepicker.click()
//Target date(Past/future)
const targetyear = '2030';
const targetMonth = 'March';
const targetday= '15';
//selectdate from calender..
//calling reusable function to select date 
await SelectDate(page,targetMonth,targetday,targetyear,true);// past ==true //future=false
//Expected Date in the format...
await expect(datepicker).toHaveValue("03/15/2030")//(mm/dd/yyyy)



await page.waitForTimeout(2000);


})