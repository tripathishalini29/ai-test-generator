import { useState } from 'react';
import { type TestCase, Priority, CATEGORY_ICONS } from '../types';
import { copyToClipboard } from '../utils/exportUtils';
import './TestCaseCard.css';

interface TestCaseCardProps {
  testCase: TestCase;
}

export default function TestCaseCard({ testCase }: TestCaseCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const stepsText = testCase.steps
      .map((step, idx) => `${idx + 1}. ${step}`)
      .join('\n');
    
    const textToCopy = `[${testCase.id}] ${testCase.title}
Priority: ${testCase.priority.toUpperCase()}
Category: ${testCase.category.toUpperCase()}

Description:
${testCase.description}

${testCase.preconditions ? `Preconditions:\n${testCase.preconditions}\n` : ''}
Steps:
${stepsText}

Expected Result:
${testCase.expectedResult}

Tags: ${testCase.tags.join(', ')}`;

    try {
      await copyToClipboard(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getPriorityClass = (priority: Priority) => {
    switch (priority) {
      case Priority.High:
        return 'test-card__badge-priority--high';
      case Priority.Medium:
        return 'test-card__badge-priority--medium';
      case Priority.Low:
        return 'test-card__badge-priority--low';
      default:
        return '';
    }
  };

  return (
    <div className={`test-card test-card--${testCase.category} glass-panel`}>
      <div className="test-card__header">
        <div className="test-card__meta">
          <span className="test-card__id">{testCase.id}</span>
          <span className={`test-card__badge-priority ${getPriorityClass(testCase.priority)}`}>
            {testCase.priority}
          </span>
        </div>
        <button 
          className={`test-card__copy-btn ${copied ? 'test-card__copy-btn--copied' : ''}`}
          onClick={handleCopy}
          title="Copy test case"
          aria-label="Copy test case"
        >
          {copied ? '✅ Copied' : '📋 Copy'}
        </button>
      </div>

      <h3 className="test-card__title">
        <span className="test-card__category-icon" role="presentation">
          {CATEGORY_ICONS[testCase.category]}
        </span>
        {testCase.title}
      </h3>

      <p className="test-card__desc">{testCase.description}</p>

      {testCase.preconditions && (
        <div className="test-card__preconditions">
          <strong>Preconditions:</strong> {testCase.preconditions}
        </div>
      )}

      <div className="test-card__steps-section">
        <strong>Steps:</strong>
        <ol className="test-card__steps-list">
          {testCase.steps.map((step, idx) => (
            <li key={idx} className="test-card__step-item">
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="test-card__expected">
        <strong>Expected Result:</strong> {testCase.expectedResult}
      </div>

      {testCase.tags.length > 0 && (
        <div className="test-card__tags">
          {testCase.tags.map((tag) => (
            <span key={tag} className="test-card__tag">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
