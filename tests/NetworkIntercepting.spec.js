const { test, expect, request } = require("@playwright/test");
const { ApiUtils } = require('./utils/ApiUtils.js');

const loginPayload = { userEmail: "nikilauda@yopmail.com", userPassword: "Admin@12345" };

const orderPayload = {
    orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" },
    { country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5" }]
};
const fakePayloadOrders = { data: [], message: "No Orders" };

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();

    const apiUtils = new ApiUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

}
)

test('LoginALternativeTest', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token)

    await page.waitForLoadState('networkidle');
    await page.route(
        '**/*.{jpg, jpeg, png}', route=> route.abort()

    );

    page.on('request', request => console.log(request.url()));

    page.on('response', response => console.log(response.url(), response.status()));
    await page.goto("https://rahulshettyacademy.com/client");
    


    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/69ac0d84415d779f9b5fe2c9"
        , async route => {
            const realResponse = page.request.fetch(route.request());
            let fakeResponse = JSON.stringify(fakePayloadOrders);
            route.fulfill(
                {
                    response : realResponse,
                    body: fakeResponse,

                })
        }
    )

    await page.locator("[routerlink*='myorders']").first().click();

    const emptyText = await page.locator(".mt-4").textContent();
    console.log(emptyText);

}

)