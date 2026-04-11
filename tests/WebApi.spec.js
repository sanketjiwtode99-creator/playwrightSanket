const {test, expect, request} = require("@playwright/test");
const {ApiUtils} = require('./utils/ApiUtils.js');

const loginPayload = {userEmail: "nikilauda@yopmail.com", userPassword: "Admin@12345"};

const orderPayload = {
    orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"},
     {country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]
};

let response;

test.beforeAll( async()=>
    {
        const apiContext = await request.newContext();

        const apiUtils = new ApiUtils(apiContext, loginPayload);
        response = await apiUtils.createOrder(orderPayload);
        
    }
)

test('LoginALternativeTest', async({page})=>
{
    
    await page.addInitScript(value=>
        {
            window.localStorage.setItem('token', value);
        }, response.token)

    await page.goto("https://rahulshettyacademy.com/client");
 //these types not used because placeholder, text may change in future. thus css is preferred
    const email = page.getByPlaceholder("email@example.com");
    const pw = page.getByPlaceholder("enter your passsword");
    const loginBtn = page.getByText("Login");
    const btnCart = page.getByRole('listitem').getByRole('button', {name: "Cart"});
    const btnRemoveItem = page.locator("[class='btn btn-danger']");

    const textsProduct = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const linkHome = page.locator("[routerlink='/dashboard/']");

    await page.locator("[routerlink*='myorders']").first().click();
    const orderIdRows = page.locator("tbody tr");
    await orderIdRows.last().waitFor();
    
    //Replaced Loop
    await page.locator("tr").filter({hasText: response.orderId}).getByRole('button', {name: "View"}).click();

    const orderSummarryId = await page.locator(".-main").textContent();
    expect(await response.orderId.includes(orderSummarryId)).toBeTruthy();



}

)