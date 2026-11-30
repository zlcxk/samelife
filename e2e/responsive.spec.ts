import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { completeToPostcard, completeToResult } from './helpers';

const SCREENSHOTS = 'evidence/IR-002/screenshots';
mkdirSync(SCREENSHOTS, { recursive: true });

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

async function expectNoStudioNav(page: Page) {
  await expect(page.locator('a[href="#/studio"]')).toHaveCount(0);
}

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 1024, height: 768 },
  { name: 'mobile', width: 390, height: 844 },
];

for (const viewport of viewports) {
  test.describe(viewport.name, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test(`home and Atlas fit at ${viewport.width}px`, async ({ page }) => {
      await page.goto('/');
      await expect(page.getByTestId('start-assessment')).toBeVisible();
      await expect(page.getByTestId('boundary-notice')).toBeVisible();
      const alignment = await page.evaluate(() => {
        const title = document.querySelector('#landing-title');
        const actions = document.querySelector('.landing-hero .hero__actions');
        return {
          title: title ? getComputedStyle(title).textAlign : '',
          actions: actions ? getComputedStyle(actions).justifyContent : '',
        };
      });
      expect(alignment.title).toBe('center');
      expect(alignment.actions).toBe('center');
      await expectNoStudioNav(page);
      await expectNoHorizontalOverflow(page);
      await page.screenshot({
        path: `${SCREENSHOTS}/home-${viewport.width}.png`,
        fullPage: true,
      });

      await page.goto('/#/atlas');
      await expect(page.getByTestId('atlas-search')).toBeVisible();
      await expect(page.getByTestId('filter-region')).toBeVisible();
      await expect(page.getByTestId('atlas-card-archetype-factory')).toBeVisible();
      await expectNoStudioNav(page);
      await expectNoHorizontalOverflow(page);
      await page.screenshot({
        path: `${SCREENSHOTS}/atlas-${viewport.width}.png`,
        fullPage: true,
      });
    });
  });
}

test('mobile assessment and role detail fit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/assessment');
  await expect(page.getByTestId('assessment')).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.screenshot({ path: `${SCREENSHOTS}/assessment-390.png`, fullPage: true });

  await page.goto('/#/atlas/archetype-factory');
  await expect(page.getByTestId('life-profile')).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.screenshot({ path: `${SCREENSHOTS}/profile-390.png`, fullPage: true });
});

test('desktop result and postcard fit', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await completeToResult(page);
  await expectNoHorizontalOverflow(page);
  await page.screenshot({ path: `${SCREENSHOTS}/result-1440.png`, fullPage: true });

  await completeToPostcard(page);
  await expect(page.getByTestId('postcard')).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.screenshot({ path: `${SCREENSHOTS}/postcard-1440.png`, fullPage: true });
});

test('mobile postcard preview and controls fit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await completeToPostcard(page);
  await expect(page.getByTestId('postcard-front')).toBeVisible();
  await expect(page.getByTestId('postcard-back')).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.screenshot({ path: `${SCREENSHOTS}/postcard-390.png`, fullPage: true });
});

test('Atlas search and filters remain usable', async ({ page }) => {
  await page.goto('/#/atlas');
  await expect(page.getByTestId('atlas-search')).toBeVisible();
  await page.getByTestId('atlas-search').fill('factory');
  await expect(page.getByTestId('atlas-card-archetype-factory')).toBeVisible();
  await page.getByTestId('atlas-search').fill('not-a-real-place');
  await expect(page.getByText(/no published profiles match/i)).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters', exact: true }).click();
  await expect(page.getByTestId('atlas-card-archetype-factory')).toBeVisible();
  await expectNoStudioNav(page);
});

test('public pages expose alt text for images', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('img');
  const count = await images.count();
  for (let index = 0; index < count; index += 1) {
    await expect(images.nth(index)).toHaveAttribute('alt', /.+/);
  }
});