# Bug Report 01: Application Crash on Checkout when Billing Address is Missing State Field

## Summary
The checkout transaction wizard encounters a fatal JavaScript crash ("Cannot read properties of undefined (reading 'taxRate')") and displays a blank screen when a user attempts to submit a purchase order with an address that does not specify a billing State/Province.

## Steps to Reproduce
1. Log in to the application and add any product to the cart.
2. Click "Checkout" to navigate to the order checkout page.
3. In the billing address form, fill in Name, Street Address, City, Zip Code.
4. Leave the "State / Province" dropdown field empty (default select option "Select State").
5. Click "Pay Order".

## Expected Behavior
The form should block submission, display an inline error message "State is a required field." below the dropdown, and keep all entered form data intact. The application must not crash or display a blank screen.

## Technical Notes (Stack Trace)
```javascript
TypeError: Cannot read properties of undefined (reading 'taxRate')
    at calculateFinalTax (cartService.ts:145:32)
    at handlePaymentSubmit (CheckoutPage.tsx:78:12)
```
The application assumes the selected state exists in the tax config map, but passes an empty string/undefined, causing it to crash during subtotal mapping.
