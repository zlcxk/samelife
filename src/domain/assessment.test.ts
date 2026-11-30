import { describe, expect, it } from 'vitest';
import { ASSESSMENT_TEMPLATE } from '../data/synthetic';
import type { AssessmentAnswers } from './types';
import {
  computeCoverage,
  normalizeAnswers,
  visibleDeeperQuestions,
  visibleQuestions,
} from './assessment';

const completeAnswers: AssessmentAnswers = {
  geography: 'urban',
  us_region: 'west',
  age_band: '35_44',
  household_size: 3,
  household_structure: 'couple_children',
  earners: 2,
  household_income: '50_75k',
  income_stability: 'variable',
  employment_status: 'employed_full_time',
  occupation: 'manufacturing',
  housing_tenure: 'rent',
  housing_burden: 'heavy',
  education: 'high_school',
  lifecycle: 'mid_career',
  protection: 'employer_partial',
  individual_income: '25_50k',
  assets_burden: 'prefer_not_to_say',
  debt_burden: 'moderate',
  caregiving: 'children',
  consumption: 'frugal',
};

describe('assessment engine', () => {
  it('keeps Quick Profile within 10–12 core questions', () => {
    expect(ASSESSMENT_TEMPLATE.quickQuestions.length).toBeGreaterThanOrEqual(10);
    expect(ASSESSMENT_TEMPLATE.quickQuestions.length).toBeLessThanOrEqual(12);
    expect(visibleQuestions({}, ASSESSMENT_TEMPLATE, false)).toHaveLength(
      ASSESSMENT_TEMPLATE.quickQuestions.length,
    );
  });

  it('collects age band and broad region and moves earners to Deeper', () => {
    const quickIds = ASSESSMENT_TEMPLATE.quickQuestions.map((question) => question.id);
    const deeperIds = ASSESSMENT_TEMPLATE.deeperQuestions.map((question) => question.id);
    expect(quickIds).toEqual(
      expect.arrayContaining([
        'age_band',
        'us_region',
        'geography',
        'household_size',
        'household_structure',
        'education',
        'employment_status',
        'occupation',
        'household_income',
        'income_stability',
        'housing_tenure',
        'housing_burden',
      ]),
    );
    expect(quickIds).not.toContain('earners');
    expect(quickIds).not.toContain('protection');
    expect(quickIds).not.toContain('lifecycle');
    expect(deeperIds).toEqual(expect.arrayContaining(['earners', 'protection', 'lifecycle']));
  });

  it('adds adaptive Deeper questions only for the matching branch', () => {
    const gigAnswers = { ...completeAnswers, employment_status: 'gig_platform' };
    const gigQuestions = visibleDeeperQuestions(gigAnswers, ASSESSMENT_TEMPLATE).map((q) => q.id);
    expect(gigQuestions).toContain('gig_volatility');
    expect(gigQuestions).toContain('gig_dependence');

    const retiredQuestions = visibleDeeperQuestions(
      { ...completeAnswers, employment_status: 'retired' },
      ASSESSMENT_TEMPLATE,
    ).map((q) => q.id);
    expect(retiredQuestions).toContain('pension_source');
    expect(retiredQuestions).not.toContain('gig_volatility');

    const careQuestions = visibleDeeperQuestions(
      { ...completeAnswers, caregiving: 'children' },
      ASSESSMENT_TEMPLATE,
    ).map((q) => q.id);
    expect(careQuestions).toContain('care_responsibility');
  });

  it('classifies Profile Coverage as Complete, Partial or Limited', () => {
    expect(computeCoverage(completeAnswers, ASSESSMENT_TEMPLATE).coverage).toBe('Complete');

    const partial: AssessmentAnswers = { ...completeAnswers };
    delete partial.household_income;
    expect(computeCoverage(partial, ASSESSMENT_TEMPLATE).coverage).toBe('Partial');

    const limited: AssessmentAnswers = { ...completeAnswers };
    delete limited.household_income;
    delete limited.household_size;
    delete limited.housing_burden;
    delete limited.education;
    const result = computeCoverage(limited, ASSESSMENT_TEMPLATE);
    expect(result.coverage).toBe('Limited');
    expect(result.missingMappingDimensions).toEqual(
      expect.arrayContaining(['income', 'household', 'housing', 'education']),
    );
  });

  it('does not treat profile-only gaps as mapping coverage gaps', () => {
    const profileOnly: AssessmentAnswers = { ...completeAnswers };
    delete profileOnly.age_band;
    delete profileOnly.us_region;
    delete profileOnly.occupation;
    delete profileOnly.household_structure;
    const result = computeCoverage(profileOnly, ASSESSMENT_TEMPLATE);
    expect(result.coverage).toBe('Complete');
    expect(result.missingMappingDimensions).toEqual([]);
    expect(result.missingProfileFields).toEqual(
      expect.arrayContaining(['age_band', 'us_region', 'occupation', 'household_structure']),
    );
  });

  it('uses annual before-tax income and removes redundant tax questions', () => {
    const allQuestions = [
      ...ASSESSMENT_TEMPLATE.quickQuestions,
      ...ASSESSMENT_TEMPLATE.deeperQuestions,
    ];
    const ids = allQuestions.map((question) => question.id);
    expect(ids).not.toContain('tax_basis');
    expect(ids).not.toContain('income_period');

    const householdIncome = ASSESSMENT_TEMPLATE.quickQuestions.find(
      (question) => question.id === 'household_income',
    );
    const individualIncome = ASSESSMENT_TEMPLATE.deeperQuestions.find(
      (question) => question.id === 'individual_income',
    );
    expect(householdIncome?.prompt).toMatch(/annual income before taxes/i);
    expect(individualIncome?.prompt).toMatch(/annual income before taxes/i);
    expect(householdIncome?.options?.every((option) => /per year/i.test(option.label))).toBe(true);
    expect(individualIncome?.options?.every((option) => /per year/i.test(option.label))).toBe(true);
  });

  it('normalizes income, household and burden answers', () => {
    const profile = normalizeAnswers(completeAnswers, ASSESSMENT_TEMPLATE);
    expect(profile.householdIncomeRange).toEqual([50_000, 75_000]);
    expect(profile.individualIncomeRange).toEqual([25_000, 50_000]);
    expect(profile.earners).toBe(2);
    expect(profile.householdSize).toBe(3);
    expect(profile.householdStructure).toBe('couple_children');
    expect(profile.ageBand).toBe('35_44');
    expect(profile.usRegion).toBe('west');
    expect(profile.housingBurden).toBe('heavy');
    expect(profile.assetsBurden).toBe('unknown');
    expect(profile.missingMappingDimensions).toEqual([]);
  });

  it('records skipped core dimensions instead of imputing them', () => {
    const skipped: AssessmentAnswers = { ...completeAnswers, household_income: null };
    const profile = normalizeAnswers(skipped, ASSESSMENT_TEMPLATE);
    expect(profile.householdIncomeRange).toBeNull();
    expect(profile.missingMappingDimensions).toContain('income');
  });
});