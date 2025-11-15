import { test, expect } from '@playwright/test';

test.describe('Login Page Navigation Links', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#/login');
  });

  test('Forgot Password link goes to correct route', async ({ page }) => {
    await page.click('text=Forgot Password?');
    await expect(page).toHaveURL(/\/forgot-password$/);
  });

  test('Sign Up link goes to register page', async ({ page }) => {
    await page.click('text=Sign Up');
    await expect(page).toHaveURL(/\/register$/);
  });
});
