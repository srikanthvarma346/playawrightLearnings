import { test, expect, Expect } from '@playwright/test';

const pageUrl = "https://sdetqa.vercel.app/autoplay"
test.describe("Test Suite",()=>{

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
test.only("TestCases-3:Sorted Dropdown Validation",async({page})=>{
    //capture all the dropdown options
   const dropdownOptions = await page.locator('#sorted')
  const optionalText = await dropdownOptions.allTextContents();
   console.log(optionalText);
  // creating Original Array to store dropdownOptions//
     const OriginalArray=optionalText;
    console.log("OriginalArray :",OriginalArray)
//sort the list options//
const sortedList = [...optionalText].sort();
console.log("OriginalArray:",OriginalArray);
console.log("SortedArray:",sortedList);
expect(OriginalArray).toEqual(sortedList);

})
test("TestCases-4:UnSorted Dropdown Validation",async({page})=>{
    //capture all the dropdown options
   const dropdownOptions = await page.locator('#colors  option')
   const optionalText = await dropdownOptions.allTextContents();
   console.log(optionalText);
  // creating Original Array to store dropdownOptions//
     const OriginalArray=optionalText;
    console.log("OriginalArray :",OriginalArray)
//sort the list options//
//const sortedList = optionalText.sort();//this is wrong to sort an array
const sortedList = [...optionalText].sort();//this is right process to sort any arry original array values are exact same duplicate changes also according to order
console.log("OriginalArray:",OriginalArray);
console.log("SortedArray:",sortedList);
expect(OriginalArray).toEqual(sortedList);

})
})