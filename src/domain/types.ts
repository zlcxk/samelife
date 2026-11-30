export const APP_VERSION = '0.1.0';
export const ASSESSMENT_VERSION = 'phase0.5-assessment-1';
export const MAPPING_MODEL_VERSION = 'fixture-gower-0.1';
export const DATA_SNAPSHOT_VERSION = 'synthetic-2026-11-30';
export const CONTENT_VERSION = 'sample-archetype-1';

export type DimensionKey =
  | 'income'
  | 'employment'
  | 'education'
  | 'household'
  | 'housing'
  | 'geography'
  | 'protection'
  | 'consumption'
  | 'lifeCircumstances';

export type ProfileCoverage = 'Complete' | 'Partial' | 'Limited';
export type ConfidenceLevel = 'high' | 'medium' | 'low';
export type ConfidenceBasis = 'Strong basis' | 'Moderate basis' | 'Exploratory';
export type FieldPurpose = 'mapping_input' | 'profile_only' | 'conditional_context';
export type ContentType =
  | 'statistical_fact'
  | 'research_finding'
  | 'real_case'
  | 'composite_scenario';

export type EditorialLabel = 'supported_fact' | 'reasoned_synthesis' | 'illustrative_detail';

export type ContentState =
  | 'Idea'
  | 'Researching'
  | 'Source Review'
  | 'Extracted Draft'
  | 'Fact Verification'
  | 'Verified'
  | 'Editorial Review'
  | 'Approved'
  | 'Published'
  | 'Rejected'
  | 'Needs Update'
  | 'Stale'
  | 'Withdrawn';

export type FeedbackCategory =
  | 'accurate'
  | 'not_right'
  | 'story_not_representative'
  | 'regional_detail_wrong';

export type AnswerValue = string | number | string[] | null;

export type AssessmentAnswers = Record<string, AnswerValue>;

export interface AssessmentOption {
  value: string;
  label: string;
}

export interface AssessmentQuestion {
  id: string;
  dimension: DimensionKey;
  prompt: string;
  type: 'single' | 'multi' | 'number' | 'text';
  options?: AssessmentOption[];
  core: boolean;
  skipAllowed: boolean;
  declineAllowed?: boolean;
  deeper?: boolean;
  min?: number;
  max?: number;
  dependsOn?: { questionId: string; oneOf: string[] };
}

export interface AssessmentTemplate {
  id: string;
  version: string;
  quickQuestions: AssessmentQuestion[];
  deeperQuestions: AssessmentQuestion[];
}

export interface NormalizedProfile {
  householdIncomeRange: [number, number] | null;
  individualIncomeRange: [number, number] | null;
  earners: number | null;
  householdSize: number | null;
  householdStructure: string | null;
  ageBand: string | null;
  usRegion: string | null;
  incomeStability: 'stable' | 'variable' | 'uncertain' | 'unknown';
  employmentStatus: string | null;
  occupation: string | null;
  employmentRelationship: string | null;
  housingTenure: string | null;
  housingBurden: 'light' | 'moderate' | 'heavy' | 'unknown';
  education: string | null;
  lifecycle: string | null;
  caregiving: string | null;
  protection: string | null;
  geography: string | null;
  consumption: string | null;
  assetsBurden: 'none' | 'light' | 'moderate' | 'heavy' | 'unknown';
  debtBurden: 'none' | 'light' | 'moderate' | 'heavy' | 'unknown';
  missingMappingDimensions: DimensionKey[];
  missingProfileFields: string[];
  profileCompleteness: ProfileCoverage;
}

export interface OriginPosition {
  incomePercentile: number | null;
  housingBurdenPercentile: number | null;
  educationPercentile: number | null;
  employmentStabilityPercentile: number | null;
  householdResourcePercentile: number | null;
}

export interface CandidateGroup {
  id: string;
  archetypeId: string;
  nameEn: string;
  nameZh: string;
  region: string;
  incomeRange: [number, number];
  householdSizeRange: [number, number];
  housingBurden: 'light' | 'moderate' | 'heavy';
  education: string;
  employmentStability: 'stable' | 'variable' | 'uncertain';
  protection: string;
  comparableDimensions: DimensionKey[];
  proxyDimensions: DimensionKey[];
  nonComparableDimensions: DimensionKey[];
  dataQuality: ConfidenceLevel;
  license: string;
  referenceYear: number;
  lastVerified: string;
  contentConfidence: ConfidenceLevel;
  synthetic: true;
}

export interface CandidateMatch {
  candidate: CandidateGroup;
  distance: number;
  evidenceNotes: string[];
}

export interface ResultVersions {
  assessment: string;
  mappingModel: string;
  dataSnapshot: string;
  content: string;
}

export interface MappingDifference {
  dimension: DimensionKey;
  note: string;
}

export interface MappingResult {
  primaryMatch: CandidateMatch;
  alternativeMatch: CandidateMatch | null;
  similarDimensions: DimensionKey[];
  differentDimensions: DimensionKey[];
  nonComparableDimensions: DimensionKey[];
  profileCoverage: ProfileCoverage;
  mappingConfidence: ConfidenceLevel;
  confidenceBasis: ConfidenceBasis;
  whyMatch: string;
  materialDifferences: MappingDifference[];
  dataQuality: ConfidenceLevel;
  dataFreshness: string;
  contentConfidence: ConfidenceLevel;
  exploratory: boolean;
  candidatesConsidered: CandidateMatch[];
  versions: ResultVersions;
  modelCardId: string;
  synthetic: true;
}

