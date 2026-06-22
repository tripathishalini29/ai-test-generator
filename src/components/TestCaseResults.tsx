import { useState } from 'react';
import { 
  type GenerationResult, 
  TestCaseCategory, 
  CATEGORY_LABELS, 
  CATEGORY_ICONS 
} from '../types';
import TestCaseCard from './TestCaseCard';
import './TestCaseResults.css';

interface TestCaseResultsProps {
  result: GenerationResult | null;
}

export default function TestCaseResults({ result }: TestCaseResultsProps) {
  const [activeTab, setActiveTab] = useState<TestCaseCategory>(TestCaseCategory.Positive);

  if (!result) {
    return (
      <div className="test-results__empty">
        <div className="test-results__empty-icon">🤖</div>
        <div className="test-results__empty-title">No test cases generated yet</div>
        <div className="test-results__empty-desc">
          Paste your requirement above and click "Generate Test Cases" to begin.
        </div>
      </div>
    );
  }

  // Count items for each category
  const counts = {
    [TestCaseCategory.Positive]: result.testCases.filter(t => t.category === TestCaseCategory.Positive).length,
    [TestCaseCategory.Negative]: result.testCases.filter(t => t.category === TestCaseCategory.Negative).length,
    [TestCaseCategory.Edge]: result.testCases.filter(t => t.category === TestCaseCategory.Edge).length,
    [TestCaseCategory.Boundary]: result.testCases.filter(t => t.category === TestCaseCategory.Boundary).length,
    [TestCaseCategory.AcceptanceCriteria]: result.acceptanceCriteria.length,
    [TestCaseCategory.TestData]: result.testData.length,
  };

  const activeCount = counts[activeTab];

  // Helper to render active tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case TestCaseCategory.Positive:
      case TestCaseCategory.Negative:
      case TestCaseCategory.Edge:
      case TestCaseCategory.Boundary: {
        const filteredCases = result.testCases.filter(tc => tc.category === activeTab);
        if (filteredCases.length === 0) {
          return (
            <div className="test-results__empty">
              <div className="test-results__empty-icon">🔍</div>
              <div className="test-results__empty-title">No test cases in this category</div>
              <div className="test-results__empty-desc">The AI did not generate any cases for this type.</div>
            </div>
          );
        }
        return (
          <div className="test-results__content">
            {filteredCases.map((tc) => (
              <TestCaseCard key={tc.id} testCase={tc} />
            ))}
          </div>
        );
      }

      case TestCaseCategory.AcceptanceCriteria:
        if (result.acceptanceCriteria.length === 0) {
          return (
            <div className="test-results__empty">
              <div className="test-results__empty-icon">📋</div>
              <div className="test-results__empty-title">No acceptance criteria extracted</div>
            </div>
          );
        }
        return (
          <div className="ac-list">
            {result.acceptanceCriteria.map((ac) => {
              const statusLabel = ac.status.replace('_', ' ');
              return (
                <div key={ac.id} className={`ac-card ac-card--${ac.status} glass-panel`}>
                  <div className="ac-card__header">
                    <span className="ac-card__id">{ac.id}</span>
                    <span className={`ac-card__status ac-card__status--${ac.status}`}>
                      {statusLabel}
                    </span>
                  </div>
                  <p className="ac-card__criterion">{ac.criterion}</p>
                  {ac.coveredByTestIds.length > 0 ? (
                    <div className="ac-card__coverage">
                      <strong>Covered by:</strong>
                      <div className="ac-card__badges">
                        {ac.coveredByTestIds.map((tcId) => (
                          <span key={tcId} className="ac-card__badge-tc">
                            {tcId}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="ac-card__coverage ac-card__coverage--uncovered">
                      ⚠️ Not covered by any generated test case.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );

      case TestCaseCategory.TestData:
        if (result.testData.length === 0) {
          return (
            <div className="test-results__empty">
              <div className="test-results__empty-icon">🗃️</div>
              <div className="test-results__empty-title">No test data suggestions generated</div>
            </div>
          );
        }
        return (
          <div className="td-grid">
            {result.testData.map((td) => (
              <div key={td.id} className="td-card glass-panel">
                <div className="td-card__header">
                  <span className="td-card__id">{td.id}</span>
                  <h4 className="td-card__field">{td.field}</h4>
                </div>
                <p className="td-card__desc">{td.description}</p>
                
                <div className="td-card__values">
                  <div className="td-card__value-group">
                    <span className="td-card__val-label td-card__val-label--valid">Valid:</span>
                    <div className="td-card__val-badges">
                      {td.validValues.map((v, idx) => (
                        <code key={idx} className="td-card__code td-card__code--valid">{v || '""'}</code>
                      ))}
                    </div>
                  </div>

                  <div className="td-card__value-group">
                    <span className="td-card__val-label td-card__val-label--invalid">Invalid:</span>
                    <div className="td-card__val-badges">
                      {td.invalidValues.map((v, idx) => (
                        <code key={idx} className="td-card__code td-card__code--invalid">{v || '""'}</code>
                      ))}
                    </div>
                  </div>

                  <div className="td-card__value-group">
                    <span className="td-card__val-label td-card__val-label--boundary">Boundary:</span>
                    <div className="td-card__val-badges">
                      {td.boundaryValues.map((v, idx) => (
                        <code key={idx} className="td-card__code td-card__code--boundary">{v || '""'}</code>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="test-results">
      <div className="test-results__tabs">
        {Object.values(TestCaseCategory).map((cat) => (
          <button
            key={cat}
            className={`test-results__tab ${activeTab === cat ? 'test-results__tab--active' : ''}`}
            onClick={() => setActiveTab(cat)}
            type="button"
          >
            <span className="test-results__tab-icon">{CATEGORY_ICONS[cat]}</span>
            <span>{CATEGORY_LABELS[cat]}</span>
            <span className="test-results__tab-count">{counts[cat]}</span>
          </button>
        ))}
      </div>

      <div className="test-results__summary">
        <div>
          Showing <span className="test-results__summary-count">{activeCount}</span> items
        </div>
        <div style={{ opacity: 0.6 }}>
          Model: <code style={{ padding: '2px 6px', fontSize: '0.75rem' }}>{result.model}</code> in{' '}
          <span className="test-results__summary-count">
            {(result.generationTimeMs / 1000).toFixed(2)}s
          </span>
        </div>
      </div>

      {renderTabContent()}
    </div>
  );
}
