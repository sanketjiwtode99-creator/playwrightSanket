const {test, expect} = require('@playwright/test');

test('testFlip', async({page, context})=>
    {
        await page.goto("https://www.flipkart.com/");

        await expect(page.locator("[role='button']")).toBeVisible();
        await page.locator("[role='button']").click();

        //basic
        await page.screenshot({path:'screenshot.png'});

        await page.locator("//div[contains(text(),'Electronics')]").click();
        
        //element
        await page.locator("//div[contains(text(),'2 Wheelers ')]").screenshot({path: 'screenshot2.png'})
        await expect(page.locator("//div[contains(text(),'2 Wheelers ')]")).toHaveScreenshot('screenshot2.png');
        await page.locator("//div[contains(text(),'2 Wheelers ')]").click();


        const[newPage] = await Promise.all(
            [context.waitForEvent('page'),
                await page.locator("//div[contains(text(),'TVS Apache')]").first().click()
            ]
        )

        await newPage.locator("//div[text()='Buy with EMI']").click();

    }
)

test('screenshot comparison', async({page}) =>
{

    await page.goto("https://www.google.com/");
    page.screenshot({path:'googleScreenshot.png'});

    await expect(page).toHaveScreenshot('googleScreenshot.png');
    expect(await page.screenshot()).toMatchSnapshot('googleScreenshot.png');

}
)