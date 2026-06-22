import { useState } from 'react';
import { Sparkles, Settings as SettingsIcon, History } from 'lucide-react';

// Components
import RequirementInput from './components/RequirementInput';
import TestCaseResults from './components/TestCaseResults';
import StatsOverview from './components/StatsOverview';
import ExportPanel from './components/ExportPanel';
import SettingsModal from './components/SettingsModal';
import HistorySidebar from './components/HistorySidebar';
import LoadingSkeleton from './components/LoadingSkeleton';

// Services & Utils
import { GeminiService } from './services/gemini/geminiService';
import { DemoService } from './services/demo/demoService';
import { 
  loadSettings, 
  saveSettings, 
  loadHistory, 
  saveHistory, 
  saveResult, 
  loadResult, 
  clearHistory 
} from './utils/storage';

// Types
import { 
  type AppSettings, 
  type GenerationResult, 
  type HistoryItem, 
  TestCaseCategory 
} from './types';

import './App.css';

const DEFAULT_SETTINGS: AppSettings = {
  apiKey: '',
  model: 'gemini-2.0-flash',
  temperature: 0.7,
  serviceType: 'demo',
};

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const loadedSettings = loadSettings();
    if (loadedSettings) return loadedSettings;
    saveSettings(DEFAULT_SETTINGS);
    return DEFAULT_SETTINGS;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [historyList, setHistoryList] = useState<HistoryItem[]>(() => loadHistory());
  
  // UI states
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleGenerate = async (requirement: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let service;
      if (settings.serviceType === 'gemini') {
        if (!settings.apiKey) {
          throw new Error('Please configure your Gemini API Key in Settings first.');
        }
        service = new GeminiService(
          settings.apiKey,
          settings.model,
          settings.temperature
        );
      } else {
        service = new DemoService();
      }

      const generatedResult = await service.generateTestCases(requirement);
      setResult(generatedResult);

      // Save to storage
      saveResult(generatedResult);

      // Create history item
      const counts = generatedResult.testCases.reduce((acc, tc) => {
        acc[tc.category] = (acc[tc.category] || 0) + 1;
        return acc;
      }, {} as Record<TestCaseCategory, number>);

      // Fill in zero counts for missing categories
      Object.values(TestCaseCategory).forEach((cat) => {
        if (!(cat in counts)) {
          counts[cat] = 0;
        }
      });

      const newHistoryItem: HistoryItem = {
        id: generatedResult.id,
        requirement: requirement,
        timestamp: generatedResult.timestamp,
        totalTestCases: generatedResult.testCases.length,
        categories: counts,
      };

      const updatedHistory = [newHistoryItem, ...historyList];
      setHistoryList(updatedHistory);
      saveHistory(updatedHistory);
    } catch (err) {
      console.error('Error generating test cases:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistoryItem = (id: string) => {
    const loaded = loadResult(id);
    if (loaded) {
      setResult(loaded);
      setError(null);
    } else {
      setError('Could not load the selected history item details.');
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updatedHistory = historyList.filter(item => item.id !== id);
    setHistoryList(updatedHistory);
    saveHistory(updatedHistory);

    // Remove specific result from storage
    localStorage.removeItem(`ai-testgen-result-${id}`);

    if (result && result.id === id) {
      setResult(null);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history? This cannot be undone.')) {
      clearHistory();
      setHistoryList([]);
      setResult(null);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="app-header__logo">
          <div className="app-header__icon">
            <Sparkles size={18} color="#fff" />
          </div>
          <h1>Antigravity AI Test Gen</h1>
        </div>

        <div className="app-header__actions">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`export-btn ${sidebarOpen ? 'export-btn--copy' : ''}`}
            title="Toggle history sidebar"
            type="button"
          >
            <History size={16} />
            <span>History</span>
          </button>
          
          <button
            onClick={() => setSettingsOpen(true)}
            className="export-btn"
            title="Open configuration settings"
            type="button"
          >
            <SettingsIcon size={16} />
            <span>Settings</span>
          </button>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="app-layout">
        <main className="app-main">
          {error && (
            <div className="stats-card glass-panel stats-card--negative animate-fadeIn" style={{ borderLeft: '4px solid var(--accent-red)', padding: '1rem 1.5rem', marginBottom: '1.5rem' }}>
              <div className="stats-card__icon" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-red)' }}>⚠️</div>
              <div style={{ textAlign: 'left', flex: 1 }}>
                <h4 style={{ color: 'var(--accent-red)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '2px' }}>Generation Error</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{error}</p>
              </div>
              <button 
                onClick={() => setError(null)} 
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem', padding: '0 5px' }}
                type="button"
              >
                ×
              </button>
            </div>
          )}

          <RequirementInput 
            onGenerate={handleGenerate} 
            loading={loading}
            disabled={loading}
          />

          {loading && <LoadingSkeleton />}

          {!loading && (
            <>
              {result && <ExportPanel result={result} />}
              {result && <StatsOverview result={result} />}
              <TestCaseResults result={result} />
            </>
          )}
        </main>

        {/* Collapsible Sidebar */}
        <aside className={`app-sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
          <HistorySidebar
            historyList={historyList}
            activeId={result ? result.id : null}
            onSelect={handleSelectHistoryItem}
            onDelete={handleDeleteHistoryItem}
            onClearAll={handleClearHistory}
            collapsed={!sidebarOpen}
          />
        </aside>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          AI Test Case Generator powered by{' '}
          <a href="https://deepmind.google/technologies/gemini/" target="_blank" rel="noreferrer">
            Google Gemini API
          </a>{' '}
          • Runs 100% locally & client-side in browser.
        </p>
      </footer>

      {/* Settings Dialog Overlay */}
      {settingsOpen && (
        <SettingsModal
          isOpen={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          currentSettings={settings}
          onSave={(updated) => setSettings(updated)}
        />
      )}
    </div>
  );
}
