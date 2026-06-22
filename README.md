# 🤖 AI Test Case Generator — Requirements to QA Suite

An advanced, client-side web application powered by **Google Gemini API** that instantly translates requirements, user stories, or bug reports into comprehensive, production-ready QA test suites.

Built with **React 19, TypeScript, and Vite**, the app runs entirely in your browser—no backend servers or databases required. It features a stunning, premium dark space-themed interface, glassmorphism card panels, real-time metrics dashboards, export tools, and session logging history.

---

## 📷 App Showcase (UI Walkthrough)

The interface is designed with a premium, high-tech glassmorphism theme using the *Outfit* and *Plus Jakarta Sans* typographies, smooth CSS transitions, glowing focus borders, and modern loaders.

![AI Test Case Generator Showcase](screenshot.png)

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Description |
|-------|------------|-------------|
| **Core Framework** | React 19 | Responsive UI state management and lifecycle controls |
| **Language** | TypeScript 6.0 | Strict static type checks (with `erasableSyntaxOnly` active) |
| **Build Tool** | Vite 6 | Lightning-fast Hot Module Replacement (HMR) and production builds |
| **AI Integration** | Gemini API (`@google/generative-ai`) | Client-side inference with model parameters and mime-type JSON schemas |
| **Styling & Theme** | Vanilla CSS | Tailored dark-theme system, neon gradients, and frosted glass cards |
| **Unit Testing** | Vitest + JSDOM | Validates prompts, parsing, storage wrappers, and card rendering |
| **E2E Testing** | Playwright | Simulates full browser flows, E2E generation, and modal triggers |
| **Icons** | Lucide React | Clean, scalable vector system |
| **Persistence** | Browser localStorage | Seamlessly preserves API keys, custom configs, and session history |

---

## 🚀 Quick Start & Installation

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Setup & Run Locally
1. Clone the repository and navigate to the project directory:
   ```bash
   cd ~/Desktop/ai-test-generator/
   ```

2. Install the node dependencies:
   ```bash
   npm install
   ```

