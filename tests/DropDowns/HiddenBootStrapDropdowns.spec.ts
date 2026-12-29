import { test,expect } from "@playwright/test";

const pageUrl = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";


test.beforeEach("Launch OrangeHrmApplication",async({page})=>{
page.goto(pageUrl);
await expect(page).toHaveURL(pageUrl);
await expect(page.getByRole("heading",{name:'Login'})).toBeVisible();


})

test("Login OrangeHrm Application",async({page})=>{
   // Enter UserName as "Admin"
await page.getByPlaceholder("Username").fill("Admin");
   await expect(page.getByPlaceholder("Username")).toHaveValue("Admin");
   //Enter Password as "admin123"
   await page.getByPlaceholder("Password").fill("admin123");
   await expect(page.getByPlaceholder("Password")).toHaveValue("admin123");
   
   const loginButton = page.locator('button[type="submit"]').click();
   await expect(page.getByRole('link',{name:'PIM'})).toBeVisible();
   await page.getByRole('link',{name:'PIM'}).click();
   //find the jobtitle Dropdown and click on it//
   
   const jobtitleDropdown=  page.locator('form i').nth(2);
   await expect(jobtitleDropdown).toBeVisible();
   await jobtitleDropdown.click();

//get the list of elements hiddens in the jobtitle dropdown..//
const options =page.locator("div[role='listbox'] span");
//first element is to be visible 
await expect(options.first()).toBeVisible();

//check the options count 
const count = await options.count();
console.log("No of options in the dropdown",count);
//get text for all the content in the list 

const allTextOptions = await options.allTextContents();
console.log("get All Text Options in Dropdown",allTextOptions);
//using for loop  iterate through loop by each one and print options
for(let i=0;i<count;i++){
   const option = await options.nth(i);
  const optionalText = await option.textContent();
  console.log(optionalText);
  if( optionalText =='Chief Executive Officer'){
   await option.click();
   break;

  }

}
//verification selected //
await expect(page.locator("div.oxd-select-text-input").nth(2)).toHaveText("Chief Executive Officer");

})
test("Verify the subunit options in the list and select option in list",async({page})=>{
const subunitdropdown =page.locator('form i').nth(3);
await subunitdropdown.click();


const subunitOptions = page.locator("div[role='listbox'] span");
//to check it is visiblethe options in the list 
await expect(subunitOptions.first()).toBeVisible();

})








