import type { DimensionKey } from './types';

export const DIMENSION_LABELS: Record<DimensionKey, string> = {
  income: 'Income and household economy',
  employment: 'Work and employment',
  education: 'Education and skills',
  household: 'Household and care',
  housing: 'Housing and living costs',
  geography: 'Geography and mobility',
  protection: 'Social protection',
  consumption: 'Consumption',
  lifeCircumstances: 'Life circumstances',
};

export function dimensionList(dimensions: DimensionKey[]): string {
  if (dimensions.length === 0) return 'no dimensions';
  if (dimensions.length === 1) return DIMENSION_LABELS[dimensions[0]];
  if (dimensions.length === 2) {
    return `${DIMENSION_LABELS[dimensions[0]]} and ${DIMENSION_LABELS[dimensions[1]]}`;
  }
  return `${dimensions
    .slice(0, -1)
    .map((dimension) => DIMENSION_LABELS[dimension])
    .join(', ')}, and ${DIMENSION_LABELS[dimensions[dimensions.length - 1]]}`;
}