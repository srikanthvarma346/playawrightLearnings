import { test, expect, Expect } from '@playwright/test';

const pageUrl = "https://sdetqa.vercel.app/autoplay"

test.beforeEach("Launch Application",async({page})=>{

    await page.goto(pageUrl);


})
test.afterEach("close the Application",async({page})=>{
     //await page.close();

})
test("Verify the PageLoad Url",async({page})=>{
    await expect(page).toHaveURL(pageUrl)
    await expect(page.getByText('AutoPlay')).toBeVisible();



})
//three ways to select options from dropdowns
/*
1.select option using label
2.using attribute (if it is available in dom)
3.using index
 */
test("select singleSelectDropdown(country))",async({page})=>{
const selectCountry =page.locator("#country");
await expect(selectCountry).toBeVisible();
//Default select option should there or not checked//
await expect(selectCountry).toHaveValue('india');

// 3ways to select the options from dropdowns//
//select options by visible text/label====>(preferable one)//
 await selectCountry.selectOption({label:"Germany"})
 await expect(selectCountry).toHaveValue("germany");
 //await expect(selectCountry).toHaveText("Germany");it is used for only input boxes.....
 //select option by using value......
await selectCountry.selectOption({value:'uk'});
await expect(selectCountry).toBeVisible();
await expect(selectCountry).toHaveValue("uk");

//select by indexing ==>index value starts with '0'

await selectCountry.selectOption({index:0});
await expect(selectCountry).toHaveValue('india');
//using combination selecting by using value ==>text/label
selectCountry.selectOption({value:"usa",label:"USA"})
await expect(selectCountry).toHaveValue('usa');
//locator chaining  concept//
const countOption=selectCountry.locator('option'); 
await expect(countOption).toHaveCount(5);
//directly calling locator//
const directOption =page.locator("#country option");
await expect(directOption).toHaveCount(5);
//dynamically get the count .... 
const directvalue =await page.locator('#country option').count();
await expect(directvalue).toBe(5)


//Valiadate all options contains "Germany" in the list....//
const getOptionTexts =await countOption.allTextContents();
console.log(getOptionTexts);
expect(getOptionTexts).toContain("Germany");
for(const optionText of getOptionTexts){
    console.log(optionText);

}





})