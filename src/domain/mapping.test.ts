import { describe, expect, it } from 'vitest';
import { ASSESSMENT_TEMPLATE, CANDIDATES, US_REFERENCE_SAMPLE } from '../data/synthetic';
import type { AssessmentAnswers, CandidateGroup } from './types';
import { computeCoverage, normalizeAnswers } from './assessment';
import {
  candidateDistance,
  computeOriginPosition,
  isCandidateUsable,
  mapProfile,
  percentileRank,
} from './mapping';

const answers: AssessmentAnswers = {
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
  assets_burden: 'light',
  debt_burden: 'moderate',
  caregiving: 'children',
  consumption: 'frugal',
};

const profile = normalizeAnswers(answers, ASSESSMENT_TEMPLATE);

describe('mapping pipeline', () => {
  it('computes percentile ranks and origin positions', () => {
    expect(percentileRank([10, 20, 30], 20)).toBeGreaterThan(0);
    expect(percentileRank([10, 20, 30], 20)).toBeLessThan(100);
    const origin = computeOriginPosition(profile, US_REFERENCE_SAMPLE);
    for (const value of Object.values(origin)) {
      if (value !== null) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(100);
      }
    }
  });

  it('matches the fixture profile to the factory candidate', () => {
    const result = mapProfile(profile, 'Complete');
    expect(result.primaryMatch.candidate.id).toBe('candidate-factory');
    expect(result.profileCoverage).toBe('Complete');
    expect(result.mappingConfidence).toBe('high');
    expect(result.confidenceBasis).toBe('Exploratory');
    expect(result.whyMatch).toMatch(/comparable/i);
    expect(result.whyMatch).not.toContain('%');
    expect(result.materialDifferences).toEqual(expect.any(Array));
    expect(result.exploratory).toBe(false);
    expect(result.nonComparableDimensions).toEqual(
      expect.arrayContaining(['geography', 'lifeCircumstances']),
    );
    expect(result.versions.mappingModel).toBeTruthy();
    expect(result.synthetic).toBe(true);
    expect(result).not.toHaveProperty('similarity');
  });

  it('can match a different pilot role for a service-worker profile', () => {
    const serviceProfile = normalizeAnswers(
      {
        ...answers,
        occupation: 'service',
        household_income: '25_50k',
        household_size: 2,
        housing_burden: 'moderate',
        education: 'some_college',
        income_stability: 'stable',
      },
      ASSESSMENT_TEMPLATE,
    );
    const result = mapProfile(serviceProfile, 'Complete');
    expect(result.primaryMatch.candidate.id).toBe('candidate-service');
    expect(result.primaryMatch.candidate.archetypeId).toBe('archetype-service');
  });

  it('keeps mapping output unchanged when profile-only fields are missing', () => {
    const fullProfile = normalizeAnswers(answers, ASSESSMENT_TEMPLATE);
    const sparseAnswers = {
      ...answers,
      age_band: null,
      us_region: null,
      occupation: null,
      household_structure: null,
    };
    const coverage = computeCoverage(sparseAnswers, ASSESSMENT_TEMPLATE).coverage;
    const sparseProfile = normalizeAnswers(sparseAnswers, ASSESSMENT_TEMPLATE);
    const fullResult = mapProfile(fullProfile, 'Complete');
    const sparseResult = mapProfile(sparseProfile, coverage);

    expect(sparseResult.primaryMatch.candidate.id).toBe(fullResult.primaryMatch.candidate.id);
    expect(sparseResult.primaryMatch.distance).toBe(fullResult.primaryMatch.distance);
    expect(sparseResult.whyMatch).toBe(fullResult.whyMatch);
    expect(sparseResult.materialDifferences).toEqual(fullResult.materialDifferences);
  });

  it('downgrades missing core dimensions to exploration', () => {
    const incomplete = normalizeAnswers(
      {
        ...answers,
        household_income: null,
        housing_burden: null,
        education: null,
      },
      ASSESSMENT_TEMPLATE,
    );
    const result = mapProfile(incomplete, 'Limited');
    expect(result.mappingConfidence).toBe('low');
    expect(result.confidenceBasis).toBe('Exploratory');
    expect(result.exploratory).toBe(true);
    expect(result.materialDifferences.length).toBeGreaterThan(0);
    expect(result.nonComparableDimensions).toEqual(
      expect.arrayContaining(['income', 'housing', 'education']),
    );
  });

  it('is reproducible for identical inputs', () => {
    const first = mapProfile(profile, 'Complete');
    const second = mapProfile(profile, 'Complete');
    expect(second.primaryMatch.candidate.id).toBe(first.primaryMatch.candidate.id);
    expect(second.primaryMatch.distance).toBe(first.primaryMatch.distance);
    expect(second.versions).toEqual(first.versions);
  });

  it('shows multiple candidates when top candidates are close', () => {
    const first = structuredClone(CANDIDATES[0]) as CandidateGroup;
    const second = structuredClone(CANDIDATES[0]) as CandidateGroup;
    second.id = 'candidate-close';
    second.archetypeId = 'archetype-close';
    second.nameEn = 'Close Candidate';
    const result = mapProfile(profile, 'Complete', { candidates: [first, second] });
    expect(result.alternativeMatch).not.toBeNull();
    expect(result.exploratory).toBe(true);
  });

  it('rejects candidates without a usable license', () => {
    const unusable = structuredClone(CANDIDATES[0]) as CandidateGroup;
    unusable.id = 'candidate-unlicensed';
    unusable.license = 'Unknown license';
    expect(isCandidateUsable(unusable)).toBe(false);
    expect(() => mapProfile(profile, 'Complete', { candidates: [unusable] })).toThrow(/licensed/i);
  });

  it('reports similar and different dimensions', () => {
    const result = candidateDistance(profile, CANDIDATES[0]);
    expect(result.similarDimensions).toEqual(
      expect.arrayContaining(['income', 'household', 'housing']),
    );
    expect(result.distance).toBeGreaterThanOrEqual(0);
    expect(result.distance).toBeLessThanOrEqual(1);
  });
});