// Form tests: fill fields, check validation messages, submit successfully.
// Run only this file with:  npx playwright test tests/forms.spec.js
import { test, expect } from '@playwright/test';

test.describe('Registration form', () => {
  // beforeEach runs before every test in this describe block,
  // so each test starts on a fresh, empty form.
  test.beforeEach(async ({ page }) => {
    await page.goto('/form'); // baseURL from playwright.config.js is added in front
    await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
  });

  test('fill every type of field and submit successfully', async ({ page }) => {
    // getByLabel finds an input by its <label> text - this is how a real user sees the form.
    await page.getByLabel('Full name').fill('Afreen Naseem');
    await page.getByLabel('Email').fill('afreen@example.com');
    await page.getByLabel('Password').fill('Secret123');

    // Dropdown: selectOption accepts the visible label or the value.
    await page.getByLabel('Country').selectOption({ label: 'India' });

    // Radio button and checkbox.
    await page.getByLabel('Intermediate').check();
    await page.getByLabel('I accept the terms').check();

    // Assert the values we entered before submitting.
    await expect(page.getByLabel('Full name')).toHaveValue('Afreen Naseem');
    await expect(page.getByLabel('Country')).toHaveValue('in');
    await expect(page.getByLabel('Intermediate')).toBeChecked();
    await expect(page.getByLabel('I accept the terms')).toBeChecked();

    await page.getByRole('button', { name: 'Submit' }).click();

    // The success message appears and the form is cleared.
    await expect(page.getByRole('status')).toHaveText(
      'Welcome, Afreen Naseem! You registered as intermediate.'
    );
    await expect(page.getByLabel('Full name')).toBeEmpty();
  });

  test('submitting an empty form shows all required-field errors', async ({ page }) => {
    await page.getByRole('button', { name: 'Submit' }).click();

    // Each error <div> has an id, so we can check them one by one.
    await expect(page.locator('#fullName-error')).toHaveText('Full name is required');
    await expect(page.locator('#email-error')).toHaveText('Enter a valid email address');
    await expect(page.locator('#password-error')).toHaveText('Password must be at least 8 characters');
    await expect(page.locator('#country-error')).toHaveText('Please select a country');
    await expect(page.locator('#terms-error')).toHaveText('You must accept the terms');

    // No success message when validation fails.
    await expect(page.getByRole('status')).toBeEmpty();
  });

  // Data-driven test: the same steps run once for every row in this array.
  const invalidEmails = ['afreen', 'afreen@', 'afreen@example', 'afreen example.com'];
  for (const email of invalidEmails) {
    test(`rejects invalid email "${email}"`, async ({ page }) => {
      await page.getByLabel('Email').fill(email);
      await page.getByRole('button', { name: 'Submit' }).click();
      await expect(page.locator('#email-error')).toHaveText('Enter a valid email address');
    });
  }

  test('a short password is rejected, then accepted after fixing it', async ({ page }) => {
    const passwordError = page.locator('#password-error');

    await page.getByLabel('Password').fill('abc');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(passwordError).toHaveText('Password must be at least 8 characters');

    // fill() replaces the old value, so we don't need to clear the field first.
    await page.getByLabel('Password').fill('abcdefgh');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(passwordError).toBeEmpty();
  });

  test('typing with the keyboard and submitting with Enter', async ({ page }) => {
    // pressSequentially types one key at a time, like a real user (fires key events).
    await page.getByLabel('Full name').pressSequentially('Haris Khan');
    await page.getByLabel('Email').fill('haris@example.com');
    await page.getByLabel('Password').fill('Password1');
    await page.getByLabel('Country').selectOption('uk'); // select by value this time
    await page.getByLabel('I accept the terms').check();

    // Pressing Enter inside a text field submits the form.
    await page.getByLabel('Password').press('Enter');

    await expect(page.getByRole('status')).toContainText('Welcome, Haris Khan!');
    // Beginner is the default radio choice because we never changed it.
    await expect(page.getByRole('status')).toContainText('beginner');
  });
});
