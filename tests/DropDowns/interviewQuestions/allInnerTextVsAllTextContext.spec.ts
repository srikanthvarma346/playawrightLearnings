import {test} from '@playwright/test';
test("Launch the Application DemoShop",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")

let products =await page.locator(".product-title");
console.log(await products.allInnerTexts());
console.log(await products.allTextContents());

let productsname =await products.allTextContents();

let productNameTrimmed = await productsname.map((text)=>text.trim());
console.log(productNameTrimmed);
// let productsTrimmed =await productsname.map((text)=>text?.trim());
// console.log(productsTrimmed);

//all()==>it convert locator to locator array =>locator[]
//returns array of locators
//return array of locators (store locator of products )/convert locator to array locator//
//let product =await page.locator(".product-title");
console.log(await products.nth(1).innerText())
let allproductLocators =await products.all();
console.log(await allproductLocators[0].innerText());
console.log(await allproductLocators[1].innerText());
console.log(await allproductLocators[2].innerText());
console.log(await allproductLocators[3].innerText());
for( const prodloc of allproductLocators){
    console.log("All Product Locators list ",await prodloc.innerText())

}

 
});