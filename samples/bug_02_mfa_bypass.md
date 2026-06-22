# Bug Report 02: MFA Authentication Bypass via Direct Route Navigation

## Vulnerability Classification
- **CWE-287**: Improper Authentication
- **Severity**: Critical (CVSS 9.8)

## Summary
Users who have enabled Multi-Factor Authentication (MFA) can bypass the 6-digit TOTP challenge screen entirely. By manually typing and navigating to the `/dashboard` URL route in the browser address bar immediately after entering their username and password, the router allows access to the dashboard despite the session lacking the verified MFA token.

## Steps to Reproduce
1. Log in to an account that has MFA setup and enabled.
2. Enter the valid username and password on `/login`. Click "Login".
3. The application redirects correctly to `/login/mfa-challenge` and prompts for the 6-digit authenticator code.
4. Do not enter any code. Instead, click on the browser address bar and type `http://localhost:3000/dashboard` and press Enter.
5. The application renders the dashboard and logs the user session in, showing private user profile data.

## Expected Behavior
The router guard should detect that the user has not completed the MFA challenge. If MFA is active for the account, any attempts to access `/dashboard` or `/profile` routes without the MFA verified token must automatically destroy the partial session and redirect the browser back to `/login` with an authorization warning.
