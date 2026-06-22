// ============================================================
// Export Utilities — JSON, CSV, Markdown, Download, Clipboard
// ============================================================

import {
  type GenerationResult,
  type TestCase,
  TestCaseCategory,
  CATEGORY_LABELS,
} from '../types';

export function exportToJSON(result: GenerationResult): string {
  return JSON.stringify(
    {
      requirement: result.requirement,
      generatedAt: new Date(result.timestamp).toISOString(),
      model: result.model,
      generationTimeMs: result.generationTimeMs,
      summary: {
        totalTestCases: result.testCases.length,
        positive: result.testCases.filter((t) => t.category === TestCaseCategory.Positive).length,
        negative: result.testCases.filter((t) => t.category === TestCaseCategory.Negative).length,
        edge: result.testCases.filter((t) => t.category === TestCaseCategory.Edge).length,
        boundary: result.testCases.filter((t) => t.category === TestCaseCategory.Boundary).length,
      },
      testCases: result.testCases,
      testData: result.testData,
      acceptanceCriteria: result.acceptanceCriteria,
    },
    null,
    2
  );
}

function escapeCSV(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportToCSV(result: GenerationResult): string {
  const headers = [
    'ID',
    'Category',
    'Title',
    'Description',
    'Preconditions',
    'Steps',
    'Expected Result',
    'Priority',
    'Tags',
  ];

  const rows = result.testCases.map((tc: TestCase) => [
    escapeCSV(tc.id),
    escapeCSV(CATEGORY_LABELS[tc.category] || tc.category),
    escapeCSV(tc.title),
    escapeCSV(tc.description),
    escapeCSV(tc.preconditions || ''),
    escapeCSV(tc.steps.map((s, i) => `${i + 1}. ${s}`).join(' | ')),
    escapeCSV(tc.expectedResult),
    escapeCSV(tc.priority),
    escapeCSV(tc.tags.join(', ')),
  ]);

  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}

export function exportToMarkdown(result: GenerationResult): string {
  const lines: string[] = [];

  lines.push(`# Test Case Report`);
  lines.push('');
  lines.push(`**Requirement:** ${result.requirement}`);
  lines.push(`**Generated:** ${new Date(result.timestamp).toLocaleString()}`);
  lines.push(`**Model:** ${result.model}`);
  lines.push(`**Generation Time:** ${(result.generationTimeMs / 1000).toFixed(1)}s`);
  lines.push(`**Total Test Cases:** ${result.testCases.length}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Group by category
  const categories = [
    TestCaseCategory.Positive,
    TestCaseCategory.Negative,
    TestCaseCategory.Edge,
    TestCaseCategory.Boundary,
  ];

  for (const cat of categories) {
    const cases = result.testCases.filter((tc) => tc.category === cat);
    if (cases.length === 0) continue;

    lines.push(`## ${CATEGORY_LABELS[cat]} (${cases.length})`);
    lines.push('');

    for (const tc of cases) {
      lines.push(`### ${tc.id}: ${tc.title}`);
      lines.push('');
      lines.push(`**Priority:** ${tc.priority.toUpperCase()} | **Tags:** ${tc.tags.join(', ')}`);
      lines.push('');
      lines.push(`> ${tc.description}`);
      lines.push('');

      if (tc.preconditions) {
        lines.push(`**Preconditions:** ${tc.preconditions}`);
        lines.push('');
      }

      lines.push('**Steps:**');
      tc.steps.forEach((step, i) => {
        lines.push(`${i + 1}. ${step}`);
      });
      lines.push('');
      lines.push(`**Expected Result:** ${tc.expectedResult}`);
      lines.push('');
      lines.push('---');
      lines.push('');
    }
  }

  // Test Data section
  if (result.testData.length > 0) {
    lines.push('## Test Data Suggestions');
    lines.push('');
    lines.push('| Field | Valid Values | Invalid Values | Boundary Values |');
    lines.push('|-------|-------------|----------------|-----------------|');

    for (const td of result.testData) {
      lines.push(
        `| ${td.field} | ${td.validValues.slice(0, 3).join(', ')} | ${td.invalidValues.slice(0, 3).join(', ')} | ${td.boundaryValues.slice(0, 3).join(', ')} |`
      );
    }
    lines.push('');
  }

  // Acceptance Criteria
  if (result.acceptanceCriteria.length > 0) {
    lines.push('## Acceptance Criteria Coverage');
    lines.push('');
    lines.push('| ID | Criterion | Status | Covered By |');
    lines.push('|----|-----------|--------|------------|');

    for (const ac of result.acceptanceCriteria) {
      const statusEmoji =
        ac.status === 'covered' ? '✅' : ac.status === 'partially_covered' ? '⚠️' : '❌';
      lines.push(
        `| ${ac.id} | ${ac.criterion} | ${statusEmoji} ${ac.status} | ${ac.coveredByTestIds.join(', ')} |`
      );
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function downloadFile(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
  } else {
    // Fallback for non-secure contexts
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}
