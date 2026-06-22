// ============================================================
// Demo Service — Works Without an API Key
// ============================================================

import {
  type AIService,
  type GenerationResult,
  type TestCase,
  type TestDataSuggestion,
  type AcceptanceCriterion,
  TestCaseCategory,
  Priority,
} from '../../types';

/**
 * Extract key terms from a requirement for contextual demo data.
 */
function extractKeyTerms(requirement: string): {
  feature: string;
  action: string;
  entity: string;
} {
  const lower = requirement.toLowerCase();
  const words = requirement.split(/\s+/).filter((w) => w.length > 3);

  // Try to identify the main feature
  const featureKeywords = [
    'login', 'register', 'signup', 'checkout', 'payment', 'search',
    'upload', 'download', 'delete', 'create', 'update', 'edit',
    'profile', 'settings', 'notification', 'cart', 'order', 'product',
    'password', 'email', 'authentication', 'dashboard', 'report',
  ];

  const feature =
    featureKeywords.find((k) => lower.includes(k)) ||
    (words.length > 2 ? words[2] : 'feature');

  const actionKeywords = [
    'submit', 'click', 'enter', 'select', 'navigate', 'verify',
    'validate', 'process', 'send', 'receive', 'display', 'load',
  ];

  const action =
    actionKeywords.find((k) => lower.includes(k)) || 'perform';

  const entityKeywords = [
    'user', 'admin', 'customer', 'system', 'application', 'form',
    'page', 'button', 'field', 'data', 'file', 'record',
  ];

  const entity =
    entityKeywords.find((k) => lower.includes(k)) || 'user';

  return { feature, action, entity };
}

/**
 * DemoService — Generates realistic-looking test case data without calling any API.
 */
export class DemoService implements AIService {
  isConfigured(): boolean {
    return true;
  }

