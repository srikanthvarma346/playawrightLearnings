import { test,expect } from "@playwright/test";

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
test("Verify the Multi Select Dropdown (Colors)",async({page})=>{
    const multicolorOption =page.locator('#colors');
    await expect(multicolorOption).toBeVisible();
    await expect(multicolorOption).toHaveValue('blue');

//intial select value blue has the first selected value include in the  first select option
// await multicolorOption.selectOption([{label:'Red'},{label:'Green'},{label:'Yellow'}]);
 
 //select multiple options By values ....
// await multicolorOption.selectOption([{value:"red"},{value:"green"},{value:"yellow"}]);
 
 //(1)value="red" (2)value="green" (3)value="yellow"

 //select mulpleOptions BY indexing

 const locatorindexing = page.locator("#colors  option");
 console.log(await locatorindexing.count());
await expect(locatorindexing).toHaveCount(4);
await multicolorOption.selectOption([{index:0},{index:2},{index:3}])



})