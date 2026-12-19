import{test, expect} from '@playwright/test';
test("Registration Form", async({page})=>{

    await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-forms").click();
    await expect(page.locator("#forms")).toBeVisible();
    await expect(page.locator("#formsTitle")).toHaveText("Form Elements");

    const fullName = page.getByTestId("input-fullname");
    const emailAddress = page.getByTestId("input-email");
    const password = page.getByTestId("input-password");
    const phoneNumber = page.getByTestId("input-phone");
    const dob = page.getByTestId("input-dob");

    await fullName.fill("Bhumika Das");
    await emailAddress.fill("bhumika@gmail.com");
    await password.fill("bhumika2026");
    await phoneNumber.fill("9876543210");
    await dob.fill("1/1/2026");
   
    const country = page.getByTestId("select-country");
    await country.selectOption("in");
    await expect(page.getByTestId("select-country")).toHaveValue("in");

    const radioFemale = page.getByTestId("radio-female");
    await radioFemale.check();
    await expect(page.getByTestId("radio-female")).toBeChecked();

    const skillJava = page.getByTestId("check-java");
    await skillJava.check();
    await expect(page.getByTestId("check-java")).toBeChecked();

    const bio = page.getByTestId("textarea-bio");
    await bio.fill("I am Bhumika Das");

    const terms = page.getByTestId("check-terms");
    await terms.check();
    await expect(page.getByTestId("check-terms")).toBeChecked();

    await page.getByRole("button", {name: "Register"}).click();

    await expect(page.getByTestId("form-success")).toHaveText("Registration successful! Welcome aboard.");   
});

test("Reset Registration Form", async({page})=>{
await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-forms").click();
    await expect(page.locator("#forms")).toBeVisible();
    await expect(page.locator("#formsTitle")).toHaveText("Form Elements");

    const fullName = page.getByTestId("input-fullname");
    const emailAddress = page.getByTestId("input-email");
    const password = page.getByTestId("input-password");
    const phoneNumber = page.getByTestId("input-phone");
    const dob = page.getByTestId("input-dob");

    await fullName.fill("Bhumika Das");
    await emailAddress.fill("bhumika@gmail.com");
    await password.fill("bhumika2026");
    await phoneNumber.fill("9876543210");
    await dob.fill("1/1/2026");
   
    const country = page.getByTestId("select-country");
    await country.selectOption("in");
    await expect(page.getByTestId("select-country")).toHaveValue("in");

    const radioFemale = page.getByTestId("radio-female");
    await radioFemale.check();
    await expect(page.getByTestId("radio-female")).toBeChecked();

    const skillJava = page.getByTestId("check-java");
    await skillJava.check();
    await expect(page.getByTestId("check-java")).toBeChecked();

    const bio = page.getByTestId("textarea-bio");
    await bio.fill("I am Bhumika Das");

    const terms = page.getByTestId("check-terms");
    await terms.check();
    await expect(page.getByTestId("check-terms")).toBeChecked();

    
    await page.getByTestId("btn-reset").click();

    await expect(page.getByTestId("input-fullname")).toHaveValue("");
    await expect(page.getByTestId("input-email")).toHaveValue("");
    await expect(page.getByTestId("input-password")).toHaveValue("");
    await expect(page.getByTestId("input-phone")).toHaveValue("");
    await expect(page.getByTestId("input-dob")).toHaveValue("");
    await expect(page.getByTestId("select-country")).toHaveValue("");

    await expect(page.getByTestId("radio-male")).not.toBeChecked();
    await expect(page.getByTestId("radio-female")).not.toBeChecked();
    await expect(page.getByTestId("radio-other")).not.toBeChecked();

    await expect(page.getByTestId("check-js")).not.toBeChecked();
    await expect(page.getByTestId("check-python")).not.toBeChecked();
    await expect(page.getByTestId("check-java")).not.toBeChecked();
    await expect(page.getByTestId("check-csharp")).not.toBeChecked();

    await expect(page.getByTestId("textarea-bio")).toHaveValue("");
    await expect(page.getByTestId("check-terms")).not.toBeChecked();
});

