import { test, expect, Expect } from '@playwright/test';
const pageUrl = "https://sdetqa.vercel.app/autoplay";
test.describe("DataFormValidation",()=>{

test.beforeEach(async({page})=>{

    await page.goto(pageUrl);

    //await expect(page.getByText("AutoPlay")).toBeVisible();
})
test.afterEach("close the Browser",async({page})=>{
    //await page.close();

})
test("TestCase1:Page Load Validation",async({page})=>{
    //step1.verify the page is loading or not ...
    await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay")
    //step2.Autoplay logo or heading  is visible on the page or not 
    await expect(page.getByText("AutoPlay")).toBeVisible();

})
test("Tc2-Input Fields Validation",async({page})=>{
    //locators of  fullname,email,phonenumber,address
const fullnameField =page.locator("input#name");
const emailfield =page.getByPlaceholder("john@example.com");
const phoneNumberfield = page.getByLabel("Phone");
const addressfield= page.getByLabel("Address");

//step1:"full name" should be visible and enabled 
await expect(fullnameField).toBeVisible();
await expect(fullnameField).toBeEnabled();
//fill the fullname field with "John Canedy" 
//await fullnameField.fill("John Canedy");
//verify it is matching or not  using toHaveValue()method...
//await expect(fullnameField).toHaveValue("John Canedy")
//verify maximum length is 15....
//await expect(fullnameField).toHaveAttribute("maxlength","15");

//step1: "Email"should be visible 
await expect(emailfield).toBeVisible();
//step2:Enter "tester@example.com" Value should match input
//await emailfield.fill("tester@example.com")
//step3:check filling value is matching or not ....
//await expect(emailfield).toHaveValue("tester@example.com");

// "phone"should be visible and enabled 

await expect(phoneNumberfield).toBeVisible();
//phoneNumberfield.fill("+91 1234567898");
//await expect(phoneNumberfield).toHaveValue("+91 1234567898");

// "Address"should be visible and enabled 
await expect(addressfield).toBeVisible();
//addressfield.fill("H.No:111 \n lingampally ,123Main St, City");
//await expect(addressfield).toHaveValue("H.No:111 \n lingampally ,123Main St, City");
await page.waitForTimeout(2000);


})
test("TC3.Radio Button (Gender) Validation",async({page})=>{

//male button should be verified to be visible or not 
const MaleRadioButton = page.getByLabel("Male",{exact:true});
await expect(MaleRadioButton).toBeVisible();
//female button should is verified to be visible or not 
const femaleRadioButton =page.getByLabel("Female",{exact:true});
await expect(femaleRadioButton).toBeVisible();
//select female radio button and verify
await femaleRadioButton.check();
// verify "female radio button" is checked or not and  "male radio button" is un checked or not.
await expect(femaleRadioButton).toBeChecked();
await expect(MaleRadioButton).not.toBeChecked();
//await page.waitForTimeout(2000);



})
test("TC4.Checkbox (Days) Validation",async({page})=>{
const day7 = page.getByLabel("Sun",{exact:true})
//await expect(day7).toBeVisible();
//await day7.check();
await day7.setChecked(true)
await expect(day7).toBeChecked()
await page.waitForTimeout(2000);

//select all the checkboxes(Mon-to-Sun)
 const alldays = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const allcheckBoxes=alldays.map((day7)=>{
return page.getByLabel(day7);

})
for(const checkboxes of allcheckBoxes){
    await checkboxes.check()
   await expect(checkboxes).toBeChecked();
}

 
//using for loop 
for(const day of alldays ){
    const allcheckbox = page.getByLabel(day)
    await allcheckbox.check();
    await expect(allcheckbox).toBeChecked();
}
//Uncheck last 3 (Fri, Sat, Sun) 
for(const uncheckday of ['Fri','Sat','Mon']){
    const uncheckBox = page.getByLabel(uncheckday)
    await uncheckBox.uncheck()
     await expect(uncheckBox).not.toBeChecked();
}

//Toggle all checkboxes Checked → unchecked, unchecked →checked
for(const days of alldays){
    const checkBox = page.getByLabel(days);
    if(await checkBox.isChecked()){
        checkBox.uncheck();
        await expect(checkBox).not.toBeChecked();
    }else{
        checkBox.check();
        await expect(checkBox).toBeChecked();
    }
        const indexing =[1,3,6];
        for(const i of indexing){
        await allcheckBoxes[i].check();
        await expect(allcheckBoxes[i]).toBeChecked();
    }

    
    
        
        
    
    
   
}



})
test("Submit Button Validation",async({page})=>{
// S.No Steps                     Expected Result
// 21 Locate Submit button       Button should be visible
// 22 Click on Submit button     Button should be clickable
// 23 Verify button state        Button should remain enabled



const DataFormsubmitButton = await page.getByRole('button', { name: 'Submit' }).first();
await expect(DataFormsubmitButton).toBeVisible();
await DataFormsubmitButton.click();
await expect(DataFormsubmitButton).toBeEnabled();






})






})




