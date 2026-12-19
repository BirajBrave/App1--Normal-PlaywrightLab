import{test, expect} from "@playwright/test";
test("Dynamic Elements", async({page})=>{
    await page.goto("https://playwrightlab.github.io/#");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-dynamic").click();
    await expect(page.locator("#dynamicTitle")).toHaveText("Dynamic Content");

    await page.getByTestId("load-delayed-btn").click();
    await expect(page.getByTestId("loaded-data")).toBeVisible();

    await page.getByTestId("show-btn").click();
    await expect(page.locator('[data-testid="visible-element"]')).toBeVisible();
    await expect(page.locator("#visibleText")).toHaveText("I'm visible!");

    await page.getByTestId("hide-btn").click();
    await expect(page.locator('[data-testid="visible-element"]')).not.toBeVisible();

    await page.getByTestId("enable-btn").click();
    await expect(page.getByTestId("toggle-input")).toBeEnabled();
    await page.getByTestId("toggle-input").fill("Good Morning");

    await page.getByTestId("disable-btn").click();
    await expect(page.getByTestId("toggle-input")).toBeDisabled();

    //Counter
    await page.getByTestId("increment-btn").click();
    await expect(page.getByTestId("counter-value")).toHaveText("1");

    await page.getByTestId("decrement-btn").click();
    await expect(page.getByTestId("counter-value")).toHaveText("0");

    await page.getByTestId("reset-counter-btn").click();
    await expect(page.getByTestId("counter-value")).toHaveText("0");

})


test("Notifications", async({page})=>{

    await page.goto("https://playwrightlab.github.io/");
    await page.locator('[data-testid="nav-menu"]').hover();
    await expect(page.locator('[data-testid="dropdown-menu"]')).toBeVisible();

    await page.locator('[data-testid="nav-modals"]').click();
    await expect(page.locator("#modalsTitle")).toHaveText("Modals & Alerts");

    //Notifications
    await page.locator('[data-testid="toast-success"]').click();
    await expect(page.locator("#alertSuccess")).toHaveText("Success! Operation completed.");

    await page.locator('[data-testid="toast-error"]').click();
    await expect(page.locator("#alertError")).toHaveText("Error! Something went wrong.");

});