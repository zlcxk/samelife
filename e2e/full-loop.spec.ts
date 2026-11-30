import { expect, test } from '@playwright/test';
import { completeToResult } from './helpers';

test('completes the privacy-safe core loop', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Your life, seen from another side.' }),
  ).toBeVisible();
  await expect(page.getByTestId('boundary-notice')).toContainText(
    /not a personal prediction/i,
  );

  await completeToResult(page);
  await expect(page.getByTestId('primary-match')).toContainText(
    'Factory Shift Worker Household',
  );
  await expect(page.getByTestId('confidence-mapping')).toContainText('high');
  await expect(page.getByTestId('confidence-basis')).toContainText('Strong basis');
  await expect(page.getByTestId('why-match')).toContainText(/comparable/i);
  await expect(page.getByTestId('role-preview')).toBeVisible();
  await expect(page.getByTestId('coverage')).toContainText('Complete');
  await expect(page.locator('body')).not.toContainText(/\d+%/);
  await page.screenshot({ path: 'evidence/IR-002/full-loop.png', fullPage: true });

  await page.getByTestId('feedback-accurate').click();
  await expect(page.getByRole('status')).toContainText(/feedback is queued/i);

  await page.getByTestId('create-postcard').click();
  await expect(page.getByTestId('postcard')).toBeVisible();
  await expect(page.getByTestId('postcard-income')).toHaveCount(0);
  await page.getByTestId('toggle-income').check();
  await expect(page.getByTestId('postcard-income')).toBeVisible();

  await page.getByTestId('copy-link').click();
  await expect(page.getByTestId('postcard-message')).toContainText(/copied/i);
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toContain('#/share/archetype-factory');
  expect(clipboard).not.toContain('50_75k');
  expect(clipboard).not.toContain('manufacturing');
  expect(page.url()).not.toContain('50_75k');

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'share', {
      value: async () => undefined,
      configurable: true,
    });
  });
  await page.getByTestId('share-card').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: 'Share card' }).click();
  await expect(page.getByTestId('postcard-message')).toContainText(
    /share action completed|share was cancelled/i,
  );

  const downloadPromise = page.waitForEvent('download');
  await page.getByTestId('download-card').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toContain('same-life-archetype-factory.svg');

  await page.goto('/#/share/archetype-factory');
  await expect(page.getByTestId('shared-postcard')).toBeVisible();
  await expect(page.getByTestId('toggle-income')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('50_75k');

  await page.getByTestId('referral-start').click();
  await expect(page.getByTestId('assessment')).toBeVisible();

  await page.goto('/#/atlas');
  await expect(page.getByTestId('atlas-card-archetype-factory')).toBeVisible();
  await page.getByRole('link', { name: 'Explore this life' }).first().click();
  await expect(page.getByTestId('archetype-page')).toBeVisible();
  await expect(page.getByTestId('life-profile')).toContainText('Definition');
  await expect(page.getByTestId('life-card-lc-1')).toContainText('Research finding');

  await page.goto('/#/model-card');
  await expect(page.getByTestId('model-card')).toBeVisible();
  await expect(page.getByTestId('model-card')).toContainText('Synthetic fixture');

  await page.goto('/#/studio');
  await expect(page.getByTestId('studio')).toBeVisible();
  await expect(page.getByTestId('studio-funnel')).toContainText('Landing visit');
});

test('keeps an exploratory result when core dimensions are skipped', async ({ page }) => {
  await page.goto('/#/assessment');
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('decline-deeper').click();
  await expect(page.getByTestId('review-coverage')).toContainText('Limited');
  await page.getByTestId('confirm-result').click();
  await expect(page.getByTestId('exploratory-notice')).toBeVisible();
  await expect(page.getByTestId('confidence-mapping')).toContainText('low');
});

test('supports the Deeper Profile branch', async ({ page }) => {
  await page.goto('/#/assessment');
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await expect(page.getByTestId('deeper-prompt')).toBeVisible();
  await page.getByTestId('enable-deeper').click();
  await expect(page.getByTestId('assessment')).toBeVisible();
  await expect(page.getByText(/Deeper profile/i).first()).toBeVisible();
});