class homePageObjects
{
    constructor(page)
    {
        this.page = page;
        this.linkViewAll = page.locator("[href='/category/all']");


    }

    getCategoryElementByName(productName)
    {
        return this.page.locator(`a:has-text("${productName}")`);
    }

    async mouseHoverViewAll()
    {
        await this.linkViewAll.first().hover();
    }

    async clickOnCategoryByName(productName)
    {
        await this.getCategoryElementByName(productName).click();
    }
}

module.exports = {homePageObjects};