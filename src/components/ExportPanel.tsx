import { useState } from 'react';
import { 
  FileJson, 
  FileSpreadsheet, 
  FileText, 
  Copy, 
  Check 
} from 'lucide-react';
import { type GenerationResult } from '../types';
import { 
  exportToJSON, 
  exportToCSV, 
  exportToMarkdown, 
  downloadFile, 
  copyToClipboard 
} from '../utils/exportUtils';
import './ExportPanel.css';

interface ExportPanelProps {
  result: GenerationResult | null;
}

export default function ExportPanel({ result }: ExportPanelProps) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const handleExportJSON = () => {
    const jsonStr = exportToJSON(result);
    const filename = `test_cases_${result.id}.json`;
    downloadFile(jsonStr, filename, 'application/json');
  };

  const handleExportCSV = () => {
    const csvStr = exportToCSV(result);
    const filename = `test_cases_${result.id}.csv`;
    downloadFile(csvStr, filename, 'text/csv');
  };

  const handleExportMarkdown = () => {
    const mdStr = exportToMarkdown(result);
    const filename = `test_cases_${result.id}.md`;
    downloadFile(mdStr, filename, 'text/markdown');
  };

  const handleCopyAll = async () => {
    const mdStr = exportToMarkdown(result);
    try {
      await copyToClipboard(mdStr);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy markdown report: ', err);
    }
  };

  return (
    <div className="export-panel glass-panel">
      <h4 className="export-panel__title">💾 Export Test Suite</h4>
      <div className="export-panel__actions">
        <button 
          onClick={handleExportJSON}
          className="export-btn"
          title="Download as JSON"
          type="button"
        >
          <FileJson size={16} />
          <span>JSON</span>
        </button>

        <button 
          onClick={handleExportCSV}
          className="export-btn"
          title="Download as CSV (Excel)"
          type="button"
        >
          <FileSpreadsheet size={16} />
          <span>CSV</span>
        </button>

        <button 
          onClick={handleExportMarkdown}
          className="export-btn"
          title="Download as Markdown (.md)"
          type="button"
        >
          <FileText size={16} />
          <span>Markdown</span>
        </button>

        <button 
          onClick={handleCopyAll}
          className={`export-btn export-btn--copy ${copied ? 'export-btn--copied' : ''}`}
          title="Copy full report to clipboard"
          type="button"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? 'Copied!' : 'Copy All'}</span>
        </button>
      </div>
    </div>
  );
}
