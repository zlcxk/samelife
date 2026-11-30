import { CANDIDATES, MODEL_CARD, US_REFERENCE_SAMPLE } from '../data/synthetic';
import type { ReferenceRow } from '../data/synthetic';
import type {
  CandidateGroup,
  CandidateMatch,
  ConfidenceBasis,
  DimensionKey,
  MappingResult,
  ModelCard,
  NormalizedProfile,
  OriginPosition,
  ProfileCoverage,
} from './types';
import { ASSESSMENT_VERSION, DATA_SNAPSHOT_VERSION, MAPPING_MODEL_VERSION } from './types';
import { DIMENSION_LABELS, dimensionList } from './dimensions';

const EDUCATION_ORDER: Record<string, number> = {
  below_high_school: 0,
  high_school: 1,
  some_college: 2,
  bachelor: 3,
  graduate: 4,
};

const BURDEN_ORDER: Record<string, number> = { light: 0, moderate: 1, heavy: 2 };
const STABILITY_ORDER: Record<string, number> = { stable: 0, variable: 1, uncertain: 2 };

export function percentileRank(values: number[], value: number): number {
  if (values.length === 0) return 0;
  const below = values.filter((candidate) => candidate < value).length;
  const equal = values.filter((candidate) => candidate === value).length;
  return ((below + equal / 2) / values.length) * 100;
}

