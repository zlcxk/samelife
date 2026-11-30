import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { completeToResult } from './helpers';

mkdirSync('evidence/IR-007', { recursive: true });

test('completes the privacy-safe core loop', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: /your life,\s*seen from another side/i }),
  ).toBeVisible();
  await expect(page.getByTestId('boundary-notice')).toContainText(
    /not a personal prediction/i,
  );

  await completeToResult(page);
  await expect(page.getByTestId('primary-match')).toContainText(
    'Factory Shift Worker Household',
  );
  await expect(page.getByTestId('exploratory-match')).toContainText('Exploratory match');
  await expect(page.getByTestId('why-match')).toContainText(/comparable/i);
  await expect(page.getByTestId('role-preview')).toBeVisible();
  await expect(page.getByTestId('coverage')).toContainText('Complete');
  await expect(page.locator('body')).not.toContainText(/\d+%/);
  await page.screenshot({ path: 'evidence/IR-002/full-loop.png', fullPage: true });

  await page.getByTestId('feedback-accurate').click();
  await expect(page.getByRole('status')).toContainText(/feedback is queued/i);

  await page.getByTestId('create-postcard').click();
  await expect(page.getByTestId('postcard')).toBeVisible();
  await expect(page.getByTestId('postcard-front')).toBeVisible();
  await expect(page.getByTestId('postcard-front').getByRole('img')).toHaveAttribute(
    'alt',
    /illustrative industrial/i,
  );
  await expect(page.getByTestId('postcard-back')).toContainText('A Life Around the Factory');
  await expect(page.getByTestId('postcard-module-work')).toBeVisible();
  await expect(page.getByTestId('postcard-module-home')).toBeVisible();
  await expect(page.getByTestId('postcard-module-family')).toBeVisible();
  await expect(page.getByTestId('postcard-module-publicSupport')).toHaveCount(0);

  await page.getByTestId('module-family').uncheck();
  await expect(page.getByTestId('postcard-module-family')).toHaveCount(0);
  await page.getByTestId('module-publicSupport').check();
  await expect(page.getByTestId('postcard-module-publicSupport')).toBeVisible();

  await page.getByTestId('copy-link').click();
  await expect(page.getByTestId('postcard-message')).toContainText(/copied/i);
  const clipboard = decodeURIComponent(
    await page.evaluate(() => navigator.clipboard.readText()),
  );
  expect(clipboard).toContain('#/share/archetype-factory');
  expect(clipboard).toContain('modules=work,home,publicSupport');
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

  const frontDownloadPromise = page.waitForEvent('download');
  await page.getByTestId('download-front').click();
  const frontDownload = await frontDownloadPromise;
  expect(frontDownload.suggestedFilename()).toContain('same-life-archetype-factory-front.png');
  await frontDownload.saveAs('evidence/IR-007/postcard-front.png');

  const backDownloadPromise = page.waitForEvent('download');
  await page.getByTestId('download-back').click();
  const backDownload = await backDownloadPromise;
  expect(backDownload.suggestedFilename()).toContain('same-life-archetype-factory-back.png');
  await backDownload.saveAs('evidence/IR-007/postcard-back.png');

  await page.goto(clipboard);
  await expect(page.getByTestId('shared-postcard')).toBeVisible();
  await expect(page.getByTestId('postcard-module-work')).toBeVisible();
  await expect(page.getByTestId('postcard-module-publicSupport')).toBeVisible();
  await expect(page.getByTestId('postcard-module-family')).toHaveCount(0);
  await expect(page.getByTestId('module-work')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('50_75k');
  await page.screenshot({
    path: 'evidence/IR-007/shared-postcard-1440.png',
    fullPage: true,
  });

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
  await expect(page.getByTestId('exploratory-match')).toContainText('Exploratory match');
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