3. Start the Vite local development server:
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173` to view the application.

4. Run the automated test suites:
   ```bash
   # Run all Unit & Component Tests (Vitest)
   npm run test

   # Run all End-to-End browser Tests (Playwright)
   npx playwright test
   ```

5. Build for production:
   ```bash
   npm run build
   ```

---

## 💡 Dual Execution Modes

To ensure the application is ready out-of-the-box, it supports two running modes configurable via the **Settings Modal**:

1. **🎮 Demo Mode (Default)**:
   - Does not require any API Key.
   - Runs client-side keyword extraction to generate realistic, domain-specific positive/negative test cards, acceptance criteria coverage mappings, and boundary test data suggestions instantly (with a simulated network latency of 2s).
2. **✨ Live Gemini API Mode**:
   - Requires a Google Gemini API Key (get one free from [Google AI Studio](https://aistudio.google.com/)).
   - Performs actual AI analysis using models like `gemini-2.0-flash`, structured system prompting, and strict JSON output structures.

---

## 📄 Sample Input & Output Flow

### 1. Sample Input Requirement
```text
Requirement: Implement account lockouts.
Acceptance Criteria: Lock user account for 15 minutes after 5 consecutive failed login attempts.
```

### 2. Generated JSON Output Schema
```json
{
  "testCases": [
    {
      "id": "TC-001",
      "category": "positive",
      "title": "Verify login behavior on correct credential entry",
      "description": "Ensure a standard registered user can authenticate normally when staying below the threshold.",
      "preconditions": "User account exists and is not locked.",
      "steps": [
        "Navigate to login page",
        "Enter valid email and valid password",
        "Click Submit"
      ],
      "expectedResult": "User is successfully logged in and redirected to the dashboard.",
      "priority": "high",
      "tags": ["login", "happy-path"]
    },
    {
      "id": "TC-002",
      "category": "boundary",
      "title": "Verify account remains active on 4 consecutive failed logins",
      "description": "Verify the boundary limit just before lock threshold triggers.",
      "steps": [
        "Enter valid email with incorrect password and click login",
        "Repeat this process 3 more times (4 consecutive failures total)",
        "On the 5th attempt, enter the CORRECT password and click login"
      ],
      "expectedResult": "User is successfully authenticated. The failure counter is reset to zero.",
      "priority": "high",
      "tags": ["lockout", "boundary", "security"]
    },
    {
      "id": "TC-003",
      "category": "negative",
      "title": "Verify account lockout triggers on the 5th consecutive failed login",
      "description": "Ensure that exactly 5 consecutive failures triggers lock.",
      "steps": [
        "Enter correct email with incorrect password and click login",
        "Repeat this process 4 more times (5 consecutive failures total)",
        "Observe user warning message and block state"
      ],
      "expectedResult": "The account is locked. The screen displays 'Account locked due to consecutive failures. Try again in 15 minutes.'",
      "priority": "high",
      "tags": ["lockout", "security", "negative"]
    }
  ],
  "testData": [
    {
      "id": "TD-001",
      "field": "Consecutive Login Failures",
      "validValues": ["1", "3", "4"],
      "invalidValues": ["-1", "abc", "null"],
      "boundaryValues": ["4", "5", "6"],
      "description": "Lockout trigger counts check. Limit is strictly 5."
    }
  ],
  "acceptanceCriteria": [
    {
      "id": "AC-001",
      "criterion": "Lock user account for 15 minutes after 5 consecutive failed login attempts.",
      "coveredByTestIds": ["TC-002", "TC-003"],
      "status": "covered"
    }
  ]
}
```

---

## 📂 Ready-to-Use Requirements & Bug Files
The repository includes a dedicated directory containing real-world requirements and bugs representing different testing difficulties. Use them to evaluate the generator:
- **`samples/req_01_user_authentication.md`**: MFA TOTP confirmation, sessions, and recovery codes setup.
- **`samples/req_02_shopping_cart.md`**: Sales tax by State codes, quantity adjustments, and nested discount rules.
- **`samples/req_03_photo_upload.md`**: Client-side drag-and-drop triggers, size bounds, aspect ratio cropping, and compression parameters.
- **`samples/req_04_payment_gateway.md`**: Secure Stripe Elements card validation frame hooks and error mapping.
- **`samples/req_05_search_filters.md`**: Debounced catalog lookups, multi-range boundaries, and query parameter updates.
- **`samples/bug_01_checkout_crash.md`**: Boundary tax rating crash on missing billing state.
- **`samples/bug_02_mfa_bypass.md`**: Session security hole bypassing MFA challenge steps via router URLs.
- **`samples/bug_03_notification_delay.md`**: Heavy rendering lags during concurrent WebSocket toasts synchronization.

---

## ⚠️ Known Limitations
1. **Model Context Length**: Large requirements or epics exceeding 15,000 words may overflow the default context structure when mapping long prompt examples. *Solution: Break down requirements into smaller sub-stories.*
2. **Deterministic Outputs**: LLMs are naturally probabilistic. Generating twice for the same requirement might result in slightly different step details or priority classifications. *Solution: Pin the temperature slider configuration to 0.1 for maximum determinism.*
3. **Mime-type JSON Schema Support**: Very old Gemini legacy models do not support structured JSON mime-type instructions. Make sure to use the default `gemini-2.0-flash` or newer.

---

## 🔮 Future Roadmap & Improvements
- [ ] **Jira / ADO Integration**: One-click import from Jira tickets and direct export back into test case items.
- [ ] **AI-driven Automation Script Exporter**: Generate Playwright/Cypress automation scripts automatically from the expected test case cards.
- [ ] **Local LLM support**: Integration with local models (like WebGPU-accelerated Llama 3 via Ollama) for complete air-gapped security.
- [ ] **Multi-turn Refinement Chat**: Allow users to chat with the AI directly below the generated cards to update specific steps or add edge cases.