export function computeOriginPosition(
  profile: NormalizedProfile,
  reference: ReferenceRow[] = US_REFERENCE_SAMPLE,
): OriginPosition {
  const incomeMidpoint = profile.householdIncomeRange
    ? (profile.householdIncomeRange[0] + profile.householdIncomeRange[1]) / 2
    : null;
  const householdResource =
    incomeMidpoint !== null && profile.householdSize && profile.householdSize > 0
      ? incomeMidpoint / Math.sqrt(profile.householdSize)
      : null;

  return {
    incomePercentile:
      incomeMidpoint === null
        ? null
        : percentileRank(
            reference.map((row) => row.householdIncome),
            incomeMidpoint,
          ),
    housingBurdenPercentile:
      profile.housingBurden === 'unknown'
        ? null
        : percentileRank(
            reference.map((row) => BURDEN_ORDER[row.housingBurden] ?? 0),
            BURDEN_ORDER[profile.housingBurden] ?? 0,
          ),
    educationPercentile:
      profile.education && EDUCATION_ORDER[profile.education] !== undefined
        ? percentileRank(
            reference.map((row) => EDUCATION_ORDER[row.education] ?? 0),
            EDUCATION_ORDER[profile.education] ?? 0,
          )
        : null,
    employmentStabilityPercentile:
      profile.incomeStability !== 'unknown'
        ? percentileRank(
            reference.map((row) => STABILITY_ORDER[row.employmentStability] ?? 0),
            STABILITY_ORDER[profile.incomeStability] ?? 0,
          )
        : null,
    householdResourcePercentile:
      householdResource === null
        ? null
        : percentileRank(
            reference
              .filter((row) => row.householdSize > 0)
              .map((row) => row.householdIncome / Math.sqrt(row.householdSize)),
            householdResource,
          ),
  };
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function rangeDistance(
  value: number | null,
  range: [number, number],
  scale: number,
): number | null {
  if (value === null) return null;
  if (value >= range[0] && value <= range[1]) return 0;
  const gap = value < range[0] ? range[0] - value : value - range[1];
  return clamp01(gap / scale);
}

export interface CandidateDistance {
  candidate: CandidateGroup;
  distance: number;
  similarDimensions: DimensionKey[];
  differentDimensions: DimensionKey[];
  usedDimensions: DimensionKey[];
}

export function candidateDistance(
  profile: NormalizedProfile,
  candidate: CandidateGroup,
): CandidateDistance {
  const incomeValue = profile.householdIncomeRange
    ? (profile.householdIncomeRange[0] + profile.householdIncomeRange[1]) / 2
    : null;
  const householdValue = profile.householdSize;

  const dimensions: { key: DimensionKey; weight: number; distance: number | null }[] = [
    {
      key: 'income',
      weight: 0.3,
      distance: rangeDistance(incomeValue, candidate.incomeRange, 100_000),
    },
    {
      key: 'household',
      weight: 0.2,
      distance: rangeDistance(householdValue, candidate.householdSizeRange, 6),
    },
    {
      key: 'housing',
      weight: 0.2,
      distance:
        profile.housingBurden === 'unknown'
          ? null
          : clamp01(
              Math.abs(
                (BURDEN_ORDER[profile.housingBurden] ?? 0) - (BURDEN_ORDER[candidate.housingBurden] ?? 0),
              ) / 2,
            ),
    },
    {
      key: 'education',
      weight: 0.15,
      distance:
        !profile.education || EDUCATION_ORDER[profile.education] === undefined
          ? null
          : clamp01(
              Math.abs(
                (EDUCATION_ORDER[profile.education] ?? 0) -
                  (EDUCATION_ORDER[candidate.education] ?? 0),
              ) / 4,
            ),
    },
    {
      key: 'employment',
      weight: 0.15,
      distance:
        profile.incomeStability === 'unknown'
          ? null
          : clamp01(
              Math.abs(
                (STABILITY_ORDER[profile.incomeStability] ?? 0) -
                  (STABILITY_ORDER[candidate.employmentStability] ?? 0),
              ) / 2,
            ),
    },
  ];

  const usable = dimensions.filter(
    (dimension): dimension is { key: DimensionKey; weight: number; distance: number } =>
      dimension.distance !== null,
  );
  const totalWeight = usable.reduce((sum, dimension) => sum + dimension.weight, 0);
  const distance =
    totalWeight === 0
      ? 1
      : usable.reduce((sum, dimension) => sum + dimension.weight * dimension.distance, 0) /
        totalWeight;

  const similarDimensions = usable
    .filter((dimension) => dimension.distance <= 0.25)
    .map((dimension) => dimension.key);
  const differentDimensions = usable
    .filter((dimension) => dimension.distance > 0.5)
    .map((dimension) => dimension.key);

  return {
    candidate,
    distance,
    similarDimensions,
    differentDimensions,
    usedDimensions: usable.map((dimension) => dimension.key),
  };
}

export function isCandidateUsable(candidate: CandidateGroup): boolean {
  return candidate.synthetic && /synthetic fixture/i.test(candidate.license);
}

export interface MappingOptions {
  candidates?: CandidateGroup[];
  reference?: ReferenceRow[];
  modelCard?: ModelCard;
}

export function mapProfile(
  profile: NormalizedProfile,
  coverage: ProfileCoverage,
  options: MappingOptions = {},
): MappingResult {
  const candidates = (options.candidates ?? CANDIDATES).filter(isCandidateUsable);
  if (candidates.length === 0) {
    throw new Error('No licensed candidate data is available for the intended use.');
  }

  const matches: CandidateMatch[] = candidates
    .map((candidate) => {
      const result = candidateDistance(profile, candidate);
      return {
        candidate,
        distance: result.distance,
        evidenceNotes: [
          `Comparable: ${candidate.comparableDimensions.join(', ')}.`,
          `Proxy: ${candidate.proxyDimensions.join(', ')}.`,
          `Not comparable: ${candidate.nonComparableDimensions.join(', ')}.`,
        ],
      };
    })
    .sort((left, right) => left.distance - right.distance);

  const primary = matches[0];
  const second = matches[1] ?? null;
  const closeCandidates = second !== null && second.distance - primary.distance <= 0.08;
  const meaningfulAlternative =
    second !== null && second.distance - primary.distance <= 0.15 && second.distance <= 0.75;

  const primaryDistance = candidateDistance(profile, primary.candidate);
  const nonComparableDimensions = [
    ...new Set([...primary.candidate.nonComparableDimensions, ...profile.missingDimensions]),
  ];
  const exploratory =
    coverage !== 'Complete' ||
    closeCandidates ||
    primary.candidate.dataQuality === 'low' ||
    primary.candidate.contentConfidence === 'low' ||
    primary.distance > 0.4;

  const mappingConfidence =
    coverage === 'Limited' || primary.candidate.dataQuality === 'low'
      ? 'low'
      : primary.distance <= 0.25 && coverage === 'Complete'
        ? 'high'
        : 'medium';

  const materialDimensions = [
    ...new Set([...primaryDistance.differentDimensions, ...profile.missingDimensions]),
  ];
  const institutionalNonComparable = nonComparableDimensions.filter(
    (dimension) => !profile.missingDimensions.includes(dimension),
  );
  const confidenceBasis: ConfidenceBasis =
    coverage === 'Limited' ||
    primary.candidate.dataQuality === 'low' ||
    closeCandidates ||
    primary.distance > 0.5
      ? 'Exploratory'
      : coverage === 'Complete' &&
          primary.distance <= 0.25 &&
          primary.candidate.contentConfidence !== 'low'
        ? 'Strong basis'
        : 'Moderate basis';

  const comparablePart =
    primaryDistance.similarDimensions.length > 0
      ? `Closest fixture match because ${dimensionList(primaryDistance.similarDimensions).toLowerCase()} are comparable.`
      : 'Closest fixture match, but no dimension is strongly comparable.';
  const materialPart =
    materialDimensions.length > 0
      ? ` Key differences or missing information: ${dimensionList(materialDimensions).toLowerCase()}.`
      : ' No major material differences were detected in the compared dimensions.';
  const nonComparablePart =
    institutionalNonComparable.length > 0
      ? ` Not directly comparable: ${dimensionList(institutionalNonComparable).toLowerCase()}.`
      : '';
  const whyMatch = `${comparablePart}${materialPart}${nonComparablePart}`;

  const materialDifferences = materialDimensions.map((dimension) => ({
    dimension,
    note: profile.missingDimensions.includes(dimension)
      ? 'Not provided; reduces precision.'
      : `Material difference in ${DIMENSION_LABELS[dimension]}.`,
  }));

  return {
    primaryMatch: primary,
    alternativeMatch: meaningfulAlternative ? second : null,
    similarDimensions: primaryDistance.similarDimensions,
    differentDimensions: primaryDistance.differentDimensions,
    nonComparableDimensions,
    profileCoverage: coverage,
    mappingConfidence,
    confidenceBasis,
    whyMatch,
    materialDifferences,
    dataQuality: primary.candidate.dataQuality,
    dataFreshness: `Reference year ${primary.candidate.referenceYear}; last verified ${primary.candidate.lastVerified}.`,
    contentConfidence: primary.candidate.contentConfidence,
    exploratory,
    candidatesConsidered: matches,
    versions: {
      assessment: ASSESSMENT_VERSION,
      mappingModel: MAPPING_MODEL_VERSION,
      dataSnapshot: DATA_SNAPSHOT_VERSION,
      content: 'sample-archetype-1',
    },
    modelCardId: (options.modelCard ?? MODEL_CARD).id,
    synthetic: true,
  };
}