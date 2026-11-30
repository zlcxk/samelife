import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

mkdirSync('evidence/IR-005', { recursive: true });

test('shows three published pilot roles with truth labels', async ({ page }) => {
  await page.goto('/#/atlas');
  await expect(page.getByTestId('atlas-card-archetype-factory')).toBeVisible();
  await expect(page.getByTestId('atlas-card-archetype-service')).toBeVisible();
  await expect(page.getByTestId('atlas-card-archetype-rural')).toBeVisible();
  await expect(page.getByText(/not ranked by social status/i)).toBeVisible();
  await page.screenshot({ path: 'evidence/IR-005/atlas-three-roles.png', fullPage: true });

  await page.getByRole('link', { name: 'Explore this life' }).nth(1).click();
  await expect(page.getByTestId('archetype-page')).toContainText('County Service Worker');
  await expect(page.getByTestId('persona-persona-lina')).toBeVisible();
  await expect(page.getByTestId('life-card-svc-lc-1')).toContainText('Illustrative detail');
  await expect(page.getByTestId('life-card-svc-lc-6')).toContainText('Illustrative detail');
  await expect(page.getByTestId('life-card-svc-lc-2')).toContainText('Illustrative detail');
  await expect(page.getByText(/last updated 2026-11-30/i)).toBeVisible();
  await page.screenshot({
    path: 'evidence/IR-005/role-service-1440.png',
    fullPage: true,
  });

  await page.goto('/#/atlas/archetype-rural');
  await expect(page.getByTestId('archetype-page')).toContainText('Rural Commuting Household');
  await expect(page.getByTestId('persona-persona-fang')).toBeVisible();
  await expect(page.getByTestId('life-card-rural-lc-1')).toContainText('Illustrative detail');
  await page.screenshot({ path: 'evidence/IR-005/role-rural-1440.png', fullPage: true });
});