# Requirement 04: Credit Card Payment Gateway (Stripe Integration)

## Description
Integrate a Stripe-powered credit card checkout form to securely charge users for premium subscriptions. The form must prevent credit card fraud, validate input fields inline, and handle network delays and failures gracefully.

## Technical Details & Acceptance Criteria
1. **Stripe Elements Interface**:
   - Card number, Expiry Date (MM/YY), and CVC (Card Verification Code) must render in secure iFrame inputs served directly by Stripe Elements.
   - Postal code validation is required for US and Canadian addresses to prevent billing fraud.
2. **Dynamic Processing States**:
   - Clicking "Pay Now" disables the button and displays a spinner "Processing Payment..." to prevent duplicate form submissions.
   - Payment failures (e.g., `card_declined`, `expired_card`, `incorrect_cvc`) must map directly to localized user-friendly errors on the UI without reloading the page.
3. **Success Redirection**:
   - Successful payment processes a redirect to `/checkout/success` with the Stripe PaymentIntent ID attached as a URL query parameter (`?intent=pi_xxx`).
   - The user session token must update to unlock premium tiers.
