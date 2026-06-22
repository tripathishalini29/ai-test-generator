import { Trash2, Calendar, LayoutGrid } from 'lucide-react';
import { type HistoryItem, TestCaseCategory, CATEGORY_ICONS } from '../types';
import './HistorySidebar.css';

interface HistorySidebarProps {
  historyList: HistoryItem[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  collapsed: boolean;
}

export default function HistorySidebar({
  historyList,
  activeId,
  onSelect,
  onDelete,
  onClearAll,
  collapsed,
}: HistorySidebarProps) {
  if (collapsed) return null;

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getRequirementSnippet = (req: string) => {
    const cleaned = req.replace(/User Story:|Acceptance Criteria:/gi, '').trim();
    if (cleaned.length > 55) {
      return cleaned.slice(0, 52) + '...';
    }
    return cleaned;
  };

  return (
    <div className="history-sidebar">
      <div className="history-sidebar__header">
        <div className="history-sidebar__title">
          <LayoutGrid size={18} className="history-sidebar__title-icon" />
          <h3>Generation History</h3>
        </div>
        {historyList.length > 0 && (
          <button
            onClick={onClearAll}
            className="history-sidebar__clear-btn"
            title="Clear all history"
            type="button"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="history-sidebar__content">
        {historyList.length === 0 ? (
          <div className="history-sidebar__empty">
            <div className="history-sidebar__empty-icon">📭</div>
            <p>No saved history yet</p>
            <span className="history-sidebar__empty-sub">
              Your test generation history will appear here.
            </span>
          </div>
        ) : (
          <div className="history-list">
            {historyList.map((item) => {
              const isActive = item.id === activeId;
              return (
                <div
                  key={item.id}
                  className={`history-item ${isActive ? 'history-item--active' : ''}`}
                  onClick={() => onSelect(item.id)}
                >
                  <div className="history-item__body">
                    <p className="history-item__snippet">
                      {getRequirementSnippet(item.requirement)}
                    </p>
                    
                    <div className="history-item__footer">
                      <div className="history-item__date">
                        <Calendar size={11} />
                        <span>{formatDate(item.timestamp)}</span>
                      </div>
                      <div className="history-item__count">
                        {item.totalTestCases} cases
                      </div>
                    </div>

                    <div className="history-item__categories">
                      {Object.entries(item.categories).map(([cat, count]) => {
                        if (count === 0) return null;
                        const icon = CATEGORY_ICONS[cat as TestCaseCategory] || '▪️';
                        return (
                          <span 
                            key={cat} 
                            className="history-item__cat-badge"
                            title={`${cat}: ${count} cases`}
                          >
                            {icon} {count}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    className="history-item__delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item.id);
                    }}
                    title="Delete item"
                    type="button"
                    aria-label="Delete history item"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