test("Registration Form Validation", async({page})=>{

    await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-forms").click();
    await expect(page.locator("#forms")).toBeVisible();
    await expect(page.locator("#formsTitle")).toHaveText("Form Elements");

    await page.getByRole("button", {name: "Register"}).click();

    await expect(page.getByTestId("input-fullname")).toHaveValue("");
    await expect(page.getByTestId("error-fullname")).toHaveText("Name is required");
    await expect(page.getByTestId("input-email")).toHaveValue("");
    await expect(page.getByTestId("error-email")).toHaveText("Valid email is required");
    await expect(page.getByTestId("input-password")).toHaveValue("");
    await expect(page.getByTestId("error-password")).toHaveText("Password must be at least 8 characters");

    await expect(page.getByTestId("check-terms")).not.toBeChecked();
    await expect(page.getByTestId("error-terms")).toHaveText("You must accept the terms");

    const fullName = page.getByTestId("input-fullname");
    const emailAddress = page.getByTestId("input-email");
    const password = page.getByTestId("input-password");
    const phoneNumber = page.getByTestId("input-phone");
    const dob = page.getByTestId("input-dob");

    await fullName.fill("Bhumika Das");
    await emailAddress.fill("bhumika@gmail.com");
    await password.fill("bhumika2026");
    await phoneNumber.fill("9876543210");
    await dob.fill("1/1/2026");
   
    const country = page.getByTestId("select-country");
    await country.selectOption("in");
    await expect(page.getByTestId("select-country")).toHaveValue("in");

    const radioFemale = page.getByTestId("radio-female");
    await radioFemale.check();
    await expect(page.getByTestId("radio-female")).toBeChecked();

    const skillJava = page.getByTestId("check-java");
    await skillJava.check();
    await expect(page.getByTestId("check-java")).toBeChecked();

    const bio = page.getByTestId("textarea-bio");
    await bio.fill("I am Bhumika Das");

    const terms = page.getByTestId("check-terms");
    await terms.check();
    await expect(page.getByTestId("check-terms")).toBeChecked();

    await page.getByRole("button", {name: "Register"}).click();

    

});

test("User Registration using invalid email and password", async({page})=>{

    await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-forms").click();
    await expect(page.locator("#forms")).toBeVisible();
    await expect(page.locator("#formsTitle")).toHaveText("Form Elements");

    const fullName = page.getByTestId("input-fullname");
    const emailAddress = page.getByTestId("input-email");
    const password = page.getByTestId("input-password");
    const phoneNumber = page.getByTestId("input-phone");
    const dob = page.getByTestId("input-dob");

    await fullName.fill("Bhumika Das");
    await emailAddress.fill("Bhumi");
    await password.fill("ABC");
    await phoneNumber.fill("9876543210");
    await dob.fill("1/1/2026");
   
    const country = page.getByTestId("select-country");
    await country.selectOption("in");
    await expect(page.getByTestId("select-country")).toHaveValue("in");

    const radioFemale = page.getByTestId("radio-female");
    await radioFemale.check();
    await expect(page.getByTestId("radio-female")).toBeChecked();

    const skillJava = page.getByTestId("check-java");
    await skillJava.check();
    await expect(page.getByTestId("check-java")).toBeChecked();

    const bio = page.getByTestId("textarea-bio");
    await bio.fill("I am Bhumika Das");

    const terms = page.getByTestId("check-terms");
    await terms.check();
    await expect(page.getByTestId("check-terms")).toBeChecked();

    await page.getByRole("button", {name: "Register"}).click();

    await expect(page.getByTestId("error-email")).toHaveText("Valid email is required");
    await expect(page.getByTestId("error-password")).toHaveText("Password must be at least 8 characters");   
});

