import { test,expect } from "@playwright/test";
const BaseUrl = "https://demowebshop.tricentis.com/";

//to create a test suite we use describe block...//
test.describe("cssLocatorsDemostration",()=>{
test.beforeEach("verify the BaseUrl",async({page})=>{
await page.goto(BaseUrl);

})
test.afterEach("close the Browser",async({page})=>{
await page.close()

})
test("1.Verify the WebPage logo",async({page})=>{
    const locateLogo =page.locator('img[alt="Tricentis Demo Web Shop"]')
    await expect(locateLogo).toBeVisible();


})
test("2.verify element is searchElement using id",async({page})=>{
  const searchbox = page.locator("css= #small-searchterms");
  await expect(searchbox).toBeVisible();
  await searchbox.fill('14.1-inch Laptop')
  const searchButton= page.locator('input.button-1.search-box-button');
     await expect(searchButton).toBeVisible();
     await expect(searchButton).toHaveText('Search');
     await searchButton.click();
     await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop");
    


  })
  test("3.verify the element Css-Selector using class",async({page})=>{
    const searchBox =page.locator("input.ui-autocomplete-input");
    await expect(searchBox).toBeVisible();
    await searchBox.fill("Build your own cheap computer");

   const searchButton = page.locator("input.button-1.search-box-button");
   await  expect(searchButton).toBeVisible();
   await  expect(searchButton).toHaveText('Search');
   await searchButton.click();
   await page.waitForTimeout(5000);
   await expect(page.locator('h2.product-title a')).toHaveText("Build your own cheap computer")
   


  })
  test("4.verify the element Css-Selector using Attribute",async({page})=>{
    const searchBox =page.locator("[name='q']");
    await expect(searchBox).toBeVisible();
    await searchBox.fill("$25 Virtual Gift Card");

   const searchButton = page.locator("input[value='Search']");
   await  expect(searchButton).toBeVisible();
   await  expect(searchButton).toHaveText('Search');
   await searchButton.click();
   await page.waitForTimeout(5000);
   await expect(page.locator('h2[class="product-title"] a[href="/25-virtual-gift-card"]')).toHaveText("$25 Virtual Gift Card");
   


  })
    test("5.verify the element Css-Selector using class and Attribute",async({page})=>{
    const searchBox =page.locator("input.search-box-text[name='q']");
    await expect(searchBox).toBeVisible();
    await searchBox.fill("Simple Computer");

   const searchButton = page.locator("input.search-box-button[value='Search']");
   await  expect(searchButton).toBeVisible();
   await  expect(searchButton).toHaveText('Search');
   await searchButton.click();
   await page.waitForTimeout(5000);
   await expect(page.locator("h2.product-title a[href='/simple-computer']")).toHaveText("Simple Computer");
   
//Simple Computer

  })

});