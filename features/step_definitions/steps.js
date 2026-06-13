const { Given, When, Then } = require('@cucumber/cucumber');
const{ScenarioTest} = require('../../testObjects/ScenarioTest');
const{expect} = require('@playwright/test');
const{chromium} = require('@playwright/test');
const testDataSet = JSON.parse(JSON.stringify(require('../../tests/utils/RegistrationTestData.json')));


Given('a registration to ecommerce application with {string} as firstName and {string} as lastName and {string} as password', async function (firstName, lastName, passwordKey) {
           // Write code here that turns the phrase above into concrete actions
          //  const browser = await chromium.launch({ headless: false });
          //  const context = await browser.newContext();
          //  const page = await context.newPage();
           
          //  this.scenarioTest = new ScenarioTest(page);
           await this.scenarioTest.validRegister(firstName, lastName, passwordKey);

         });

When('Add {string} is displayed in the cart', function (string) {
           // Write code here that turns the phrase above into concrete actions
           console.log("Add product to the cart");
         });

Then('Verify {string} is displayed in the cart', function (string) {
           // Write code here that turns the phrase above into concrete actions
           console.log("Verify product is displayed in the cart");
         });
