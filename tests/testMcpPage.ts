import { Page, expect } from '@playwright/test';

export class TestMcpPage {
  private page: Page;

  // Locators
  private firstNameInput;
  private lastNameInput;
  private emailInput;
  private phoneNumberInput;
  private occupationInput;
  private maleRadio;
  private femaleRadio;
  private passwordInput;
  private confirmPasswordInput;
  private ageCheckbox;
  private registerButton;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = this.page.getByLabel('First Name');
    this.lastNameInput = this.page.getByLabel('Last Name');
    this.emailInput = this.page.getByLabel('Email');
    this.phoneNumberInput = this.page.getByLabel('Phone Number');
    this.occupationInput = this.page.getByLabel('Occupation');
    this.maleRadio = this.page.getByLabel('Male');
    this.femaleRadio = this.page.getByLabel('Female');
    this.passwordInput = this.page.getByLabel('Password');
    this.confirmPasswordInput = this.page.getByLabel('Confirm Password');
    this.ageCheckbox = this.page.getByLabel('I am 18 year or Older');
    this.registerButton = this.page.getByRole('button', { name: 'Register' });
  }

  /**
   * Navigate to the registration page
   */
  async navigateToRegisterPage(): Promise<void> {
    console.log('Navigating to registration page...');
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/register');
  }

  /**
   * Fill the registration form with provided details
   * @param firstName - User's first name
   * @param lastName - User's last name
   * @param email - User's email
   * @param password - User's password
   * @param phoneNumber - User's phone number
   * @param occupation - User's occupation
   * @param gender - User's gender ('Male' or 'Female')
   * @param confirmPassword - Confirm password
   */
  async fillRegistrationForm(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    phoneNumber: string,
    occupation: string,
    gender: 'Male' | 'Female',
    confirmPassword: string
  ): Promise<void> {
    console.log('Filling registration form...');
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.phoneNumberInput.fill(phoneNumber);
    await this.occupationInput.fill(occupation);
    if (gender === 'Male') {
      await this.maleRadio.check();
    } else {
      await this.femaleRadio.check();
    }
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
    await this.ageCheckbox.check();
  }

  /**
   * Submit the registration form
   */
  async submitForm(): Promise<void> {
    console.log('Submitting registration form...');
    await this.registerButton.click();
  }

  /**
   * Validate successful registration
   */
  async validateSuccessfulRegistration(): Promise<void> {
    console.log('Validating successful registration...');
    // Assuming it redirects to login page on success
    await this.page.waitForURL('**/auth/login');
    await expect(this.page).toHaveURL(/.*\/auth\/login/);
    // Alternatively, check for success message if present
    // await expect(this.page.getByText('Registration successful')).toBeVisible();
  }
}