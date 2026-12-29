import { test, expect } from '@playwright/test';

test.describe("TestSuite",()=>{

test.beforeEach('TC1:Launch the Application', async({ page }) => {
  //Launch the Application
  await page.goto('https://www.bstackdemo.com/');
//Verify the Url using toHaveURL Method...
  await expect(page).toHaveURL('https://www.bstackdemo.com/');
  //Check Logo is visible using Locator//
  const logo = page.locator('a[class*="Navbar_logo"]');
   await expect(logo).toBeVisible();
});

test("TC2: Interact with the 'Order by' Dropdown", async ({ page }) => {
  const orderByDropdown = page.locator('.sort select');
  await expect(orderByDropdown).toBeVisible();
  await expect(orderByDropdown).toBeEnabled();
 await orderByDropdown.selectOption({ index:1});
  await expect(orderByDropdown).toHaveValue('lowestprice');
});

test('TC3: Retrieve and Print Product Information', async ({ page }) => {
  // Using '.val' captures clean prices without installment subtext
  const productPrices = page.locator('.shelf-item__price .val');
  await expect(productPrices.first()).toBeVisible();

 const allProductPrices: string[] = await productPrices.allInnerTexts();
  console.log('No. of Products:', allProductPrices.length);
  console.log('All Product Costs:', allProductPrices);
  expect(allProductPrices.length).toBeGreaterThan(0);

 const products = page.locator(".shelf-item");
 await expect(products.first()).toBeVisible();

 const Allproducts: String[]= await products.allInnerTexts();
 const productNames: string[] = Allproducts.map(item => item.split('\n')[0].trim());
 console.log("No.of.Products",productNames.length)
 console.log(productNames)
for(let i=0;i<productNames.length;i++){
const Name = productNames[i].trim();
const Price = allProductPrices[i].trim();
console.log(`${i + 1}. ${Name} - ${Price}`);
}

});
test("TC4:Identify and Print the Highest Priced Product",async({page})=>{
const filterDropDown = page.locator(".sort select");
await filterDropDown.selectOption({ index: 1 });

const lowestCarditem = page.locator("div.shelf-item").first();
await expect(lowestCarditem).toBeVisible();

const LowestCardtitle = (await lowestCarditem.locator(".shelf-item__title").innerText()).trim();
console.log("LowestCardTitle is:", LowestCardtitle);

const lowestCardPrice = (
  await lowestCarditem.locator(".shelf-item__price").innerText()).trim();

console.log(`Lowest Priced Product: ${LowestCardtitle} | Price: ${lowestCardPrice}`);

})
})



