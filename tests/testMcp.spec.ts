import { test, expect } from '@playwright/test';
import { TestMcpPage } from './testMcpPage';

test.describe('User Registration Tests', () => {
  let testMcpPage: TestMcpPage;

  test.beforeEach(async ({ page }) => {
    testMcpPage = new TestMcpPage(page);
    await testMcpPage.navigateToRegisterPage();
  });

  test('should register a new user successfully', async ({ page }) => {
    // Generate dynamic email using timestamp
    const timestamp = Date.now();
    const email = `testuser${timestamp}@example.com`;
    const password = 'TestPassword123';
    const confirmPassword = password;

    console.log(`Registering with email: ${email}`);

    // Fill the registration form
    await testMcpPage.fillRegistrationForm(
      'John',
      'Doe',
      email,
      password,
      '1234567890',
      'Student',
      'Male',
      confirmPassword
    );

    // Submit the form
    await testMcpPage.submitForm();

    // Validate successful registration
    await testMcpPage.validateSuccessfulRegistration();

    console.log('Registration test completed successfully');
  });

  // Take screenshot on failure
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
      console.log('Test failed, taking screenshot...');
      await page.screenshot({ path: `failure-${testInfo.title}.png` });
    }
  });
});