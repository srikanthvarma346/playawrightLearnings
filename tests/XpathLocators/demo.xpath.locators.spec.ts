import { test, expect, Expect } from '@playwright/test';
const webShopURl = "https://demowebshop.tricentis.com/";

test.beforeEach("1.launch the Application using URl",async({page})=>{
  await page.goto(webShopURl);
})
test.afterEach("2.close the Application",async({page})=>{
 await page.close();
})
test("3.Verify the logo image of webShopApplication",async({page})=>{
  //using relative xpath xpath to locate elements//
  const relativeLocator=page.locator("//img[@alt='Tricentis Demo Web Shop']")
  await expect(relativeLocator).toBeVisible();


})

test("4.contains()tosearchelements",async({page})=>{
   // page.goto(webShopURl);
   //using relative xpath xpath to locate elements//
  const searchBox = page.locator("//input[@id='small-searchterms']");
  await expect(searchBox).toBeVisible();
  await searchBox.fill("14.1-inch Laptop");
   const searchButton =page.locator("//input[@value='Search']");
   await searchButton.click();
    const productlink =page.locator("//h2[@class='product-title']//a[contains(@href, '141-inch-laptop')]");
  //"//h2[@class='product-title']//a[contains(@href, '141-inch-laptop')]"
  await expect(productlink).toBeVisible();
  await expect(productlink).toHaveText("14.1-inch Laptop");

  })
  test("5.compare the list of products",async({page})=>{
   // page.goto(webShopURl);
   //using relative xpath xpath to locate elements//
  const relativeLocator=page.locator("//img[@alt='Tricentis Demo Web Shop']")
  await expect(relativeLocator).toBeVisible();
  const products =page.locator("//h2//a[contains(@href, 'computer')]");
  
  console.log("products count is:",await products.count());
  expect(await products.count()).toBeGreaterThan(0);
  console.log("First product in products is:",await products.first().textContent())
  console.log("last product in products is:",await products.last().textContent())
  console.log("nth product in products is:",await products.nth(2).textContent())
  console.log("All the products in the list",await products.allTextContents())
   // products.click();//Error:strict mode violiation if we apply click action to a group of elements
  await products.nth(0).click();

})

  test("6.Xpath using starts-with()method to find element",async({page})=>{
  //Build 
  //href="/build-your-cheap-own-computer"
  const listOfProducs =page.locator("//h2//a[starts-with(@href,'/build')]");
 // await page.goBack();
 
  console.log("count of product starts with Build:",await listOfProducs.count());
  console.log("firstelement :",await listOfProducs.first().textContent());
  console.log("last Element:",await listOfProducs.last().textContent());
  console.log("nth()=>Element:",await listOfProducs.nth(1).textContent());
  console.log("All Elements:",await listOfProducs.allTextContents());
  const count = await listOfProducs.count();
  expect(count).toBeGreaterThan(0);
})
test("7 xpath starts with text()method:",async({page})=>{
let registerLink =page.locator("//a[text()='Register']");
console.log("Get link Text:",await registerLink.innerText());
//await registerLink.click();
let loginlink =page.getByRole('link',{name:'Log in'});
console.log(await loginlink.innerText());
await expect(loginlink).toBeVisible();
await loginlink.click();
console.log("clicked login");


})
test("xpath using method last()",async({page})=>{
  const costumerServiceCount= page.locator("//div[@class='column customer-service']//li[last()]")
  console.log(await costumerServiceCount.innerText());
  //await expect(costumerServiceCount).toBeVisible();
  console.log("totalcount:",await costumerServiceCount.count())
  // await costumerServiceCount.last().click();
  // console.log("last link clicked");



})
test("xpath using method position()",async({page})=>{
  const position = page.locator("//div[@class='column customer-service']//li[position()=4]")
  console.log(await position.innerText());
  //await expect(costumerServiceCount).toBeVisible();
  console.log("totalcount:",await position.count())
  // await costumerServiceCount.last().click();
  // console.log("last link clicked");
 //  expect(await position).toBe("Recently viewed products");


})
