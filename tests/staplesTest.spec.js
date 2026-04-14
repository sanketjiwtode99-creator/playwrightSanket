import { test, expect } from '@playwright/test';

test('testStaples', async ({ page, context }) => {
  await page.goto('https://www.staples.com/');

  await page.locator(".required").waitFor();
  await page.locator(".required").click();

  await page.locator("#popupItemContainer span:has-text('Create an account')").click();
  await page.locator("//input[@autocomplete='email']").fill("niki@yopmail.com");
  await page.locator("//input[@autocomplete='given-name']").fill("Niki");
  await page.locator("//input[@autocomplete='family-name']").fill("Lauda");
  await page.locator("//input[@autocomplete='tel']").fill("9806172432");
  await page.locator("//input[@autocomplete='new-password']").fill("Admin@12345");

  await page.getByRole('button', {name: "Create Account"}).click();

  await page.locator("header #logo-link").click();

  await page.locator("[aria-label='Print & Marketing Menu']").click()

  const[newPage] = await Promise.all(
  [context.waitForEvent('page'),
    await page.locator(".scrollbar-container [aria-label='Document Printing']").nth(0).click()]
  )
  
  await newPage.locator("button:has-text('Get started')").click();
  await expect(newPage.locator(".cm-header")).toBeVisible();

//   await expect( newPage.locator("#createNow-button")).toBeDisabled();



});