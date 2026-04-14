// const{test, expect} = require('@playwright/test');
// const{ScenarioTest} = require('../testObjects/ScenarioTest');

const testDataSet = JSON.parse(JSON.stringify(require('../tests/utils/RegistrationTestData.json')));

import { ScenarioTest } from "../testObjects/ScenarioTest_ts";
import{ test, type Page} from '@playwright/test'
import{customTest} from '../tests/utils_ts/test-base';

for(const data of testDataSet)
{
test(`registrationTest ${data.firstName}`, async ({page})=>
    
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const scenarioTest = new ScenarioTest(page);
    await scenarioTest.validRegister(data.firstName, data.lastName, data.passwordKey);
}

)}

customTest('registrationTestScenario @smoke', async ({page, testDataForOrder})=>
    
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const scenarioTest = new ScenarioTest(page);
    await scenarioTest.validRegister(testDataForOrder.firstName, testDataForOrder.lastName, testDataForOrder.passwordKey);
})