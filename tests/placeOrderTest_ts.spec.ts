// const {test, expect} = require ('@playwright/test');
const testDataSet = JSON.parse(JSON.stringify(require('../tests/utils/staplesHomePageData.json')));
import {HomePageObjects1} from '../testObjects/HomePageObjects1';

import{test} from '@playwright/test';

test('homePage @staples', async ({page})=>
    {
        const url = testDataSet.url;
        
        const homePageObjects = new HomePageObjects1(page);
        // await page.goto(url);
        await page.goto("https://staplespromo.com/");
        await homePageObjects.mouseHoverViewAll();
        await homePageObjects.clickOnCategoryByName("Apparel & Headwear");


    }
)