import { test, expect } from '@playwright/test';

test.describe('Login - Functional Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://chris99-j.github.io/mini-bank/#/login');
    await page.evaluate(() => {
      localStorage.setItem('user', JSON.stringify({
        email: 'test123@vue.com',
        password: 'test'
      }));
    });
  });

  test('Valid login redirects to /home and shows alert', async ({ page }) => {
    page.on('dialog', dialog => {
      expect(dialog.message()).toBe('Login successful!');
      dialog.dismiss();
    });

    await page.fill('input[type="email"]', 'test123@vue.com');
    await page.fill('input[type="password"]', 'test');
    await page.click('button[type="submit"]');

    // safer URL check
    await expect(page).toHaveURL(/mini-bank\/#\/home\/?$/);
  });

});
