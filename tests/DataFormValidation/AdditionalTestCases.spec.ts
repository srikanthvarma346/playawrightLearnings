
import {test,expect, errors}from '@playwright/test';
const pageUrl = "https://sdetqa.vercel.app/autoplay";

test.beforeEach("Launch the Application",async({page})=>{
   await page.goto(pageUrl);

})
test("TC1.Page Load Validation",async({page})=>{
await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay")
await expect(page.getByText("AutoPlay")).toBeVisible();


})
// S.No Steps                                           Expected Result
// 24 Leave all fields empty and click Submit       Validation message should appear (if implemented)
// 26 Enter more than 15 chars in name              Input should be restricted
test("TC2:Leave all fields empty and click Submit",async({page})=>{
const fullNameField =page.getByPlaceholder('John Doe',{exact:true});
await expect(fullNameField).toBeVisible();
await fullNameField.fill('');


const EmailField = page.getByPlaceholder('john@example.com',{exact:true})
await expect(EmailField).toBeVisible();
await EmailField.fill('');


const phoneField = page.getByPlaceholder('+1 234 567 890');
await expect(phoneField).toBeVisible();
await phoneField.fill('')


const AddressField = page.getByLabel('Address');
await expect(AddressField).toBeVisible();
await AddressField.fill('')


 const MaleRadio = page.getByLabel("Male",{exact:true});
await expect(MaleRadio).toBeVisible();




const FemaleRadio = page.getByLabel("Female",{exact:true});
await expect(FemaleRadio).toBeVisible();


const SubmitButton = page.getByRole('button',{name:'Submit'}).first();
await SubmitButton.click();
const formErrorMessage = page.locator("#formErrors");
await expect(formErrorMessage).toBeVisible();
await expect(formErrorMessage).toContainText("Please fix the following:")




})
// S.No Steps                                     Expected Result
// 25 Enter invalid email format                    Error should be shown
// 26 Enter more than 15 chars in name              Input should be restricted
test.only("TC3.Enter invalid email format ",async({page})=>{
    const fullNameField =page.getByPlaceholder('John Doe',{exact:true});
await expect(fullNameField).toBeVisible();
await fullNameField.fill('sajitha');


const EmailField = page.getByPlaceholder('john@example.com',{exact:true})
await expect(EmailField).toBeVisible();
await EmailField.fill('abcde.abcde.com');


const phoneField = page.getByPlaceholder('+1 234 567 890');
await expect(phoneField).toBeVisible();
await phoneField.fill('7010101012')


const AddressField = page.getByLabel('Address');
await expect(AddressField).toBeVisible();
await AddressField.fill('11-2-2233333 \n kothapet \n Hyderabad')


 const MaleRadio = page.getByLabel("Male",{exact:true});
await expect(MaleRadio).toBeVisible();


const FemaleRadio = page.getByLabel("Female",{exact:true});
await expect(FemaleRadio).toBeVisible();
await FemaleRadio.click();
await expect(FemaleRadio).toBeChecked();

const SubmitButton = page.getByRole('button',{name:'Submit'}).first();
await SubmitButton.click();
const ErrorMessage = page.locator("#formErrors");
await expect(ErrorMessage).toBeVisible();
await expect(ErrorMessage).toContainText("Please fix the following:")
    


})
test("TC.4 Enter more than 15 chars in name",async({page})=>{
    const fullNameField =page.getByPlaceholder('John Doe',{exact:true});
await expect(fullNameField).toBeVisible();
await fullNameField.fill('SrikanthVarma.S');
await expect(fullNameField).toHaveValue('SrikanthVarma.S')
await expect(fullNameField).toHaveValue(/.{15}/)



})
  // S.No Steps                                Expected Result
//27 Enter alphabets in phone field               Should be restricted (if validation exists)
test("TC.5 Enter alphabets in phone field ",async({page})=>{

    const phoneField = page.getByPlaceholder('+1 234 567 890');
await expect(phoneField).toBeVisible();
await phoneField.fill('1234aaaa567')
await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/);

 
})