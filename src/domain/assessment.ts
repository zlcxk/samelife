import { fieldPurpose, INCOME_RANGES } from '../data/synthetic';
import type {
  AnswerValue,
  AssessmentAnswers,
  AssessmentQuestion,
  AssessmentTemplate,
  DimensionKey,
  NormalizedProfile,
  ProfileCoverage,
} from './types';

export interface CoverageResult {
  coverage: ProfileCoverage;
  missingMappingDimensions: DimensionKey[];
  missingProfileFields: string[];
  profileCompleteness: ProfileCoverage;
}

export function isAnswered(value: AnswerValue | undefined): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

export function shouldShowQuestion(
  question: AssessmentQuestion,
  answers: AssessmentAnswers,
): boolean {
  if (!question.dependsOn) return true;
  const value = answers[question.dependsOn.questionId];
  return typeof value === 'string' && question.dependsOn.oneOf.includes(value);
}

export function visibleDeeperQuestions(
  answers: AssessmentAnswers,
  template: AssessmentTemplate,
): AssessmentQuestion[] {
  return template.deeperQuestions.filter((question) => shouldShowQuestion(question, answers));
}

export function visibleQuestions(
  answers: AssessmentAnswers,
  template: AssessmentTemplate,
  deeperEnabled: boolean,
): AssessmentQuestion[] {
  return [
    ...template.quickQuestions,
    ...(deeperEnabled ? visibleDeeperQuestions(answers, template) : []),
  ];
}

export function computeCoverage(
  answers: AssessmentAnswers,
  template: AssessmentTemplate,
): CoverageResult {
  const missingMappingDimensions = [
    ...new Set(
      template.quickQuestions
        .filter(
          (question) =>
            fieldPurpose(question.id) === 'mapping_input' && !isAnswered(answers[question.id]),
        )
        .map((question) => question.dimension),
    ),
  ];
  const missingProfileFields = template.quickQuestions
    .filter((question) => !isAnswered(answers[question.id]))
    .map((question) => question.id);
  const coverage: ProfileCoverage =
    missingMappingDimensions.length === 0
      ? 'Complete'
      : missingMappingDimensions.length <= 2
        ? 'Partial'
        : 'Limited';
  const profileCompleteness: ProfileCoverage =
    missingProfileFields.length === 0
      ? 'Complete'
      : missingProfileFields.length <= 3
        ? 'Partial'
        : 'Limited';
  return {
    coverage,
    missingMappingDimensions,
    missingProfileFields,
    profileCompleteness,
  };
}

function stringAnswer(answers: AssessmentAnswers, id: string): string | null {
  const value = answers[id];
  return typeof value === 'string' && value.trim().length > 0 ? value : null;
}

function numberAnswer(answers: AssessmentAnswers, id: string): number | null {
  const value = answers[id];
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function incomeAnswer(answers: AssessmentAnswers, id: string): [number, number] | null {
  const value = stringAnswer(answers, id);
  return value && INCOME_RANGES[value] ? INCOME_RANGES[value] : null;
}

function burdenAnswer(
  answers: AssessmentAnswers,
  id: string,
): 'none' | 'light' | 'moderate' | 'heavy' | 'unknown' {
  const value = stringAnswer(answers, id);
  if (value === 'none' || value === 'light' || value === 'moderate' || value === 'heavy') {
    return value;
  }
  return 'unknown';
}

export function normalizeAnswers(
  answers: AssessmentAnswers,
  template: AssessmentTemplate,
): NormalizedProfile {
  const { missingMappingDimensions, missingProfileFields, profileCompleteness } = computeCoverage(
    answers,
    template,
  );
  const housingBurdenValue = stringAnswer(answers, 'housing_burden');
  const housingBurden =
    housingBurdenValue === 'light' || housingBurdenValue === 'moderate' || housingBurdenValue === 'heavy'
      ? housingBurdenValue
      : 'unknown';
  const incomeStabilityValue = stringAnswer(answers, 'income_stability');
  const incomeStability =
    incomeStabilityValue === 'stable' ||
    incomeStabilityValue === 'variable' ||
    incomeStabilityValue === 'uncertain'
      ? incomeStabilityValue
      : 'unknown';
  return {
    householdIncomeRange: incomeAnswer(answers, 'household_income'),
    individualIncomeRange: incomeAnswer(answers, 'individual_income'),
    earners: numberAnswer(answers, 'earners'),
    householdSize: numberAnswer(answers, 'household_size'),
    householdStructure: stringAnswer(answers, 'household_structure'),
    ageBand: stringAnswer(answers, 'age_band'),
    usRegion: stringAnswer(answers, 'us_region'),
    incomeStability,
    employmentStatus: stringAnswer(answers, 'employment_status'),
    occupation: stringAnswer(answers, 'occupation'),
    employmentRelationship: stringAnswer(answers, 'employment_relationship'),
    housingTenure: stringAnswer(answers, 'housing_tenure'),
    housingBurden,
    education: stringAnswer(answers, 'education'),
    lifecycle: stringAnswer(answers, 'lifecycle'),
    caregiving: stringAnswer(answers, 'caregiving'),
    protection: stringAnswer(answers, 'protection'),
    geography: stringAnswer(answers, 'geography'),
    consumption: stringAnswer(answers, 'consumption'),
    assetsBurden: burdenAnswer(answers, 'assets_burden'),
    debtBurden: burdenAnswer(answers, 'debt_burden'),
    missingMappingDimensions,
    missingProfileFields,
    profileCompleteness,
  };
}

export function firstUnansweredIndex(
  questions: AssessmentQuestion[],
  answers: AssessmentAnswers,
  startAt = 0,
): number {
  for (let index = startAt; index < questions.length; index += 1) {
    if (!isAnswered(answers[questions[index].id]) && !questions[index].skipAllowed) {
      return index;
    }
  }
  return -1;
}