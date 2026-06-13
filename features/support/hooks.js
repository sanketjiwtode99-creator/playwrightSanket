const { Before } = require("@cucumber/cucumber");
const{ScenarioTest} = require('../../testObjects/ScenarioTest');
const{expect} = require('@playwright/test');
const{chromium} = require('@playwright/test');

Before (async function () {

     const browser = await chromium.launch({ headless: false });
               const context = await browser.newContext();
               const page = await context.newPage();
               this.scenarioTest = new ScenarioTest(page);
               page.goto("https://rahulshettyacademy.com/client/#/auth/login");
})