import {test as baseTest} from '@playwright/test';

interface TestDataForOrder
{
    firstName : string,
    lastName : string,
    passwordKey : string
}
export const customTest = baseTest.extend<{testDataForOrder : TestDataForOrder}>(
    {
        testDataForOrder :
{
    firstName : "Niki1",
    lastName : "Lauda",
    passwordKey : "admin12345"

}
    }
)