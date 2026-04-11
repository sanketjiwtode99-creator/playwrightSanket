const{test, expect} = require('@playwright/test');
let emailId;
let password;

test('registrationTest', async ({page})=>
    
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const regBtn = page.locator("[href*='/auth/register']");
    const fn = page.locator("#firstName");
    const ln = page.locator("#lastName");
    const email = page.locator("#userEmail");
    const mob = page.locator("#userMobile");
    const occpn = page.locator("[formcontrolname='occupation']");
    const maleradioBtn = page.locator("[value='Male']");
    const pw = page.locator("#userPassword");
    const cpw = page.locator("#confirmPassword");

    await regBtn.click();
    await fn.fill("Niki");
    await ln.fill("Lauda");

    const timestamp = Date.now();
    emailId = "niki" + timestamp + "@yopmail.com";
    await email.fill(emailId);
    console.log(emailId);

    
    await mob.fill("1234567890");
    await occpn.selectOption("2: Student");
    await maleradioBtn.check();

    password = "Admin@12345";
    await pw.fill(password);
    await cpw.fill(password);

}

)

test('LoginTest', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const email = page.locator("#userEmail");
    const pw = page.locator("#userPassword");
    const loginBtn = page.locator("[type='submit']");
    const btnCart = page.locator("[routerlink*='/cart']");
    const btnRemoveItem = page.locator("[class='btn btn-danger']");

    const textsProduct = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const linkHome = page.locator("[routerlink='/dashboard/']");

    await email.fill("nikilauda@yopmail.com");
    await pw.fill("Admin@12345");
    await loginBtn.click();

    await btnCart.click();

    const cartProductCount = await btnRemoveItem.count();

if (cartProductCount > 0) {
    for (let i = 0; i < cartProductCount; i++) {
        await btnRemoveItem.nth(i).click();
    }
}

    await linkHome.click();
    console.log(await textsProduct.nth(1).textContent());

    //to get all text (not synchronous)
    await textsProduct.last().waitFor();
    console.log(await textsProduct.allTextContents());
    const productCount = await textsProduct.count();
    const expectedProductName = "ZARA COAT 3";

    for(let i=0; i<=productCount; i++)
    {
        const productText = await products.nth(i).locator("b").textContent();

        if(productText===expectedProductName)
        {
            await products.nth(i).locator("text=' Add To Cart'").click();
            await expect(page.locator("[aria-label='Product Added To Cart']")).toBeVisible();
            break;
        }

    }

    await btnCart.click();

    //check element status with wait because isVisible not auto wait configured
    await page.locator("div li").last().waitFor();

    //locator through text
    const productCartStatus = await page.locator("h3:has-text('"+expectedProductName+"')").isVisible();
    console.log(productCartStatus);
    expect(productCartStatus).toBeTruthy();
    
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("Ind");

    const options = page.locator(".ta-results");
    await options.waitFor();

    const countriesOptions = options.locator("button");
    const countriesOptionCount = await countriesOptions.count();
    const CountryToSelect = "India";

    for(let i=0; i<=countriesOptionCount; i++)
    {
        const textCountry = await countriesOptions.nth(i).textContent();

        if(textCountry.trim()=== CountryToSelect)
        {
            await countriesOptions.nth(i).click();
            break;
        }
    }

    const selectedCountry = await page.locator("[placeholder*='Country']").inputValue();
    console.log(selectedCountry);
    expect(selectedCountry.match(CountryToSelect));

    await page.locator("//div[contains(text(),'CVV Code')]/following-sibling::input").fill("123");
    await page.locator("//div[contains(text(),'Name')]/following-sibling::input").fill("Niki");

    await page.locator(".action__submit").click();

    await expect(page.locator("h1:has-text(' Thankyou for the order. ')")).toBeVisible();
    await expect(page.locator("[class='hero-primary']")).toHaveText(" Thankyou for the order. ");

    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("[routerlink*='myorders']").first().click();
    const orderIdRows = page.locator("tbody tr");
    await orderIdRows.last().waitFor();
    const orders = await orderIdRows.count();
    console.log(orders);

    for(let i =0; i<=orders; i++)
    {
        await orderIdRows.locator("th").last().waitFor();
        const orderIdCurrent = await orderIdRows.nth(i).locator("th").textContent();
        console.log(orderIdCurrent);

        if(orderId.includes(orderIdCurrent))
        {
            console.log("matched");
            await orderIdRows.nth(i).locator("td>button:has-text('View')").click();
            break;
        }

    }
    const orderSummarryId = await page.locator(".-main").textContent();
     expect(await orderId.includes(orderSummarryId)).toBeTruthy();



})

test('LoginALternativeTest', async({page})=>
{
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

 //these types not used because placeholder, text may change in future. thus css is preferred
    const email = page.getByPlaceholder("email@example.com");
    const pw = page.getByPlaceholder("enter your passsword");
    const loginBtn = page.getByText("Login");
    const btnCart = page.getByRole('listitem').getByRole('button', {name: "Cart"});
    const btnRemoveItem = page.locator("[class='btn btn-danger']");

    const textsProduct = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const linkHome = page.locator("[routerlink='/dashboard/']");

    await email.fill("nikilauda@yopmail.com");
    await pw.fill("Admin@12345");
    await loginBtn.click();

    await btnCart.click();

    
if(btnRemoveItem.isVisible())
{
    const cartProductCount = await btnRemoveItem.count();
if (cartProductCount > 0) 
    {
    for (let i = 0; i < cartProductCount; i++) {
        await btnRemoveItem.nth(i).click();
    }
}
}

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