test("User Registration using valid information", async({page})=>{

    await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-forms").click();
    await expect(page.locator("#forms")).toBeVisible();
    await expect(page.locator("#formsTitle")).toHaveText("Form Elements");

    const fullName = page.getByTestId("input-fullname");
    const emailAddress = page.getByTestId("input-email");
    const password = page.getByTestId("input-password");
    const phoneNumber = page.getByTestId("input-phone");
    const dob = page.getByTestId("input-dob");

    await fullName.fill("Bhumika Das");
    await emailAddress.fill("bhumika@gmail.com");
    await password.fill("bhumika2026");
    await phoneNumber.fill("9876543210");
    await dob.fill("1/1/2026");
   
    const country = page.getByTestId("select-country");
    await country.selectOption("in");
    await expect(page.getByTestId("select-country")).toHaveValue("in");

    const radioFemale = page.getByTestId("radio-female");
    await radioFemale.check();
    await expect(page.getByTestId("radio-female")).toBeChecked();

    const skillJava = page.getByTestId("check-java");
    await skillJava.check();
    await expect(page.getByTestId("check-java")).toBeChecked();

    const bio = page.getByTestId("textarea-bio");
    await bio.fill("I am Bhumika Das");

    const terms = page.getByTestId("check-terms");
    await terms.check();
    await expect(page.getByTestId("check-terms")).toBeChecked();

    await page.getByRole("button", {name: "Register"}).click();

    await expect(page.getByTestId("form-success")).toHaveText("Registration successful! Welcome aboard.");   
});

test("Dropdowns and Checkboxes", async({page})=>{

await page.goto("https://playwrightlab.github.io/");
await page.getByTestId("nav-menu").hover();
await expect(page.getByTestId("dropdown-menu")).toBeVisible();
await page.getByTestId("nav-forms").click();
await expect(page.locator("#forms")).toBeVisible();

//Custom Dropdown
const customDropdown = page.getByTestId("custom-dropdown");
await customDropdown.click();
await expect(page.getByTestId("custom-dropdown-menu")).toBeVisible();
const selectCritical = page.getByTestId("custom-opt-critical");
await selectCritical.click();
await expect(page.getByTestId("custom-opt-critical")).toHaveText("Critical");

await expect(page.getByTestId("custom-dropdown-result")).toHaveText("Selected: critical");

//Searchable Dropdown
const searchableDropdown = page.getByTestId("searchable-dropdown");
await searchableDropdown.click();
await expect(page.getByTestId("searchable-dropdown-menu")).toBeVisible();
const selectLondon = page.getByTestId("searchable-dropdown-input");
await selectLondon.fill("London");
await expect(page.getByTestId("city-london")).toBeVisible();
await page.getByTestId("city-london").click();
await expect(page.getByTestId("city-london")).toHaveText("London");
await expect(page.getByTestId("searchable-dropdown-result")).toHaveText("Selected: london");

//Grouped Dropdown
const groupedSelect = page.getByTestId("grouped-select");
await groupedSelect.selectOption("Semi Truck");
await expect(groupedSelect).toHaveValue("semi");
await expect(page.getByTestId("grouped-select-result")).toHaveText("Selected: Semi Truck (Trucks)");

//Cascading Dropdowns
const continent = page.getByTestId("cascade-continent");
await continent.selectOption("asia");
await expect(continent).toHaveValue("asia");

await expect(page.getByTestId("cascade-country")).toBeEnabled();
const cascadeCountry = page.getByTestId("cascade-country");
await cascadeCountry.selectOption("india");
await expect(cascadeCountry).toHaveValue("india");

await expect(page.getByTestId("cascade-city")).toBeEnabled();
const cascadeCity = page.getByTestId("cascade-city");
await cascadeCity.selectOption("delhi");
await expect(cascadeCity).toHaveValue("delhi");

//multiple toppings using checkboxes
const selectToppings = page.getByTestId("checkbox-dropdown");
await selectToppings.click();
await expect(page.getByTestId("checkbox-dropdown-menu")).toBeVisible();

await page.getByTestId("topping-cheese").check();
await expect(page.getByTestId("topping-cheese")).toBeChecked();

await page.getByTestId("topping-onions").check();
await expect(page.getByTestId("topping-onions")).toBeChecked();

await page.getByTestId("topping-peppers").check();
await expect(page.getByTestId("topping-peppers")).toBeChecked();

await expect(page.getByTestId("checkbox-dropdown-result")).toHaveText("Selected: cheese, onions, peppers")

});
