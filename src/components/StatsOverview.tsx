import { type GenerationResult, TestCaseCategory, CATEGORY_LABELS, CATEGORY_ICONS } from '../types';
import './StatsOverview.css';

interface StatsOverviewProps {
  result: GenerationResult | null;
}

export default function StatsOverview({ result }: StatsOverviewProps) {
  if (!result) return null;

  const totalTestCases = result.testCases.length;
  const totalCriteria = result.acceptanceCriteria.length;

  const categoryCounts = result.testCases.reduce((acc, tc) => {
    acc[tc.category] = (acc[tc.category] || 0) + 1;
    return acc;
  }, {} as Record<TestCaseCategory, number>);

  const getCount = (cat: TestCaseCategory) => categoryCounts[cat] || 0;

  // Calculate Coverage Percentage based on acceptance criteria coverage
  const coveredCriteria = result.acceptanceCriteria.filter(
    (ac) => ac.status === 'covered'
  ).length;
  const partiallyCovered = result.acceptanceCriteria.filter(
    (ac) => ac.status === 'partially_covered'
  ).length;
  const coveragePercentage = totalCriteria
    ? Math.round(((coveredCriteria + partiallyCovered * 0.5) / totalCriteria) * 100)
    : 0;

  return (
    <div className="stats-overview">
      <div className="stats-card stats-card--total glass-panel">
        <div className="stats-card__icon">📊</div>
        <div className="stats-card__content">
          <div className="stats-card__value">{totalTestCases}</div>
          <div className="stats-card__label">Total Test Cases</div>
        </div>
      </div>

      <div className="stats-card glass-panel stats-card--positive">
        <div className="stats-card__icon">{CATEGORY_ICONS[TestCaseCategory.Positive]}</div>
        <div className="stats-card__content">
          <div className="stats-card__value">{getCount(TestCaseCategory.Positive)}</div>
          <div className="stats-card__label">{CATEGORY_LABELS[TestCaseCategory.Positive]}</div>
        </div>
      </div>

      <div className="stats-card glass-panel stats-card--negative">
        <div className="stats-card__icon">{CATEGORY_ICONS[TestCaseCategory.Negative]}</div>
        <div className="stats-card__content">
          <div className="stats-card__value">{getCount(TestCaseCategory.Negative)}</div>
          <div className="stats-card__label">{CATEGORY_LABELS[TestCaseCategory.Negative]}</div>
        </div>
      </div>

      <div className="stats-card glass-panel stats-card--edge">
        <div className="stats-card__icon">{CATEGORY_ICONS[TestCaseCategory.Edge]}</div>
        <div className="stats-card__content">
          <div className="stats-card__value">{getCount(TestCaseCategory.Edge)}</div>
          <div className="stats-card__label">{CATEGORY_LABELS[TestCaseCategory.Edge]}</div>
        </div>
      </div>

      <div className="stats-card glass-panel stats-card--boundary">
        <div className="stats-card__icon">{CATEGORY_ICONS[TestCaseCategory.Boundary]}</div>
        <div className="stats-card__content">
          <div className="stats-card__value">{getCount(TestCaseCategory.Boundary)}</div>
          <div className="stats-card__label">{CATEGORY_LABELS[TestCaseCategory.Boundary]}</div>
        </div>
      </div>

      <div className="stats-card glass-panel stats-card--coverage">
        <div className="stats-card__icon">🎯</div>
        <div className="stats-card__content">
          <div className="stats-card__value">{coveragePercentage}%</div>
          <div className="stats-card__label">AC Coverage</div>
        </div>
        <div className="stats-card__progress-container">
          <div 
            className="stats-card__progress-bar" 
            style={{ width: `${coveragePercentage}%` }} 
          />
        </div>
      </div>
    </div>
  );
}
