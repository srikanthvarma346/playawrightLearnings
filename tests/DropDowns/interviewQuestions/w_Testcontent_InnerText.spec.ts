//innerText() VS innerContent()
//innerText()==>method return the visible innerText of an Element.
//inner content()==> it returns the text content of an element ,including hidden content .
import {test} from '@playwright/test';
test("Launch the Application DemoShop",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")

let products =await page.locator(".product-title");

console.log(await products.nth(1).innerText());//it return the text() only //it will exact character 
console.log(await products.nth(1).textContent());//it will return any spaces are  contain any characters also //it will return the junk characters text also
let  text = await products.nth(1).textContent(); //store it in varible 
 console.log(text.trim());//this should be a null if we define it the error will be remove
if(text!==null && text!==undefined){
    console.log(text.trim());
}
 
//? represent text is not null and undefined....(? is used for optional chaining)
console.log(text?.trim())

})