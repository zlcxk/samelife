import { mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { completeQuickProfile } from './helpers';

mkdirSync('evidence/IR-003', { recursive: true });

interface ResearchExportShape {
  sessionId: string;
  environment: string;
  buildVersion: string;
  events: { name: string; metadata?: Record<string, unknown> }[];
  questionSummary: { questionId: string; shown: number; answered: number; skipped: number; totalMs: number }[];
  deeper: { optIn: number; declined: number };
  shareActions: Record<string, number>;
}

test('exports an anonymized research session without answer values', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('start-assessment').click();
  await completeQuickProfile(page);
  await page.getByTestId('decline-deeper').click();
  await page.getByTestId('confirm-result').click();
  await page.goto('/#/studio');

  const downloadPromise = page.waitForEvent('download');
  await page.getByTestId('download-research').click();
  const download = await downloadPromise;
  await download.saveAs('evidence/IR-003/sample-research-export.json');
  const raw = await readFile('evidence/IR-003/sample-research-export.json', 'utf8');
  const data = JSON.parse(raw) as ResearchExportShape;

  expect(data.sessionId).toBeTruthy();
  expect(data.environment).toBe('prototype');
  expect(data.buildVersion).toBeTruthy();
  expect(data.events.some((event) => event.name === 'question_shown')).toBe(true);
  expect(data.events.some((event) => event.name === 'question_answered')).toBe(true);
  expect(data.questionSummary.length).toBeGreaterThanOrEqual(12);
  expect(data.questionSummary.every((item) => item.shown === 1 && item.answered === 1)).toBe(true);
  expect(data.deeper.declined).toBe(1);
  expect(raw).not.toContain('50_75k');
  expect(raw).not.toContain('manufacturing');
  expect(raw).not.toContain('urban');
  expect(raw).not.toContain('west');
  expect(raw).not.toContain('35_44');
  expect(raw).not.toContain('employer_partial');
});

test('records a skipped question without recording its answer', async ({ page }) => {
  await page.goto('/#/assessment');
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.getByTestId('skip').click();
  await page.goto('/#/studio');

  const downloadPromise = page.waitForEvent('download');
  await page.getByTestId('download-research').click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).toBeTruthy();
  const raw = await readFile(path!, 'utf8');
  const data = JSON.parse(raw) as ResearchExportShape;
  expect(data.events.some((event) => event.name === 'question_skipped')).toBe(true);
  expect(raw).not.toContain('urban');
});