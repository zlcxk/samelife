import type { Page } from '@playwright/test';

export async function choose(page: Page, value: string) {
  await page.getByTestId(`option-${value}`).click();
  await page.getByTestId('continue').click();
}

export async function enterNumber(page: Page, id: string, value: string) {
  await page.getByTestId(`question-${id}`).fill(value);
  await page.getByTestId('continue').click();
}

export async function completeQuickProfile(page: Page) {
  await choose(page, 'urban');
  await enterNumber(page, 'household_size', '3');
  await enterNumber(page, 'earners', '2');
  await choose(page, '50_75k');
  await choose(page, 'variable');
  await choose(page, 'employed_full_time');
  await choose(page, 'manufacturing');
  await choose(page, 'rent');
  await choose(page, 'heavy');
  await choose(page, 'high_school');
  await choose(page, 'mid_career');
  await choose(page, 'employer_partial');
}

export async function completeToResult(page: Page) {
  await page.goto('/');
  await page.getByTestId('start-assessment').click();
  await completeQuickProfile(page);
  await page.getByTestId('decline-deeper').click();
  await page.getByTestId('confirm-result').click();
  await page.getByTestId('result').waitFor();
}

export async function completeToPostcard(page: Page) {
  await completeToResult(page);
  await page.getByTestId('create-postcard').click();
  await page.getByTestId('postcard').waitFor();
}