const {test, expect, request} = require('@playwright/test');
let webContext;

test.beforeAll(async ({browser})=>
    {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const email = page.locator("#userEmail");
    const pw = page.locator("#userPassword");
    const loginBtn = page.locator("[type='submit']");

    await email.fill("nikilauda@yopmail.com");
    await pw.fill("Admin@12345");
    await loginBtn.click();

    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});

    webContext = await browser.newContext({storageState: 'state.json'});
    }
)

test('loginAlternative2', async()=>
    {
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    
    const textsProduct = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const linkHome = page.locator("[routerlink='/dashboard/']");
    const btnCart = page.getByRole('listitem').getByRole('button', {name: "Cart"});

    await linkHome.click();
    console.log(await textsProduct.nth(1).textContent());

    //to get all text (not synchronous)
    await textsProduct.last().waitFor();
    console.log(await textsProduct.allTextContents());
    
    await page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole('button',{name: " Add To Cart"}).click();
    await btnCart.click();

    //check element status with wait because isVisible not auto wait configured
    await page.locator("div li").last().waitFor();
    await page.getByText("Checkout").click();

    //replaced loop
    await page.getByPlaceholder("Select Country").pressSequentially("Ind");
    await page.getByRole('button', {name: " India"}).nth(1).click();

    
    const selectedCountry = await page.locator("[placeholder*='Country']").inputValue();
    console.log(selectedCountry);
    expect(selectedCountry.match("India"));

    await page.locator("//div[contains(text(),'CVV Code')]/following-sibling::input").fill("123");
    await page.locator("//div[contains(text(),'Name')]/following-sibling::input").fill("Niki");

    await page.locator(".action__submit").click();

    await expect(page.locator("h1:has-text(' Thankyou for the order. ')")).toBeVisible();
    await expect(page.locator("[class='hero-primary']")).toHaveText(" Thankyou for the order. ");

    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    const orderIdCleaned = orderId.replace(/\|/g, '');
    console.log(orderIdCleaned);

    await page.locator("[routerlink*='myorders']").first().click();
    const orderIdRows = page.locator("tbody tr");
    await orderIdRows.last().waitFor();
    
    //Replaced Loop
    await page.locator("tr").filter({hasText: orderIdCleaned}).getByRole('button', {name: "View"}).click();

    const orderSummarryId = await page.locator(".-main").textContent();
    expect(await orderIdCleaned.includes(orderSummarryId)).toBeTruthy();

    }
)

test('test3', async()=>
    {
        const page = await webContext.newPage();
        const textsProduct = page.locator(".card-body b");
        await page.waitForLoadState('networkidle');

        console.log(await textsProduct.allTextContents());
    }
)