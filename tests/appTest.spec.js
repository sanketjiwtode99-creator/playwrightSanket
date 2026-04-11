const {test, expect} = require('@playwright/test');

test('apptest', async({page}) =>
{
    page.goto("https://rahulshettyacademy.com/client/#/auth/login")
   const un= page.locator("#userEmail");
   const pw =  page.locator("#userPassword");
    const loginbtn = page.locator("[name='login']");

    await un.fill("sj@yopmail.com");
    await pw.fill("Admin@12345");
    await loginbtn.click();

    //to wait for network to be idle(discouraged now)
    await page.waitForLoadState('networkidle')

    //in case above code not work
    await page.locator(".card-body b").last().waitFor();

    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);


}
);
test('Ui', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
   const un= page.locator("#username");
   const pw =  page.locator("#password");
   const loginbtn = page.locator("[name='login']");
   const dropdown = page.locator("select.form-control");
   const radioButtons = page.locator(".radiotextsty");
   const checkbox = page.locator("[name='terms']");
   const blinkingText = page.locator("[href*='documents-request']");

   //to select dropdown option
   await dropdown.selectOption("consult");

   //to select radio button
   await radioButtons.last().click();
   await page.locator("#okayBtn").click();

// to pause
//    await page.pause();

   //verifying using assertion
   expect(radioButtons.last()).toBeChecked();

   //verifying using boolean result
   const radioButtonIsSelected = await radioButtons.last().isChecked();
   console.log(radioButtonIsSelected);
   expect(radioButtonIsSelected).toBeTruthy();

   //handling checkbox
   await checkbox.check();
   //verifying using assertion
   await expect(checkbox).toBeChecked();
   //verifying using boolean result
   const checkboxIsChecked = await checkbox.isChecked();
   expect (checkboxIsChecked).toBeTruthy();

   //unchecking using uncheck and verifying
   await checkbox.uncheck();
   //no assertion for unchecked verification thus using boolean way
   const checkBoxIsUnchecked = await checkbox.isChecked();
   expect(checkBoxIsUnchecked).toBeFalsy();

   await checkbox.click();
   await expect(checkbox).toBeChecked();

   //to verify blinking text
   await expect(blinkingText).toHaveAttribute("class", "blinkingText");
}

);

test('childWindowTest', async({browser})=>
    {
        const context = await browser.newContext();
        //launching 1st page
        const page = await context.newPage();
        const un= page.locator("#username");
        
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
        const blinkingText = page.locator("[href*='documents-request']");

        
        const [newPage] = await Promise.all(
            [
            context.waitForEvent('page'),
            blinkingText.click()
            ])

            const text = await newPage.locator(".red").textContent();
            console.log(text);

            const textArray = text.split("@");
            const domain = textArray[1].split(" ")[0];
            console.log(domain);

            //switch back to tab1 and fill
            await un.fill(domain + "testAdd");

            const inputvalue = await un.inputValue();

            console.log(inputvalue);

    }
);