import { describe, it, expect } from 'vitest';
import { 
  exportToJSON, 
  exportToCSV, 
  exportToMarkdown 
} from '../utils/exportUtils';
import { 
  type GenerationResult, 
  TestCaseCategory, 
  Priority 
} from '../types';

// Mock data for tests
const mockResult: GenerationResult = {
  id: 'test-123',
  requirement: 'As a user I want to log in.',
  timestamp: 1717228800000, // Fixed timestamp
  model: 'gemini-2.0-flash',
  generationTimeMs: 1500,
  testCases: [
    {
      id: 'TC-001',
      category: TestCaseCategory.Positive,
      title: 'Valid Login',
      description: 'Test logging in with correct credentials.',
      preconditions: 'User is registered.',
      steps: ['Go to login page', 'Enter email', 'Click submit'],
      expectedResult: 'User lands on dashboard.',
      priority: Priority.High,
      tags: ['login', 'smoke'],
    },
    {
      id: 'TC-002',
      category: TestCaseCategory.Negative,
      title: 'Empty Password',
      description: 'Test logging in with empty password.',
      steps: ['Go to login page', 'Enter email', 'Leave password empty', 'Click submit'],
      expectedResult: 'Validation error displayed.',
      priority: Priority.Medium,
      tags: ['validation'],
    }
  ],
  testData: [
    {
      id: 'TD-001',
      field: 'Email',
      validValues: ['user@test.com'],
      invalidValues: ['invalid-email'],
      boundaryValues: ['a@b.c'],
      description: 'Email validation checks.',
    }
  ],
  acceptanceCriteria: [
    {
      id: 'AC-001',
      criterion: 'Login form must require email.',
      coveredByTestIds: ['TC-001', 'TC-002'],
      status: 'covered',
    }
  ]
};

describe('exportUtils', () => {
  it('should export to JSON correctly', () => {
    const jsonStr = exportToJSON(mockResult);
    const parsed = JSON.parse(jsonStr);
    
    expect(parsed.requirement).toBe(mockResult.requirement);
    expect(parsed.testCases).toHaveLength(2);
    expect(parsed.testCases[0].id).toBe('TC-001');
    expect(parsed.testData).toHaveLength(1);
    expect(parsed.acceptanceCriteria).toHaveLength(1);
  });

  it('should export to CSV correctly with headers and commas escaped', () => {
    const csvStr = exportToCSV(mockResult);
    const lines = csvStr.split('\n');
    
    // Check headers
    expect(lines[0]).toBe('ID,Category,Title,Description,Preconditions,Steps,Expected Result,Priority,Tags');
    
    // Check high priority test case row
    expect(lines[1]).toContain('TC-001');
    expect(lines[1]).toContain('Positive Tests');
    expect(lines[1]).toContain('Valid Login');
    expect(lines[1]).toContain('1. Go to login page | 2. Enter email | 3. Click submit');
  });

  it('should export to Markdown report format', () => {
    const mdStr = exportToMarkdown(mockResult);
    
    expect(mdStr).toContain('# Test Case Report');
    expect(mdStr).toContain('**Requirement:** As a user I want to log in.');
    expect(mdStr).toContain('## Positive Tests (1)');
    expect(mdStr).toContain('### TC-001: Valid Login');
    expect(mdStr).toContain('**Preconditions:** User is registered.');
    expect(mdStr).toContain('1. Go to login page');
    expect(mdStr).toContain('## Test Data Suggestions');
    expect(mdStr).toContain('## Acceptance Criteria Coverage');
  });
});
