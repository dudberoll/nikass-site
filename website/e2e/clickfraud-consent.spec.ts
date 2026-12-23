import { expect, test } from '@playwright/test';

const container = 'https://stat1.clickfraud.ru/js/script_6lG7SIIG.js';

test('loads ClickFraud only after informed consent and after reload', async ({ page }) => {
  const requests: string[] = [];
  await page.route(container, route => { requests.push(route.request().url()); return route.fulfill({ contentType: 'application/javascript', body: '' }); });
  await page.goto('/checkout');
  await expect(page.getByRole('button', { name: 'Согласен' })).toBeVisible();
  expect(requests).toHaveLength(0);
  await page.getByRole('button', { name: 'Согласен' }).click();
  await expect.poll(() => requests.length).toBe(1);
  await page.reload();
  await expect.poll(() => requests.length).toBe(2);
  await expect(page.getByRole('button', { name: 'Согласен' })).toBeHidden();
});

test('asks existing analytics users for consent to the new service', async ({ context, page, baseURL }) => {
  await context.addCookies([{ name: 'nikass_analytics_consent', value: 'accepted', url: baseURL! }]);
  let requests = 0;
  await page.route(container, route => { requests++; return route.fulfill({ contentType: 'application/javascript', body: '' }); });
  await page.goto('/checkout');
  await expect(page.getByRole('button', { name: 'Согласен' })).toBeVisible();
  expect(requests).toBe(0);
});
