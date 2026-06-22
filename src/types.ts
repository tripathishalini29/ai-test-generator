// ============================================================
// AI Test Case Generator — Core Types
// ============================================================

export const TestCaseCategory = {
  Positive: 'positive',
  Negative: 'negative',
  Edge: 'edge',
  Boundary: 'boundary',
  AcceptanceCriteria: 'acceptance_criteria',
  TestData: 'test_data',
} as const;

export type TestCaseCategory = (typeof TestCaseCategory)[keyof typeof TestCaseCategory];

export const Priority = {
  High: 'high',
  Medium: 'medium',
  Low: 'low',
} as const;

export type Priority = (typeof Priority)[keyof typeof Priority];

export interface TestCase {
  id: string;
  category: TestCaseCategory;
  title: string;
  description: string;
  preconditions?: string;
  steps: string[];
  expectedResult: string;
  priority: Priority;
  tags: string[];
}

export interface TestDataSuggestion {
  id: string;
  field: string;
  validValues: string[];
  invalidValues: string[];
  boundaryValues: string[];
  description: string;
}

export interface AcceptanceCriterion {
  id: string;
  criterion: string;
  coveredByTestIds: string[];
  status: 'covered' | 'partially_covered' | 'not_covered';
}

export interface GenerationResult {
  id: string;
  requirement: string;
  timestamp: number;
  testCases: TestCase[];
  testData: TestDataSuggestion[];
  acceptanceCriteria: AcceptanceCriterion[];
  generationTimeMs: number;
  model: string;
}

export interface HistoryItem {
  id: string;
  requirement: string;
  timestamp: number;
  totalTestCases: number;
  categories: Record<TestCaseCategory, number>;
}

export interface AppSettings {
  apiKey: string;
  model: string;
  temperature: number;
  serviceType: 'gemini' | 'demo';
}

export interface AIService {
  generateTestCases(requirement: string): Promise<GenerationResult>;
  isConfigured(): boolean;
}

export type ExportFormat = 'json' | 'csv' | 'markdown';

export const CATEGORY_LABELS: Record<TestCaseCategory, string> = {
  [TestCaseCategory.Positive]: 'Positive Tests',
  [TestCaseCategory.Negative]: 'Negative Tests',
  [TestCaseCategory.Edge]: 'Edge Cases',
  [TestCaseCategory.Boundary]: 'Boundary Values',
  [TestCaseCategory.AcceptanceCriteria]: 'Acceptance Criteria',
  [TestCaseCategory.TestData]: 'Test Data',
};

export const CATEGORY_ICONS: Record<TestCaseCategory, string> = {
  [TestCaseCategory.Positive]: '✅',
  [TestCaseCategory.Negative]: '❌',
  [TestCaseCategory.Edge]: '⚡',
  [TestCaseCategory.Boundary]: '📏',
  [TestCaseCategory.AcceptanceCriteria]: '📋',
  [TestCaseCategory.TestData]: '🗃️',
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  [Priority.High]: '#ef4444',
  [Priority.Medium]: '#f59e0b',
  [Priority.Low]: '#22c55e',
};
