import{test, expect} from '@playwright/test';
test("Shopping Cart", async({page})=>{
    await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-shopping").click();
    await expect(page.locator("#shoppingTitle")).toHaveText("Shopping");

    await expect(page.getByTestId("product-lamborghini")).toBeVisible();
    await expect(page.getByTestId("product-triumph")).toBeVisible();
    await expect(page.getByTestId("product-seiko")).toBeVisible();
    await expect(page.getByTestId("product-yacht")).toBeVisible();

    await page.getByTestId("add-cart-lamborghini").click();
    await expect(page.getByTestId("shop-cart-count")).toHaveText("1");
    await page.getByTestId("add-cart-triumph").click();
    await expect(page.getByTestId("shop-cart-count")).toHaveText("2");

    const lamborghini = page.getByTestId("cart-item-lamborghini")
    await expect(lamborghini.locator(".shop-cart-item-name")).toHaveText("Lamborghini Huracan");
    await expect(lamborghini.locator(".shop-cart-item-price")).toHaveText("₹3,21,00,000");

    const triumph = page.getByTestId("cart-item-triumph")
    await expect(triumph.locator(".shop-cart-item-name")).toHaveText("Triumph Speed Triple 1200");
    await expect(triumph.locator(".shop-cart-item-price")).toHaveText("₹16,95,000");

    await expect(page.getByTestId("shop-subtotal")).toHaveText("₹3,37,95,000");

    const coupon = page.getByTestId("shop-coupon-input");
    await coupon.fill("SPEED20");

    await page.getByTestId("shop-apply-coupon").click();

    await expect(page.getByTestId("shop-coupon-msg")).toHaveText("Coupon \"SPEED20\" applied! 20% off automobiles");

    await expect(page.getByTestId("shop-discount")).toHaveText("-₹67,59,000");

    await page.getByTestId("remove-lamborghini").click();
    await page.getByTestId("remove-triumph").click();

    await expect(page.getByTestId("shop-cart-count")).toHaveText("0");

    await expect(page.locator(".shop-cart-empty")).toHaveText("Your cart is empty.");

})

//Checkout
test("Product Checkout", async({page})=>{
    await page.goto("https://playwrightlab.github.io");
    await page.getByTestId("nav-menu").hover();
    await expect(page.getByTestId("dropdown-menu")).toBeVisible();
    await page.getByTestId("nav-shopping").click();
    await expect(page.locator("#shoppingTitle")).toHaveText("Shopping");

    await page.getByTestId("add-cart-lamborghini").click();
    await page.getByTestId("shop-checkout-btn").click();
    await expect(page.getByTestId("shop-checkout-overlay")).toBeVisible();
    await expect(page.locator(".shop-checkout-header h3")).toHaveText("Checkout");

    const fullName = page.getByTestId("shop-fullname");
    const address = page.getByTestId("shop-address");
    const city = page.getByTestId("shop-city");
    const pincode = page.getByTestId("shop-pincode");
    const phoneNumber = page.getByTestId("shop-phone");

    await fullName.fill("Gula");
    await address.fill("Potia");
    await city.fill("Kendrapara");
    await pincode.fill("201301");
    await phoneNumber.fill("9020335545");

    await page.getByTestId("shop-to-payment").click();

   await expect(page.getByRole("heading", { name: "Payment Method" })).toBeVisible();

    const cod = page.getByTestId("pay-option-cod");
    await cod.locator('input[type="radio"]').check();
    await expect(cod.locator('input[type="radio"]')).toBeChecked();

    await page.getByTestId("shop-place-order").click();

    await expect(page.getByTestId("shop-step-confirmation")).toBeVisible();

    await expect (page.getByRole("heading", {name: "Order Placed Successfully!"})).toBeVisible();

    await page.getByTestId("shop-continue-shopping").click();

})