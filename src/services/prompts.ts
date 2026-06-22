// ============================================================
// AI Test Case Generator — Prompt Engineering
// ============================================================

export function buildTestCasePrompt(requirement: string): string {
  return `You are an expert QA engineer and test architect. Analyze the following software requirement/user story and generate comprehensive test cases.

## REQUIREMENT:
${requirement}

## INSTRUCTIONS:
Generate a complete test suite covering ALL of the following categories:

### 1. Positive Test Cases (4-5 cases)
- Test the happy path / expected behavior
- Verify the feature works as intended with valid inputs
- Cover the main user workflow

### 2. Negative Test Cases (4-5 cases)
- Test with invalid inputs
- Test error handling
- Test unauthorized access attempts
- Test with missing required fields

### 3. Edge Cases (3-4 cases)
- Test unusual but valid scenarios
- Test concurrent operations
- Test with special characters, unicode, etc.
- Test timeout and session scenarios

### 4. Boundary Value Cases (3-4 cases)
- Test minimum and maximum allowed values
- Test at the exact boundary limits
- Test just below and above boundaries
- Include data length, numeric ranges, date ranges

### 5. Acceptance Criteria (3-5 criteria)
- Extract acceptance criteria from the requirement
- Map which test cases cover each criterion
- Mark coverage status

### 6. Test Data Suggestions (3-5 fields)
- Suggest valid, invalid, and boundary test data
- Include realistic example values
- Cover different data types

## OUTPUT FORMAT:
Respond with ONLY valid JSON (no markdown, no code blocks, no explanation) in this exact structure:

{
  "testCases": [
    {
      "id": "TC-001",
      "category": "positive",
      "title": "Verify successful login with valid credentials",
      "description": "Test that a registered user can log in with correct username and password",
      "preconditions": "User account exists and is active",
      "steps": [
        "Navigate to the login page",
        "Enter valid username",
        "Enter valid password",
        "Click the Login button"
      ],
      "expectedResult": "User is successfully authenticated and redirected to the dashboard",
      "priority": "high",
      "tags": ["authentication", "login", "smoke"]
    }
  ],
  "testData": [
    {
      "id": "TD-001",
      "field": "Username",
      "validValues": ["john_doe", "user@email.com", "testuser123"],
      "invalidValues": ["", " ", "a", "user@", "<script>alert('xss')</script>"],
      "boundaryValues": ["ab", "a]".repeat(50) + "...(max length)", "user_with_special-chars.123"],
      "description": "Username field accepts alphanumeric characters, dots, underscores, and hyphens. Min 3, max 50 characters."
    }
  ],
  "acceptanceCriteria": [
    {
      "id": "AC-001",
      "criterion": "Users can successfully log in with valid credentials",
      "coveredByTestIds": ["TC-001", "TC-002"],
      "status": "covered"
    }
  ]
}

## RULES:
- Category values MUST be one of: "positive", "negative", "edge", "boundary"
- Priority values MUST be one of: "high", "medium", "low"
- Status values MUST be one of: "covered", "partially_covered", "not_covered"
- Each test case MUST have a unique ID following the pattern TC-XXX
- Each test data entry MUST have a unique ID following the pattern TD-XXX
- Each acceptance criterion MUST have a unique ID following the pattern AC-XXX
- Steps should be clear, actionable, and numbered implicitly by array order
- Tags should be lowercase, relevant keywords
- Generate REALISTIC, PRACTICAL test cases that a QA team would actually use
- Return ONLY the JSON object, no additional text`;
}
