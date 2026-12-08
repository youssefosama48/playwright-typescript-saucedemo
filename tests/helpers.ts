import { Page } from '@playwright/test';

export async function login(page: Page, user: { username: string; password: string }) {
  await page.goto('/');
  await page.getByTestId('username').fill(user.username);
  await page.getByTestId('password').fill(user.password);
  await page.getByTestId('login-button').click();
}
