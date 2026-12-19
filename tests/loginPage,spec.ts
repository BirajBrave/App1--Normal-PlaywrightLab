import{test, expect} from '@playwright/test';
test("User Login Successfully", async({page})=>{
    await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-login").click();
    await expect(page).toHaveURL("https://playwrightlab.github.io/login.html");
    await expect(page.getByTestId("login-title")).toHaveText("Welcome back");

    const emailAddress = page.getByTestId("login-email");
    const password = page.getByTestId("login-password");

    await emailAddress.fill("test@playlab.com");
    await password.fill("Password123");

    await page.getByTestId("login-submit").click();

    await expect(page.getByTestId("login-success")).toBeVisible();
    await expect(page.getByTestId("welcome-message")).toHaveText("Welcome back!");
    await expect(page.getByTestId("welcome-name")).toHaveText("Signed in as test@playlab.com");

    await page.getByTestId("logout-btn").click();
    await expect(page.getByTestId("welcome-name")).not.toBeVisible();

})

