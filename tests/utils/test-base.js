const base = require('@playwright/test');

exports.customsTest = base.test.extend(
    {
        testDataForOrder :
{
    firstName : "Niki1",
    lastName : "Lauda",
    passwordKey : "admin12345"

}
    }
)