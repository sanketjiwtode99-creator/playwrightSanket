const {test, expect} = require("@playwright/test")

test('calendartest', async({page})=>
    {
        const date = "2";
        const month = "11";
        const year = "2027";

        const expectedList = ["0", month, date, year];
        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");

        //click calendar box
        await page.locator(".react-date-picker__inputGroup").click();

        //open year selection panel
        await page.locator(".react-calendar__navigation__label").click();
        await page.locator(".react-calendar__navigation__label").click();

        //select year
        await page.locator("button:has-text('"+year+"')").click();

        //select month (since it is array do -1 from expected month)
        await page.locator(".react-calendar__year-view__months__month").nth(Number(month)-1).click();

        //select 1st matching date(next one is from another month)
        await page.locator(".react-calendar__month-view__days__day").getByText(date).nth(0).click();

        await expect(page.locator("[name='month']")).toHaveAttribute("value",month);
        await expect(page.locator("[name='day']")).toHaveAttribute("value",date);
        await expect(page.locator("[name='year']")).toHaveAttribute("value",year);

        const outputDate = page.locator(".react-date-picker__inputGroup input");

        for(let i=1; i<= expectedList.length-1; i++)
        {
            const outputValue = await outputDate.nth(i).inputValue();
            console.log(outputValue);
            expect(outputValue).toEqual(expectedList[i]);
        }
        


    }
)