  async generateTestCases(requirement: string): Promise<GenerationResult> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 1000));

    const startTime = Date.now() - 2500; // Account for simulated delay
    const { feature, action, entity } = extractKeyTerms(requirement);
    const featureTitle = feature.charAt(0).toUpperCase() + feature.slice(1);
    const reqSnippet = requirement.slice(0, 80);

    const testCases: TestCase[] = [
      // ─── Positive Test Cases ────────────────────────────
      {
        id: 'TC-001',
        category: TestCaseCategory.Positive,
        title: `Verify successful ${feature} with valid data`,
        description: `Test that the ${entity} can successfully ${action} the ${feature} functionality with all valid inputs provided.`,
        preconditions: `${featureTitle} page is accessible and ${entity} is authenticated`,
        steps: [
          `Navigate to the ${feature} page`,
          `Enter all required valid data`,
          `Click the submit / ${action} button`,
          `Wait for the operation to complete`,
        ],
        expectedResult: `The ${feature} operation completes successfully and a confirmation message is displayed`,
        priority: Priority.High,
        tags: [feature, 'smoke', 'positive', 'happy-path'],
      },
      {
        id: 'TC-002',
        category: TestCaseCategory.Positive,
        title: `Verify ${feature} with all optional fields filled`,
        description: `Test that the ${feature} works correctly when all optional fields are also provided along with required fields.`,
        preconditions: `${featureTitle} form/page is loaded`,
        steps: [
          `Navigate to the ${feature} page`,
          `Fill in all required fields with valid data`,
          `Fill in all optional fields with valid data`,
          `Submit the form`,
          `Verify the response includes all provided data`,
        ],
        expectedResult: `All data including optional fields is processed correctly and saved`,
        priority: Priority.Medium,
        tags: [feature, 'positive', 'comprehensive'],
      },
      {
        id: 'TC-003',
        category: TestCaseCategory.Positive,
        title: `Verify ${feature} persists after page refresh`,
        description: `Confirm that the ${feature} data is properly saved and persists after the ${entity} refreshes the page.`,
        preconditions: `${featureTitle} has been successfully completed`,
        steps: [
          `Complete the ${feature} operation successfully`,
          `Note the confirmation/success state`,
          `Refresh the browser page`,
          `Navigate back to the relevant section`,
          `Verify the data is still present`,
        ],
        expectedResult: `The ${feature} data persists correctly after page refresh`,
        priority: Priority.Medium,
        tags: [feature, 'persistence', 'positive'],
      },
      {
        id: 'TC-004',
        category: TestCaseCategory.Positive,
        title: `Verify ${feature} success notification`,
        description: `Test that proper success feedback is shown to the ${entity} after completing the ${feature}.`,
        preconditions: `${featureTitle} page is loaded with valid data ready`,
        steps: [
          `Complete the ${feature} with valid data`,
          `Observe the notification/toast/alert`,
          `Verify it contains a success message`,
          `Verify it auto-dismisses after a few seconds`,
        ],
        expectedResult: `A clear success notification is displayed and auto-dismisses appropriately`,
        priority: Priority.Low,
        tags: [feature, 'ui', 'notification', 'positive'],
      },
      {
        id: 'TC-005',
        category: TestCaseCategory.Positive,
        title: `Verify ${feature} audit trail / history`,
        description: `Confirm the ${feature} action is recorded in the activity log or history for traceability.`,
        preconditions: `${featureTitle} completed successfully at least once`,
        steps: [
          `Complete the ${feature} operation`,
          `Navigate to the activity log / history section`,
          `Search for the recent ${feature} entry`,
          `Verify timestamp, ${entity}, and action details are logged`,
        ],
        expectedResult: `The ${feature} action appears in the audit trail with correct details`,
        priority: Priority.Low,
        tags: [feature, 'audit', 'logging', 'positive'],
      },

      // ─── Negative Test Cases ────────────────────────────
      {
        id: 'TC-006',
        category: TestCaseCategory.Negative,
        title: `Verify ${feature} fails with empty required fields`,
        description: `Test that the system properly validates and rejects the ${feature} when required fields are left empty.`,
        preconditions: `${featureTitle} form is loaded`,
        steps: [
          `Navigate to the ${feature} page`,
          `Leave all required fields empty`,
          `Attempt to submit the form`,
          `Observe validation messages`,
        ],
        expectedResult: `Form submission is blocked and clear validation errors are shown for each required field`,
        priority: Priority.High,
        tags: [feature, 'validation', 'negative', 'required-fields'],
      },
      {
        id: 'TC-007',
        category: TestCaseCategory.Negative,
        title: `Verify ${feature} rejects invalid data format`,
        description: `Test that the system rejects improperly formatted data (e.g., invalid email, wrong date format).`,
        preconditions: `${featureTitle} form is loaded`,
        steps: [
          `Navigate to the ${feature} page`,
          `Enter data in incorrect format (e.g., "abc" for an email field)`,
          `Attempt to submit`,
          `Check for format validation errors`,
        ],
        expectedResult: `The system shows a specific format validation error and does not process the invalid data`,
        priority: Priority.High,
        tags: [feature, 'validation', 'negative', 'format'],
      },
      {
        id: 'TC-008',
        category: TestCaseCategory.Negative,
        title: `Verify ${feature} with unauthorized access`,
        description: `Test that the ${feature} is not accessible to unauthorized or unauthenticated ${entity}s.`,
        preconditions: `${entity} is not logged in or lacks required permissions`,
        steps: [
          `Log out of the application (or use a restricted account)`,
          `Attempt to directly access the ${feature} URL`,
          `Observe the system response`,
        ],
        expectedResult: `Access is denied and the ${entity} is redirected to login page or shown a 403 error`,
        priority: Priority.High,
        tags: [feature, 'security', 'authorization', 'negative'],
      },
      {
        id: 'TC-009',
        category: TestCaseCategory.Negative,
        title: `Verify ${feature} handles XSS input`,
        description: `Test that the system sanitizes script injection attempts in ${feature} input fields.`,
        preconditions: `${featureTitle} form is loaded`,
        steps: [
          `Navigate to the ${feature} page`,
          `Enter "<script>alert('xss')</script>" in text fields`,
          `Submit the form`,
          `Verify the input is sanitized or rejected`,
        ],
        expectedResult: `The script tag is properly sanitized/escaped and no script execution occurs`,
        priority: Priority.High,
        tags: [feature, 'security', 'xss', 'negative'],
      },
      {
        id: 'TC-010',
        category: TestCaseCategory.Negative,
        title: `Verify ${feature} handles network timeout`,
        description: `Test the system behavior when the network connection is slow or times out during ${feature}.`,
        preconditions: `Network throttling enabled or simulated offline mode`,
        steps: [
          `Enable network throttling in browser dev tools`,
          `Attempt the ${feature} operation`,
          `Wait for the timeout period`,
          `Observe error handling`,
        ],
        expectedResult: `A user-friendly timeout error is displayed with a retry option`,
        priority: Priority.Medium,
        tags: [feature, 'network', 'timeout', 'negative'],
      },

      // ─── Edge Cases ────────────────────────────
      {
        id: 'TC-011',
        category: TestCaseCategory.Edge,
        title: `Verify ${feature} with special characters and unicode`,
        description: `Test the ${feature} with various special characters, emojis, and unicode text in input fields.`,
        preconditions: `${featureTitle} form is loaded`,
        steps: [
          `Enter text with special characters: !@#$%^&*()`,
          `Enter unicode text: 中文, العربية, émojis 🎉🚀`,
          `Enter mixed content combining all types`,
          `Submit and verify data integrity`,
        ],
        expectedResult: `All special characters and unicode text are handled correctly without data corruption`,
        priority: Priority.Medium,
        tags: [feature, 'edge-case', 'unicode', 'i18n'],
      },
      {
        id: 'TC-012',
        category: TestCaseCategory.Edge,
        title: `Verify concurrent ${feature} operations`,
        description: `Test behavior when the same ${entity} triggers ${feature} multiple times rapidly (double-click, etc.).`,
        preconditions: `${featureTitle} is ready to submit`,
        steps: [
          `Fill in valid ${feature} data`,
          `Rapidly click the submit button multiple times`,
          `Observe the system behavior`,
          `Check for duplicate entries or operations`,
        ],
        expectedResult: `Only one operation is processed; duplicate submissions are prevented`,
        priority: Priority.Medium,
        tags: [feature, 'edge-case', 'concurrency', 'double-submit'],
      },
      {
        id: 'TC-013',
        category: TestCaseCategory.Edge,
        title: `Verify ${feature} across multiple browser tabs`,
        description: `Test the ${feature} behavior when the same ${entity} has multiple tabs open simultaneously.`,
        preconditions: `${entity} is logged in on two or more browser tabs`,
        steps: [
          `Open the ${feature} page in two separate browser tabs`,
          `Complete the ${feature} in Tab 1`,
          `Attempt the same ${feature} in Tab 2`,
          `Verify data consistency between tabs`,
        ],
        expectedResult: `The system handles concurrent sessions gracefully without data conflicts`,
        priority: Priority.Low,
        tags: [feature, 'edge-case', 'multi-tab', 'session'],
      },

      // ─── Boundary Value Cases ────────────────────────────
      {
        id: 'TC-014',
        category: TestCaseCategory.Boundary,
        title: `Verify ${feature} at minimum input length`,
        description: `Test the ${feature} with the absolute minimum allowed characters in each field.`,
        preconditions: `${featureTitle} form is loaded and field constraints are known`,
        steps: [
          `Enter exactly the minimum allowed characters in each field`,
          `Submit the form`,
          `Verify the data is accepted`,
          `Verify the data is stored correctly`,
        ],
        expectedResult: `The minimum-length input is accepted and processed correctly`,
        priority: Priority.High,
        tags: [feature, 'boundary', 'minimum', 'length'],
      },
      {
        id: 'TC-015',
        category: TestCaseCategory.Boundary,
        title: `Verify ${feature} at maximum input length`,
        description: `Test the ${feature} with the maximum allowed characters to verify upper boundary handling.`,
        preconditions: `${featureTitle} form is loaded and maximum lengths are known`,
        steps: [
          `Enter exactly the maximum allowed characters in each field`,
          `Submit the form`,
          `Verify the data is accepted`,
          `Verify no data truncation occurs`,
        ],
        expectedResult: `The maximum-length input is accepted without truncation`,
        priority: Priority.High,
        tags: [feature, 'boundary', 'maximum', 'length'],
      },
      {
        id: 'TC-016',
        category: TestCaseCategory.Boundary,
        title: `Verify ${feature} exceeding maximum limits`,
        description: `Test that the system properly handles input exceeding the maximum allowed limits.`,
        preconditions: `${featureTitle} form is loaded`,
        steps: [
          `Enter data exceeding the maximum length by one character`,
          `Attempt to submit`,
          `Verify the system response`,
          `Check if data is truncated or rejected`,
        ],
        expectedResult: `The system either prevents input beyond max length or shows a clear validation error`,
        priority: Priority.Medium,
        tags: [feature, 'boundary', 'overflow', 'validation'],
      },
    ];

    const testData: TestDataSuggestion[] = [
      {
        id: 'TD-001',
        field: 'Primary Input Field',
        validValues: [
          'John Doe',
          'valid_input_123',
          'test.data@example.com',
          'A standard valid value',
        ],
        invalidValues: [
          '',
          '   ',
          '<script>alert(1)</script>',
          'a'.repeat(300),
          '!@#$%^&*()',
        ],
        boundaryValues: [
          'ab',                // Min boundary
          'a'.repeat(255),    // Max boundary
          'a',                // Below min
          'a'.repeat(256),    // Above max
        ],
        description: `Primary input for the ${feature} feature. Accepts alphanumeric and standard punctuation. Min 2, Max 255 characters.`,
      },
      {
        id: 'TD-002',
        field: 'Email / Contact Field',
        validValues: [
          'user@example.com',
          'test.name+tag@domain.co.uk',
          'valid123@test.org',
        ],
        invalidValues: [
          'not-an-email',
          '@domain.com',
          'user@',
          'user@.com',
          '',
        ],
        boundaryValues: [
          'a@b.co',                    // Min valid email
          `${'a'.repeat(64)}@${'b'.repeat(185)}.com`,  // Near max
        ],
        description: 'Email field with standard RFC 5322 validation rules.',
      },
      {
        id: 'TD-003',
        field: 'Numeric / Quantity Field',
        validValues: ['1', '10', '100', '999'],
        invalidValues: ['-1', '0', 'abc', '10.5', '99999999'],
        boundaryValues: ['1', '9999', '0', '10000'],
        description: `Numeric input for ${feature}. Accepts positive integers from 1 to 9999.`,
      },
      {
        id: 'TD-004',
        field: 'Date / Time Field',
        validValues: [
          '2025-01-15',
          '2025-06-30',
          '2025-12-31',
          new Date().toISOString().split('T')[0],
        ],
        invalidValues: [
          '2020-01-01',      // Past date
          '2099-99-99',      // Invalid format
          'not-a-date',
          '',
          '31/12/2025',      // Wrong format
        ],
        boundaryValues: [
          new Date().toISOString().split('T')[0],  // Today (min)
          '2030-12-31',                             // Far future
        ],
        description: `Date selection for ${feature}. Must be a future date in ISO format.`,
      },
    ];

    const acceptanceCriteria: AcceptanceCriterion[] = [
      {
        id: 'AC-001',
        criterion: `The ${entity} can successfully complete the ${feature} operation with valid inputs`,
        coveredByTestIds: ['TC-001', 'TC-002', 'TC-003'],
        status: 'covered',
      },
      {
        id: 'AC-002',
        criterion: `The system displays appropriate validation errors for invalid inputs`,
        coveredByTestIds: ['TC-006', 'TC-007'],
        status: 'covered',
      },
      {
        id: 'AC-003',
        criterion: `The ${feature} is only accessible to authorized ${entity}s`,
        coveredByTestIds: ['TC-008'],
        status: 'covered',
      },
      {
        id: 'AC-004',
        criterion: `The ${feature} handles edge cases gracefully without data loss`,
        coveredByTestIds: ['TC-011', 'TC-012', 'TC-013'],
        status: 'covered',
      },
      {
        id: 'AC-005',
        criterion: `Input boundaries are enforced and the ${entity} receives clear feedback`,
        coveredByTestIds: ['TC-014', 'TC-015', 'TC-016'],
        status: 'covered',
      },
    ];

    const generationTimeMs = Date.now() - startTime;

    return {
      id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      requirement: reqSnippet.length < requirement.length ? reqSnippet + '...' : requirement,
      timestamp: Date.now(),
      testCases,
      testData,
      acceptanceCriteria,
      generationTimeMs,
      model: 'demo-mode',
    };
  }
}
