// ============================================================
// Storage Utilities — localStorage Wrapper
// ============================================================

import type { AppSettings, HistoryItem, GenerationResult } from '../types';

const PREFIX = 'ai-testgen-';
const KEYS = {
  settings: `${PREFIX}settings`,
  history: `${PREFIX}history`,
  result: (id: string) => `${PREFIX}result-${id}`,
};

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(KEYS.settings, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function loadSettings(): AppSettings | null {
  try {
    const raw = localStorage.getItem(KEYS.settings);
    if (!raw) return null;
    return JSON.parse(raw) as AppSettings;
  } catch (e) {
    console.error('Failed to load settings:', e);
    return null;
  }
}

export function saveHistory(items: HistoryItem[]): void {
  try {
    localStorage.setItem(KEYS.history, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save history:', e);
  }
}

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(KEYS.history);
    if (!raw) return [];
    return JSON.parse(raw) as HistoryItem[];
  } catch (e) {
    console.error('Failed to load history:', e);
    return [];
  }
}

export function saveResult(result: GenerationResult): void {
  try {
    localStorage.setItem(KEYS.result(result.id), JSON.stringify(result));
  } catch (e) {
    console.error('Failed to save result:', e);
  }
}

export function loadResult(id: string): GenerationResult | null {
  try {
    const raw = localStorage.getItem(KEYS.result(id));
    if (!raw) return null;
    return JSON.parse(raw) as GenerationResult;
  } catch (e) {
    console.error('Failed to load result:', e);
    return null;
  }
}

export function clearHistory(): void {
  try {
    const history = loadHistory();
    // Remove all saved results
    for (const item of history) {
      localStorage.removeItem(KEYS.result(item.id));
    }
    localStorage.removeItem(KEYS.history);
  } catch (e) {
    console.error('Failed to clear history:', e);
  }
}