export interface ModelCard {
  id: string;
  purpose: string;
  data: string;
  dataTime: string;
  variables: string[];
  exclusions: string[];
  weights: Record<string, number>;
  distance: string;
  missingHandling: string;
  applicablePopulation: string;
  limitations: string[];
  validation: string;
  fairness: string;
  changeLog: string[];
  synthetic: true;
}

export interface LifeProfile {
  definition: string;
  inclusion: string;
  exclusion: string;
  population: string;
  demographics: string;
  work: string;
  income: string;
  assets: string;
  housing: string;
  consumption: string;
  protection: string;
  geography: string;
  mobility: string;
  limitations: string;
}

export type LifeStorySectionId =
  | 'at_a_glance'
  | 'where_home_is'
  | 'work_and_survival'
  | 'money_and_reality'
  | 'a_day_in_their_life'
  | 'family_and_relationships'
  | 'mind_culture_free_time'
  | 'hopes_choices_challenges'
  | 'unexpected_details'
  | 'regional_variations';

export interface LifeStory {
  sections: Record<LifeStorySectionId, string>;
}

export interface CompositePersona {
  id: string;
  label: 'Composite Persona' | 'Illustrative Profile';
  name: string;
  background: string;
  work: string;
  income: string;
  housing: string;
  family: string;
  daily: string;
  culture: string;
  hopes: string;
  challenges: string;
  evidenceIds: string[];
}

export interface LifeCard {
  id: string;
  title: string;
  body: string;
  contentType: ContentType;
  editorialLabel: EditorialLabel;
  evidenceId: string;
}

export interface EvidenceItem {
  id: string;
  claim: string;
  sourceId: string;
  referenceYear: number;
  region: string;
  contentType: ContentType;
  editorialLabel: EditorialLabel;
  synthetic: true;
}

export interface MediaAsset {
  id: string;
  kind: 'photo' | 'ai_illustration';
  source: string;
  author: string;
  license: string;
  scope: string;
  expiresAt: string;
  alt: string;
  url?: string;
  synthetic: true;
}

export interface SourceRecord {
  id: string;
  title: string;
  license: string;
  access: string;
  commercialUse: boolean;
  redistribution: boolean;
  derivativeUse: boolean;
  referenceYear: number;
  lastVerified: string;
  scope: string;
  synthetic: true;
}

export interface GeographicContext {
  region: {
    province?: string;
    city?: string;
    countyOrDistrict?: string;
    administrativeLevel?: string;
    description: string;
  };
  residence: {
    areaType: string;
    housingType?: string;
    description: string;
  };
  workplace: {
    areaType: string;
    industryOrWorkplaceType?: string;
    description: string;
  };
  commute: {
    modes: string[];
    durationRange?: string;
    description: string;
    isIllustrative?: boolean;
  };
  hukou?: {
    type?: string;
    location?: string;
    relevance?: string;
  };
}

export type PublicSupportStatus =
  | 'system_available'
  | 'potentially_applicable'
  | 'illustrative_scenario';

export interface PublicSupportItem {
  category: string;
  programName: string;
  status: PublicSupportStatus;
  description: string;
  eligibilityFactors?: string[];
  localityScope?: string;
  limitations?: string;
  evidenceIds?: string[];
}

export interface PublicSupport {
  introduction?: string;
  items: PublicSupportItem[];
}

export interface Archetype {
  id: string;
  nameEn: string;
  nameZh: string;
  postcardTitle?: string;
  postcardImageUrl?: string;
  postcardImageAlt?: string;
  domain: string;
  region: string;
  occupationTags: string[];
  lifeStageTags: string[];
  economyBand: string;
  summary: string;
  status: ContentState;
  contentVersion: string;
  updatedAt: string;
  lifeProfile: LifeProfile;
  lifeStory: LifeStory;
  geographicContext?: GeographicContext;
  publicSupport?: PublicSupport;
  personas: CompositePersona[];
  lifeCards: LifeCard[];
  evidence: EvidenceItem[];
  media: MediaAsset[];
  synthetic: true;
}

export type PostcardModuleId = 'work' | 'home' | 'family' | 'publicSupport';

export interface PostcardModule {
  id: PostcardModuleId;
  label: string;
  detail: string;
}

export interface PostcardConfig {
  archetypeId: string;
  version: string;
  title: string;
  nameZh: string;
  summary: string;
  imageUrl?: string;
  imageAlt: string;
  modules: PostcardModule[];
  selectedModuleIds: PostcardModuleId[];
  exploratoryNote: string;
}

export type AnalyticsEventName =
  | 'landing_view'
  | 'quiz_start'
  | 'quiz_complete'
  | 'deeper_opt_in'
  | 'result_view'
  | 'story_open'
  | 'postcard_create'
  | 'share_action'
  | 'referral_visit'
  | 'referral_quiz_start'
  | 'referral_quiz_complete'
  | 'feedback_submitted'
  | 'model_card_open'
  | 'question_shown'
  | 'question_answered'
  | 'question_skipped'
  | 'question_declined'
  | 'deeper_declined'
  | 'profile_edited'
  | 'research_exported';

export interface AnalyticsEvent {
  id: string;
  name: AnalyticsEventName;
  timestamp: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface ContentIssue {
  path: string;
  message: string;
}

export interface EvaluationFeedback {
  id: string;
  category: FeedbackCategory;
  resultVersion: string;
  createdAt: string;
}