# FoodSaver development password recovery

In Supabase foodsaver-dev, Authentication > Email Templates > Reset password, set the email template body to:

```html
<h2>Reset your FoodSaver password</h2>
<p>We received a request to reset your password.</p>
<p><a href="{{ .SiteURL }}?token_hash={{ .TokenHash }}&amp;type=recovery">Reset your password</a></p>
<p>If you did not request this, ignore this email.</p>
```

Keep Site URL set to the exact development preview root (with a trailing slash). This template intentionally uses the trusted configured Site URL for the private development environment. Before production release, configure the production backend and its own Site URL. Do not reuse the development template/configuration blindly.

Opening the email link does not consume the token: the user must press Confirm password reset, which calls verifyOtp with type recovery. The password form is available only after a verified recovery session. Request a fresh email after the template is saved, as previously sent links do not change. Do not share reset URLs or tokens.

Test valid recovery, mismatched passwords, expired/reused links, repeated reset requests, cancel, normal sign-in, and original household membership after reset.
