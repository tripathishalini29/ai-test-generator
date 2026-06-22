import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RequirementInput from '../components/RequirementInput';

describe('RequirementInput Component', () => {
  it('should render core elements and show disabled generate button by default', () => {
    const mockOnGenerate = vi.fn();
    render(<RequirementInput onGenerate={mockOnGenerate} loading={false} disabled={false} />);
    
    expect(screen.getByPlaceholderText(/paste your requirement/i)).toBeInTheDocument();
    
    const generateBtn = screen.getByRole('button', { name: /generate test cases/i });
    expect(generateBtn).toBeInTheDocument();
    expect(generateBtn).toBeDisabled(); // Disabled because text is empty
  });

  it('should enable generate button and fire onGenerate on submit', async () => {
    const mockOnGenerate = vi.fn();
    const user = userEvent.setup();
    render(<RequirementInput onGenerate={mockOnGenerate} loading={false} disabled={false} />);
    
    const textarea = screen.getByPlaceholderText(/paste your requirement/i);
    await user.type(textarea, 'Test User Story requirement contents');
    
    const generateBtn = screen.getByRole('button', { name: /generate test cases/i });
    expect(generateBtn).toBeEnabled();
    
    await user.click(generateBtn);
    expect(mockOnGenerate).toHaveBeenCalledWith('Test User Story requirement contents');
  });

  it('should load template content when selection is made from dropdown', async () => {
    const mockOnGenerate = vi.fn();
    const user = userEvent.setup();
    render(<RequirementInput onGenerate={mockOnGenerate} loading={false} disabled={false} />);
    
    // Toggle dropdown
    const templateTrigger = screen.getByRole('button', { name: /load template/i });
    await user.click(templateTrigger);
    
    // Choose E-commerce template
    const ecommerceBtn = screen.getByRole('button', { name: /e-commerce promo checkout/i });
    expect(ecommerceBtn).toBeInTheDocument();
    await user.click(ecommerceBtn);
    
    // Dropdown closes, textarea populates
    const textarea = screen.getByPlaceholderText(/paste your requirement/i) as HTMLTextAreaElement;
    expect(textarea.value).toContain('SAVE20');
    
    const generateBtn = screen.getByRole('button', { name: /generate test cases/i });
    expect(generateBtn).toBeEnabled();
  });

  it('should display loading text and spinner when loading prop is true', () => {
    const mockOnGenerate = vi.fn();
    render(<RequirementInput onGenerate={mockOnGenerate} loading={true} disabled={false} />);
    
    expect(screen.getByText('Analyzing & Generating...')).toBeInTheDocument();
  });
});
