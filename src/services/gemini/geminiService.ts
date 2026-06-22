// ============================================================
// Gemini AI Service — Google Generative AI Integration
// ============================================================

import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  type AIService,
  type GenerationResult,
  type TestCase,
  type TestDataSuggestion,
  type AcceptanceCriterion,
  TestCaseCategory,
  Priority,
} from '../../types';
import { buildTestCasePrompt } from '../prompts';

/**
 * Safely parse the AI JSON response, handling edge cases
 * like markdown code fences or extra whitespace.
 */
export function parseAIResponse(text: string): {
  testCases: TestCase[];
  testData: TestDataSuggestion[];
  acceptanceCriteria: AcceptanceCriterion[];
} {
  // Strip markdown code fences if present
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.slice(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.slice(3);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, -3);
  }
  cleaned = cleaned.trim();

  const parsed = JSON.parse(cleaned);

  // Validate and normalize test cases
  const testCases: TestCase[] = (parsed.testCases || []).map(
    (tc: Record<string, unknown>, idx: number) => ({
      id: (tc.id as string) || `TC-${String(idx + 1).padStart(3, '0')}`,
      category: normalizeCategory(tc.category as string),
      title: (tc.title as string) || 'Untitled Test Case',
      description: (tc.description as string) || '',
      preconditions: (tc.preconditions as string) || undefined,
      steps: Array.isArray(tc.steps) ? (tc.steps as string[]) : [],
      expectedResult: (tc.expectedResult as string) || '',
      priority: normalizePriority(tc.priority as string),
      tags: Array.isArray(tc.tags) ? (tc.tags as string[]) : [],
    })
  );

  const testData: TestDataSuggestion[] = (parsed.testData || []).map(
    (td: Record<string, unknown>, idx: number) => ({
      id: (td.id as string) || `TD-${String(idx + 1).padStart(3, '0')}`,
      field: (td.field as string) || 'Unknown Field',
      validValues: Array.isArray(td.validValues) ? (td.validValues as string[]) : [],
      invalidValues: Array.isArray(td.invalidValues) ? (td.invalidValues as string[]) : [],
      boundaryValues: Array.isArray(td.boundaryValues) ? (td.boundaryValues as string[]) : [],
      description: (td.description as string) || '',
    })
  );

  const acceptanceCriteria: AcceptanceCriterion[] = (
    parsed.acceptanceCriteria || []
  ).map((ac: Record<string, unknown>, idx: number) => ({
    id: (ac.id as string) || `AC-${String(idx + 1).padStart(3, '0')}`,
    criterion: (ac.criterion as string) || '',
    coveredByTestIds: Array.isArray(ac.coveredByTestIds)
      ? (ac.coveredByTestIds as string[])
      : [],
    status: normalizeStatus(ac.status as string),
  }));

  return { testCases, testData, acceptanceCriteria };
}

function normalizeCategory(cat: string): TestCaseCategory {
  const map: Record<string, TestCaseCategory> = {
    positive: TestCaseCategory.Positive,
    negative: TestCaseCategory.Negative,
    edge: TestCaseCategory.Edge,
    boundary: TestCaseCategory.Boundary,
    acceptance_criteria: TestCaseCategory.AcceptanceCriteria,
    test_data: TestCaseCategory.TestData,
  };
  return map[cat?.toLowerCase()] || TestCaseCategory.Positive;
}

function normalizePriority(pri: string): Priority {
  const map: Record<string, Priority> = {
    high: Priority.High,
    medium: Priority.Medium,
    low: Priority.Low,
  };
  return map[pri?.toLowerCase()] || Priority.Medium;
}

function normalizeStatus(
  status: string
): 'covered' | 'partially_covered' | 'not_covered' {
  if (status === 'covered' || status === 'partially_covered' || status === 'not_covered') {
    return status;
  }
  return 'not_covered';
}

/**
 * Sleep helper for retry backoff.
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * GeminiService — Calls Google Gemini API to generate test cases.
 */
export class GeminiService implements AIService {
  private apiKey: string;
  private modelName: string;
  private temperature: number;

  constructor(
    apiKey: string,
    model: string = 'gemini-2.0-flash',
    temperature: number = 0.7
  ) {
    this.apiKey = apiKey;
    this.modelName = model;
    this.temperature = temperature;
  }

  isConfigured(): boolean {
    return this.apiKey.trim().length > 0;
  }

  async generateTestCases(requirement: string): Promise<GenerationResult> {
    if (!this.isConfigured()) {
      throw new Error(
        'API key is not configured. Please add your Gemini API key in Settings.'
      );
    }

    const startTime = Date.now();
    const prompt = buildTestCasePrompt(requirement);
    const maxRetries = 3;

    let lastError: Error | null = null;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const genAI = new GoogleGenerativeAI(this.apiKey);
        const model = genAI.getGenerativeModel({
          model: this.modelName,
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: this.temperature,
          },
        });

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        if (!text || text.trim().length === 0) {
          throw new Error('Empty response received from AI model.');
        }

        const parsed = parseAIResponse(text);
        const generationTimeMs = Date.now() - startTime;

        return {
          id: `gen-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          requirement,
          timestamp: Date.now(),
          testCases: parsed.testCases,
          testData: parsed.testData,
          acceptanceCriteria: parsed.acceptanceCriteria,
          generationTimeMs,
          model: this.modelName,
        };
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        // Don't retry on authentication errors
        if (
          lastError.message.includes('API_KEY_INVALID') ||
          lastError.message.includes('401') ||
          lastError.message.includes('403')
        ) {
          throw new Error(
            'Invalid API key. Please check your Gemini API key in Settings.',
            { cause: error }
          );
        }

        // Don't retry on quota errors
        if (
          lastError.message.includes('RESOURCE_EXHAUSTED') ||
          lastError.message.includes('429')
        ) {
          throw new Error(
            'API quota exceeded. Please wait a moment and try again, or use Demo Mode.',
            { cause: error }
          );
        }

        // Retry with exponential backoff for other errors
        if (attempt < maxRetries - 1) {
          const delay = Math.pow(2, attempt) * 1000;
          await sleep(delay);
        }
      }
    }

    throw new Error(
      lastError?.message ||
        'Failed to generate test cases after multiple attempts. Please try again.'
    );
  }
}
