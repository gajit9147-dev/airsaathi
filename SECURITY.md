# Security policy

AirSaathi is a student contest prototype. If you find a security issue, please open a private GitHub security advisory instead of a public issue.

Scope notes:

- The hosted demo is login-gated; API endpoints verify the current user server-side on every request.
- API keys live only in server environment variables; report any key or personal data you find in this repository immediately.
- The AI endpoint accepts only approved generic action IDs and a language code; it never takes personal data.
