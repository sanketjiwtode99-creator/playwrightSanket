import {expect, type Locator, type Page} from '@playwright/test';
export class HomePageObjects1
{
    page: Page;
    linkViewAll : Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.linkViewAll = page.locator("[href='/category/all']");


    }

    getCategoryElementByName(productName: string)
    {
        return this.page.locator(`a:has-text("${productName}")`);
    }

    async mouseHoverViewAll()
    {
        await this.linkViewAll.first().hover();
    }

    async clickOnCategoryByName(productName: string)
    {
        await this.getCategoryElementByName(productName).click();
    }
}