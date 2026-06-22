import { describe, it, expect } from 'vitest';
import { parseAIResponse, GeminiService } from '../services/gemini/geminiService';
import { TestCaseCategory, Priority } from '../types';

describe('geminiService parsing', () => {
  it('should parse clean JSON correctly', () => {
    const rawJSON = `{
      "testCases": [
        {
          "id": "TC-001",
          "category": "positive",
          "title": "Positive Test",
          "description": "desc",
          "steps": ["Step 1"],
          "expectedResult": "result",
          "priority": "high",
          "tags": ["smoke"]
        }
      ],
      "testData": [],
      "acceptanceCriteria": []
    }`;
    
    const parsed = parseAIResponse(rawJSON);
    expect(parsed.testCases).toHaveLength(1);
    expect(parsed.testCases[0].id).toBe('TC-001');
    expect(parsed.testCases[0].category).toBe(TestCaseCategory.Positive);
    expect(parsed.testCases[0].priority).toBe(Priority.High);
  });

  it('should parse markdown json block enclosures', () => {
    const markdownWrapper = `\`\`\`json
    {
      "testCases": [
        {
          "id": "TC-002",
          "category": "negative",
          "title": "Negative Test",
          "description": "desc",
          "steps": ["Step 1"],
          "expectedResult": "result",
          "priority": "low",
          "tags": []
        }
      ],
      "testData": [],
      "acceptanceCriteria": []
    }
    \`\`\``;
    
    const parsed = parseAIResponse(markdownWrapper);
    expect(parsed.testCases).toHaveLength(1);
    expect(parsed.testCases[0].id).toBe('TC-002');
    expect(parsed.testCases[0].category).toBe(TestCaseCategory.Negative);
    expect(parsed.testCases[0].priority).toBe(Priority.Low);
  });

  it('should normalize invalid categories and priorities to default values', () => {
    const invalidValues = `{
      "testCases": [
        {
          "id": "TC-003",
          "category": "unknown-cat",
          "title": "Unknown Test",
          "description": "desc",
          "steps": [],
          "expectedResult": "result",
          "priority": "unknown-priority",
          "tags": []
        }
      ],
      "testData": [],
      "acceptanceCriteria": []
    }`;

    const parsed = parseAIResponse(invalidValues);
    expect(parsed.testCases[0].category).toBe(TestCaseCategory.Positive); // Fallback category
    expect(parsed.testCases[0].priority).toBe(Priority.Medium); // Fallback priority
  });
});

describe('GeminiService settings validation', () => {
  it('should report isConfigured as false with empty api key', () => {
    const service = new GeminiService('');
    expect(service.isConfigured()).toBe(false);
  });

  it('should report isConfigured as true with configured api key', () => {
    const service = new GeminiService('valid_api_key_123');
    expect(service.isConfigured()).toBe(true);
  });
});
