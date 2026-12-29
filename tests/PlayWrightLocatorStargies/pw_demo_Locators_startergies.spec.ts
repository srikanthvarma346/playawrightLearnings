import { test,expect } from '@playwright/test';
test("playwright locators",async({page})=>{
await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');
const projectlink =page.getByRole("link",{name:'Projects'});
await expect(projectlink).toBeVisible;
const reportsLink=page.getByRole("link",{name:'Reports'});
await expect(reportsLink).toBeVisible();
await reportsLink.click();
const signinButton =page.getByRole("button",{name:'Sign In'});
await expect(signinButton).toBeVisible;
await signinButton.click();
//getByText()=> is used for non-interacitive elements 
//those are static elements which are not interactive like div,span,p ..etc....,
//interactive elements are like button,area attributes tag starts with a,input use role locators

//const staticTextElements =page.getByText("Welcome, John! 👋");

//const staticTextElements =page.getByText("Welcome, John! ",{exact:false})// this is not working
//const staticTextElements =page.getByText("Welcome, John! ",{exact:true})//this is not working
const staticTextElements =page.getByText("Welcome, John! 👋",{exact:true})//exact is by default it is getting but here we mention
await expect(staticTextElements).toBeVisible();

//to find the element using by label test ==>getByLabel();
//when we use:it is ideal for form fields with visible labels...

//const firstnameLabel =page.getByLabel("First Nam",{exact:false});//it will pass the condiation
//const firstnameLabel =page.getByLabel("FirstName",{exact:false}); //it will fail the condiation
const firstnameLabel =page.getByLabel("First Name",{exact:false});
await expect(firstnameLabel).toBeVisible();
await firstnameLabel.fill("srikanthvarma");
//getByPlaceholder()=>locate an element by using placeholderText..
//Best for input which have placeholder without using labels..
const SearchTests_Text = page.getByPlaceholder('Search tests...');
 await expect(SearchTests_Text).toBeVisible();
 await SearchTests_Text.fill("locatorTests");
 //getByAltText()==> it is used  to locate or find alt text images or logo...
 //which is having alt="sometext"... basically by using images find...
 //it is helping to find the alt text images or logo...

await expect( page.getByAltText("Test automation icon")).toBeVisible();

//getByTitle()=>locate the element  is having title attribute
//when we use ==>it is using when the element is having meaningful title attribute
const TotalRunsScored =page.getByTitle("Total test runs")

await expect(TotalRunsScored ).toBeVisible();
await expect(TotalRunsScored ).toHaveText('4,821Total Runs');
await expect(TotalRunsScored ).toContainText('4,821');


//getByTestID()==>locate the elements using testID...
//locate the element by using data-testid (other attributes can be configured..)
//when to use: when text or rolebased locators are unstable or not suitable ..
//if any test attribute change we go to config file inside and in use we add that id without change test script....
//it only work for test id's not other elements...
//if testid changed in oneplace we have another test id attribute if we write script it wont work 
//why because we use change test id in config file use code inside so it will not work...and not reflet ....
//we want to change all the test id inside the code where it is locted in code.... 
const ProPlanButton = page.getByTestId("add-to-cart-pro");
await expect(ProPlanButton).toBeVisible();
await ProPlanButton.click();



})

