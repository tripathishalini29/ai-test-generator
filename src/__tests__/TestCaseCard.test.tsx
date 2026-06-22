import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TestCaseCard from '../components/TestCaseCard';
import { type TestCase, TestCaseCategory, Priority } from '../types';
import * as exportUtils from '../utils/exportUtils';

const sampleTestCase: TestCase = {
  id: 'TC-001',
  category: TestCaseCategory.Positive,
  title: 'Check login page loads',
  description: 'Test that login page loads successfully.',
  preconditions: 'User is on homepage.',
  steps: ['Open homepage', 'Click Login Link'],
  expectedResult: 'Login page inputs are visible.',
  priority: Priority.High,
  tags: ['ui', 'smoke'],
};

// Mock copyToClipboard
vi.mock('../utils/exportUtils', async () => {
  const actual = await vi.importActual<typeof exportUtils>('../utils/exportUtils');
  return {
    ...actual,
    copyToClipboard: vi.fn().mockResolvedValue(undefined),
  };
});

describe('TestCaseCard Component', () => {
  it('should render all fields of a test case card correctly', () => {
    render(<TestCaseCard testCase={sampleTestCase} />);
    
    expect(screen.getByText('TC-001')).toBeInTheDocument();
    expect(screen.getByText('high')).toBeInTheDocument();
    expect(screen.getByText('Check login page loads')).toBeInTheDocument();
    expect(screen.getByText('Test that login page loads successfully.')).toBeInTheDocument();
    expect(screen.getByText('User is on homepage.')).toBeInTheDocument();
    expect(screen.getByText('Open homepage')).toBeInTheDocument();
    expect(screen.getByText('Click Login Link')).toBeInTheDocument();
    expect(screen.getByText('Login page inputs are visible.')).toBeInTheDocument();
    expect(screen.getByText('#ui')).toBeInTheDocument();
    expect(screen.getByText('#smoke')).toBeInTheDocument();
  });

  it('should copy details to clipboard when copy button is clicked', async () => {
    const user = userEvent.setup();
    render(<TestCaseCard testCase={sampleTestCase} />);

    const copyBtn = screen.getByRole('button', { name: /copy/i });
    expect(copyBtn).toHaveTextContent('Copy');
    
    await user.click(copyBtn);
    
    // Should call copyToClipboard
    expect(exportUtils.copyToClipboard).toHaveBeenCalled();
    
    // Status text updates to Copied
    expect(screen.getByRole('button')).toHaveTextContent('Copied');
  });
});
