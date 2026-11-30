import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { completeToPostcard, completeToResult } from './helpers';

async function expectNoWcagViolations(page: import('@playwright/test').Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  expect(results.violations).toEqual([]);
}

test('landing, atlas, profile and model card have no WCAG A/AA violations', async ({ page }) => {
  await page.goto('/');
  await expectNoWcagViolations(page);

  await page.goto('/#/atlas');
  await expectNoWcagViolations(page);

  await page.goto('/#/atlas/archetype-factory');
  await expectNoWcagViolations(page);

  await page.goto('/#/model-card');
  await expectNoWcagViolations(page);

  await page.goto('/#/studio');
  await expectNoWcagViolations(page);
});

test('assessment, result and postcard have no WCAG A/AA violations', async ({ page }) => {
  await page.goto('/#/assessment');
  await expectNoWcagViolations(page);

  await completeToResult(page);
  await expectNoWcagViolations(page);

  await completeToPostcard(page);
  await expectNoWcagViolations(page);
});

test('keyboard users can start the assessment', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('start-assessment').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('assessment')).toBeVisible();
});