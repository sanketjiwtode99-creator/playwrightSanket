const {test, expect} = require ('@playwright/test');
const testDataSet = JSON.parse(JSON.stringify(require('../tests/utils/staplesHomePageData.json')));
const {HomePageObjects} = require('../testObjects/homePageObjects');


// test.beforeEach(async ({ page }) => 
//     {
//   const homePageObjects = new HomePageObjects(page);
// });

test('homePage', async ({page})=>
    {
        // const url = testDataSet.url;
        
        const homePageObjects = new HomePageObjects(page);
        await page.goto("https://staplespromo.com/");
        await homePageObjects.mouseHoverViewAll();
        await homePageObjects.clickOnCategoryByName("Apparel & Headwear");


    }
)