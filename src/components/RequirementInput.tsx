import { useState, useRef, useEffect } from 'react';
import './RequirementInput.css';

interface RequirementInputProps {
  onGenerate: (requirement: string) => void;
  loading: boolean;
  disabled: boolean;
}

interface Template {
  name: string;
  content: string;
}

const TEMPLATES: Template[] = [
  {
    name: '🔑 User Authentication (Login)',
    content: `User Story: As a registered user, I want to log in using my email and password so that I can access my dashboard and personalized features.

Acceptance Criteria:
1. The login form must require both an email and a password field.
2. Email must be validated for proper format.
3. System must reject incorrect passwords or unregistered emails with a generic error message "Invalid email or password." to prevent security enumeration.
4. Accounts should be locked for 15 minutes after 5 consecutive failed login attempts.
5. Successful login redirect the user to "/dashboard" with a valid session token active for 2 hours.`,
  },
  {
    name: '🛒 E-commerce Promo Checkout',
    content: `User Story: As a customer checking out my cart, I want to apply promotional discount codes so that I can pay a reduced price on my order.

Acceptance Criteria:
1. There must be a text field for entering promo codes on the checkout page.
2. Code "SAVE20" gives 20% discount on cart items. Code "FREESHIP" removes shipping charges if cart is > $50.
3. System should show instant feedback: green success banner showing saved amount, or red error banner "Invalid or expired code."
4. Only one discount promo code can be applied per order.
5. Total order amount calculation must update dynamically without refreshing the page.`,
  },
  {
    name: '📁 Profile Picture Upload',
    content: `User Story: As a user, I want to upload a profile picture so that my profile page and comments look personalized.

Acceptance Criteria:
1. Users can drag and drop or select an image file from their device.
2. Allowed formats: PNG, JPG, and WEBP. Maximum file size: 5MB.
3. Image must be automatically cropped to a square aspect ratio (1:1) up to a max dimension of 500x500 pixels.
4. If a file is invalid or too large, display a clear error alert indicating the reason.
5. Successful uploads must instantly update the avatar container in the header.`,
  },
  {
    name: '🔍 Product Search & Filters',
    content: `User Story: As a buyer, I want to search and filter products by category, price range, and ratings, so that I can quickly find items I want to purchase.

Acceptance Criteria:
1. Search input should trigger search on keypress Enter or when clicking the search icon.
2. Results should filter dynamically as sliders or checkboxes are toggled.
3. Price slider range must support values from $1 to $10,000.
4. If no results match, display a helpful illustration with the text "No products matching your search criteria." and a "Reset filters" button.
5. Pagination should load 20 products per page with infinite scroll or next/previous pages.`,
  },
];

export default function RequirementInput({ onGenerate, loading, disabled }: RequirementInputProps) {
  const [requirement, setRequirement] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const MAX_CHARS = 4000;

  // Handle click outside to close templates dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setRequirement(text.slice(0, MAX_CHARS));
      }
    } catch (err) {
      console.error('Clipboard paste failed: ', err);
    }
  };

  const handleClear = () => {
    setRequirement('');
  };

  const handleTemplateSelect = (content: string) => {
    setRequirement(content);
    setShowDropdown(false);
  };

  const handleSubmit = () => {
    if (requirement.trim().length > 0) {
      onGenerate(requirement);
    }
  };

  const charCount = requirement.length;
  const isOverLimit = charCount > MAX_CHARS;
  const isNearLimit = charCount > MAX_CHARS - 300;

  return (
    <div className="requirement-input">
      <div className="requirement-input__header">
        <h2 className="requirement-input__title">
          <span className="requirement-input__title-icon">📝</span>
          Input Requirement / User Story
        </h2>
        
        <div className="requirement-input__actions">
          <button 
            type="button" 
            className="test-card__copy-btn" 
            onClick={handlePaste}
            title="Paste from clipboard"
          >
            📋 Paste
          </button>
          {requirement && (
            <button 
              type="button" 
              className="test-card__copy-btn" 
              onClick={handleClear}
              title="Clear input"
            >
              🗑️ Clear
            </button>
          )}
        </div>
      </div>

      <textarea
        className="requirement-input__textarea"
        placeholder="Paste your requirement, user story, or feature description here. E.g., 'As a user I want to lock my account after 5 failed login attempts...'"
        value={requirement}
        onChange={(e) => setRequirement(e.target.value)}
        disabled={loading}
      />

      <div className="requirement-input__footer">
        <div 
          className={`requirement-input__char-count ${
            isOverLimit 
              ? 'requirement-input__char-count--error' 
              : isNearLimit 
                ? 'requirement-input__char-count--warning' 
                : ''
          }`}
        >
          {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
        </div>

        <div className="requirement-input__actions">
          <div className="requirement-input__templates" ref={dropdownRef}>
            <button
              type="button"
              className="requirement-input__templates-trigger"
              onClick={() => setShowDropdown(!showDropdown)}
              disabled={loading}
            >
              💡 Load Template ▾
            </button>
            
            {showDropdown && (
              <div className="requirement-input__templates-dropdown">
                {TEMPLATES.map((tmpl) => (
                  <button
                    key={tmpl.name}
                    type="button"
                    className="requirement-input__templates-item"
                    onClick={() => handleTemplateSelect(tmpl.content)}
                  >
                    {tmpl.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className={`generate-btn ${loading ? 'generate-btn--loading' : ''}`}
            onClick={handleSubmit}
            disabled={disabled || loading || requirement.trim().length === 0 || isOverLimit}
          >
            {loading ? (
              <>
                <div className="generate-btn__spinner" />
                <span>Analyzing & Generating...</span>
              </>
            ) : (
              <>
                <span>✨ Generate Test Cases</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
