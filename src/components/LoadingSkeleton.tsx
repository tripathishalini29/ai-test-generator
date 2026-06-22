import './LoadingSkeleton.css';

function SkeletonLine({ width = '100%' }: { width?: string }) {
  return <div className="skeleton-line" style={{ width }} />;
}

function SkeletonCard({ index }: { index: number }) {
  return (
    <div
      className="skeleton-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="skeleton-card-header">
        <SkeletonLine width="60px" />
        <SkeletonLine width="80px" />
      </div>
      <SkeletonLine width="75%" />
      <SkeletonLine width="100%" />
      <SkeletonLine width="90%" />
      <div className="skeleton-card-steps">
        <SkeletonLine width="85%" />
        <SkeletonLine width="70%" />
        <SkeletonLine width="78%" />
      </div>
      <div className="skeleton-card-footer">
        <SkeletonLine width="50px" />
        <SkeletonLine width="60px" />
        <SkeletonLine width="45px" />
      </div>
    </div>
  );
}

function SkeletonStatCard() {
  return (
    <div className="skeleton-stat-card">
      <SkeletonLine width="24px" />
      <SkeletonLine width="40px" />
      <SkeletonLine width="70px" />
    </div>
  );
}

export default function LoadingSkeleton() {
  return (
    <div className="loading-skeleton">
      <div className="skeleton-stats-row">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonStatCard key={i} />
        ))}
      </div>

      <div className="skeleton-tab-bar">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton-tab">
            <SkeletonLine width="20px" />
            <SkeletonLine width="80px" />
            <SkeletonLine width="24px" />
          </div>
        ))}
      </div>

      <div className="skeleton-cards-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} index={i} />
        ))}
      </div>
    </div>
  );
}
