import { test,expect } from "@playwright/test";
 const pageUrl ="https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"

test.beforeEach("Launch the Application",async({page})=>{
    await page.goto(pageUrl);
    await expect(page).toHaveURL(pageUrl);





})
test("Login to the OrangeHrm Application",async({page})=>{
const usernamefield =page.locator("input[name='username']");
await expect(usernamefield).toBeVisible();
await usernamefield.fill("Admin");
const PasswordField = page.locator('input[name="password"]');
await expect(PasswordField).toBeVisible();
await PasswordField.fill("admin123");
const loginbutton =page.locator("button[type='submit']")
await expect(loginbutton).toBeVisible();
await loginbutton.click();
// await page.getByRole("link",{name:"Leave"}).nth(0);
// await expect(page.getByRole("link",{name:"Leave"}).nth(0)).toBeVisible();
await page.getByRole("link",{name:"PIM"}).click();
await page.locator(".oxd-select-text-input").nth(0).click();
const EmployeeStatusOptions=page.locator("div[role='listbox'] span");
await expect(EmployeeStatusOptions.first()).toBeVisible();

let count =EmployeeStatusOptions.count();
console.log("EmployeeStatusOptions count is:",await count);
const AllTextContent = await EmployeeStatusOptions.allTextContents();
console.log("Get All Text Content of DropDownOptions",await AllTextContent)




});






