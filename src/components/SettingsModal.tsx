import { useState } from 'react';
import { Settings, X, Eye, EyeOff } from 'lucide-react';
import { type AppSettings } from '../types';
import { saveSettings } from '../utils/storage';
import './SettingsModal.css';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: AppSettings;
  onSave: (settings: AppSettings) => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  currentSettings,
  onSave,
}: SettingsModalProps) {
  const [serviceType, setServiceType] = useState<'gemini' | 'demo'>(currentSettings.serviceType);
  const [apiKey, setApiKey] = useState(currentSettings.apiKey);
  const [model, setModel] = useState(currentSettings.model);
  const [temperature, setTemperature] = useState(currentSettings.temperature);
  const [showKey, setShowKey] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedSettings: AppSettings = {
      serviceType,
      apiKey: serviceType === 'demo' ? '' : apiKey.trim(),
      model,
      temperature,
    };
    saveSettings(updatedSettings);
    onSave(updatedSettings);
    onClose();
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <div className="settings-title">
            <Settings size={20} className="settings-title-icon" />
            <h3>Configuration & AI Settings</h3>
          </div>
          <button className="settings-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave} className="settings-form">
          {/* Mode Selector */}
          <div className="settings-group">
            <label className="settings-label">Execution Mode</label>
            <div className="mode-toggle-group">
              <button
                type="button"
                className={`mode-btn ${serviceType === 'demo' ? 'mode-btn--active' : ''}`}
                onClick={() => setServiceType('demo')}
              >
                🎮 Demo Mode
              </button>
              <button
                type="button"
                className={`mode-btn ${serviceType === 'gemini' ? 'mode-btn--active' : ''}`}
                onClick={() => setServiceType('gemini')}
              >
                ✨ Gemini AI API
              </button>
            </div>
            <p className="settings-help">
              {serviceType === 'demo'
                ? 'Demo mode simulates realistic test generation locally instantly without needing an API key.'
                : 'Gemini AI API runs live test generation directly from Google Gemini in your browser.'}
            </p>
          </div>

          {serviceType === 'gemini' && (
            <>
              {/* API Key */}
              <div className="settings-group">
                <label htmlFor="api-key-input" className="settings-label">Gemini API Key</label>
                <div className="api-key-container">
                  <input
                    id="api-key-input"
                    type={showKey ? 'text' : 'password'}
                    className="settings-input settings-input--key"
                    placeholder="Enter your AIzaSy... key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="api-key-toggle"
                    onClick={() => setShowKey(!showKey)}
                    title={showKey ? 'Hide key' : 'Show key'}
                  >
                    {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <p className="settings-help">
                  Get a free Gemini API key from the{' '}
                  <a
                    href="https://aistudio.google.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="settings-link"
                  >
                    Google AI Studio
                  </a>
                  . Your key is stored locally in your browser.
                </p>
              </div>

              {/* Model Choice */}
              <div className="settings-group">
                <label htmlFor="model-select" className="settings-label">Gemini Model</label>
                <select
                  id="model-select"
                  className="settings-input settings-select"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                >
                  <option value="gemini-2.0-flash">Gemini 2.0 Flash (Recommended)</option>
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Fastest)</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro (Most Detailed)</option>
                </select>
              </div>

              {/* Temperature */}
              <div className="settings-group">
                <div className="slider-label-row">
                  <label htmlFor="temp-slider" className="settings-label">Creativity / Temperature</label>
                  <span className="slider-value">{temperature}</span>
                </div>
                <input
                  id="temp-slider"
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.1"
                  className="settings-slider"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                />
                <div className="slider-hints">
                  <span>Strict / Standard</span>
                  <span>Creative / Diverse</span>
                </div>
              </div>
            </>
          )}

          <div className="settings-footer">
            <button type="button" className="settings-btn settings-btn--cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="settings-btn settings-btn--save">
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
