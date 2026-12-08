import { test, expect, Page } from '@playwright/test';
import { users } from '../data/users';
import { product, customer, requiredFieldCases, messages } from '../data/checkout';
import { login } from './helpers';

async function addProductAndOpenCart(page: Page) {
  await login(page, users.standard);
  await page
    .getByTestId('inventory-item')
    .filter({ hasText: product.name })
    .getByRole('button', { name: 'Add to cart' })
    .click();
  await page.getByTestId('shopping-cart-link').click();
}

async function fillCustomerInfo(page: Page, data: { firstName: string; lastName: string; postalCode: string }) {
  await page.getByTestId('firstName').fill(data.firstName);
  await page.getByTestId('lastName').fill(data.lastName);
  await page.getByTestId('postalCode').fill(data.postalCode);
  await page.getByTestId('continue').click();
}

test.describe('E2E-602 Cart and checkout', () => {
  test.beforeEach(async ({ page }) => {
    await addProductAndOpenCart(page);
  });

  test('cart shows the added product with its price', async ({ page }) => {
    const line = page.getByTestId('inventory-item').filter({ hasText: product.name });
    await expect(line).toHaveCount(1);
    await expect(line.getByTestId('inventory-item-price')).toHaveText(product.price);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  for (const c of requiredFieldCases) {
    test(`checkout requires ${c.title}`, async ({ page }) => {
      await page.getByTestId('checkout').click();
      await fillCustomerInfo(page, c.data);
      await expect(page.getByTestId('error')).toHaveText(c.error);
    });
  }

  test('overview shows product and item total', async ({ page }) => {
    await page.getByTestId('checkout').click();
    await fillCustomerInfo(page, customer);
    const line = page.getByTestId('inventory-item').filter({ hasText: product.name });
    await expect(line).toBeVisible();
    await expect(line.getByTestId('inventory-item-price')).toHaveText(product.price);
    await expect(page.getByTestId('subtotal-label')).toHaveText(messages.itemTotal);
  });

  test('order completes with confirmation', async ({ page }) => {
    await page.getByTestId('checkout').click();
    await fillCustomerInfo(page, customer);
    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText(messages.orderComplete);
  });
});
