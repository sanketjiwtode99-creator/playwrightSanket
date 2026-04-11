import{type Page, type Locator} from '@playwright/test';

export class ScenarioTest
{

    page: Page;
    regBtn: Locator;
    fn: Locator;
    ln: Locator;
    email: Locator;
    mob: Locator;
    occpn: Locator;
    maleradioBtn: Locator;
    pw: Locator;
    cpw: Locator;

    constructor(page: Page)
    {
    this.page = page;
    this.regBtn = page.locator("[href*='/auth/register']");
    this.fn = page.locator("#firstName");
    this.ln = page.locator("#lastName");
    this.email = page.locator("#userEmail");
    this.mob = page.locator("#userMobile");
    this.occpn = page.locator("[formcontrolname='occupation']");
    this.maleradioBtn = page.locator("[value='Male']");
    this.pw = page.locator("#userPassword");
    this.cpw = page.locator("#confirmPassword");

    }

    async validRegister(firstName: string, lastName: string, passwordKey: string)
    {
    await this.regBtn.click();
    
    const timestamp = Date.now();
        const emailId = firstName + timestamp + "@yopmail.com";
        await this.fn.fill(firstName + timestamp);
        await this.ln.fill(lastName);
        await this.email.fill(emailId);
        console.log(emailId);
    
        
        await this.mob.fill("1234567890");
        await this.occpn.selectOption("2: Student");
        await this.maleradioBtn.check();
    
        const password = passwordKey;
        await this.pw.fill(password);
        await this.cpw.fill(password);
    }
}