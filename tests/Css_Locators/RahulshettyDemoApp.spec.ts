import { test,expect } from '@playwright/test';
test.beforeEach("LoginPage the Application BeforeTest",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

})

test.afterEach("AfterTest the LoginPage close the Application",async({page})=>{
await page.close();

})

test("verifyLoginPage",async({page})=>{
    await expect(page).toHaveTitle(/OrangeHRM/)
    const logo = page.getByAltText("company-branding");
    await expect(logo).toBeVisible();
    
    const emailinputField = page.getByPlaceholder('Username');
    await expect(emailinputField).toBeVisible();
    await emailinputField.fill("Admin");
    const passwordfiled = page.getByPlaceholder('Password');
    await expect(passwordfiled).toBeVisible();
    await passwordfiled.fill("admin123");
    const loginButton = page.getByRole("button",{name:" Login "});
    await expect(loginButton).toBeVisible();
    await loginButton.click();
    // const forgotpasswordLink = page.getByText("Forgot your password? ");
    // await expect(forgotpasswordLink).toBeVisible();
    // await forgotpasswordLink.click();
   

    
})
