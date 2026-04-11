const {test, expect} = require('@playwright/test');

//in order to set browser, inject cookies, plugins, proxy use browser fixture
// and pass argument in newContext
test('first playwright test @smoke', async ({browser})=>
{
const context = await browser.newContext();
const page = await browser.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

});

//default mode
test('invalid login @smoke', async({page}) =>
{
    const username = page.locator("#username");
    const password = page.locator("#password");
    const signInButton = page.locator("[type='submit']");

 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 const text = await page.title();
 console.log(text);
 await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

 await page.locator("#username").fill("sanket");
 await page.locator("#password").fill("sanket123");
 await page.locator("[type='submit']").click();

 const text2 = await page.locator("[style='display: block;']").textContent();
 console.log(text2);
 //contains text
 await expect(page.locator("[style='display: block;']")).toContainText("Incorrect");
 //text
 await expect(page.locator("[style='display: block;']")).toHaveText("Incorrect username/password.");

//inner text (visible only)
 const text3 = await page.locator("[style='display: block;']").innerText();
}
);

test('valid login', async({page}) =>
{
    const username = page.locator("#username");
    const password = page.locator("#password");
    const signInButton = page.locator("[type='submit']");
    const textsProduct = page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signInButton.click();

    //synchronous, autowait present
    console.log(await textsProduct.first().textContent());
    console.log(await textsProduct.nth(1).textContent());

    //to get all text (not synchronous)
    console.log(await textsProduct.allTextContents());



}
)