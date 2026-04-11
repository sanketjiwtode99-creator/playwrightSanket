const {test, expect} = require('@playwright/test')

test('locatorTest', async({page}) =>
    {
        await page.goto("https://rahulshettyacademy.com/angularpractice/");
        await page.getByLabel("Check me out if you Love IceCreams!").click();
        await page.getByLabel("Employed").check();
        await page.getByLabel("Gender").selectOption("Female");

        await page.getByPlaceholder("Password").fill("admin12345");
        await page.getByRole("button", {name:'Submit'}).click();

        const ext = await page.getByText("Success! The Form has been submitted successfully!.").textContent();
        console.log(ext);

        await page.getByRole("link", {name: 'Shop'}).click();
        await page.locator("app-card:has-text('Nokia Edge') button").click();

        // await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();




    }
)

test('hiddenElement', async ({page})=>
    {
        await page.goto("https://www.google.com/");

        //navigation
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        await page.goBack();
        await page.goForward();

        //hidden element assertion
        await expect(page.locator("fieldset  #displayed-text")).toBeVisible();
        await page.locator("fieldset  #hide-textbox").click();

        await expect(page.locator("fieldset  #displayed-text")).toBeHidden();

        page.on('dialog', dialog=> dialog.accept());
        await page.locator("#confirmbtn").click();
        
        await page.locator("#mousehover").hover();

        const framesPage = page.frameLocator("#courses-iframe");

        await framesPage.locator("a:has-text('All Access Plan')").first().click();
        const textExtracted = await framesPage.locator(".text h2").textContent();

        console.log(textExtracted.split(" ")[1]);

    }
)
