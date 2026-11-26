# AirSaathi

English/Hindi air-quality planning prototype for an approved-adult evaluation.

## What works
The private deployed evaluation has verified owner login, expiry/revocation/logout protection and actual OpenWeather pollution forecasts for six city anchors (Delhi, Vadodara, Mumbai, Lucknow, Kanpur, Kolkata). The deterministic planner preserves a single fixed work/commute block and requires no paid purchase. Missing or old data blocks timing advice.

A one-hour window is ranked by the largest exact PM2.5 source sample bracketing or touching it. This is a ranking proxy, not a whole-hour concentration forecast, exposure average, official India AQI, medical advice or safety guarantee. Source timestamps remain unchanged. Model-run time and spatial resolution are not supplied.

## AI status
Hosted AI is currently OFF because the approved two-call live trial budget is spent. The optional Gemini explanation panel was validated live on 25 November 2026 (one English and one Hindi explanation, then the atomic budget guard refused a third call before any model request). The model may explain only allowlisted generic actions in English/Hindi. It cannot alter measurements, choose times or receive routine,budget,city,health details or arbitrary free text. The deterministic planner is unaffected and keeps working with AI off. Do not re-enable it without approved eligibility, request cap and real validation.

## Run locally
Use Node22.12+.

```
npm ci
npm run build
node --test test/*.test.mjs
```

Static UI uses same-origin protected APIs. Tests use fictional payloads and never need real credentials. Local mock checks are not provider execution proof.

## Access and secrets
Invite-only confirmed identities. Server verifies browser credential at its fixed Netlify Identity /user endpoint and reads current server-managed roles. Missing,expired or revoked access denies requests. Never share owner credentials. No API key belongs in source,browser code,video or screenshots. Store secrets in the host's secret environment settings. Environment changes need deployment and independent readback verification.

## Data and licences
Weather data provided by OpenWeather: https://openweathermap.org/ . API documentation: https://openweathermap.org/api/air-pollution . Data licence guidance: https://openweathermap.org/guide . Derived/redistributed data must follow applicable ODbL requirements. Do not assume repository source licence changes data rights.

## Limits
Only six city anchors (Delhi, Vadodara, Mumbai, Lucknow, Kanpur, Kolkata; the original three were checked against the live provider on 24 November, the other three are configured but not live-verified), tomorrow's06:00–20:00windows and one fixed block are supported. No street-level sensor accuracy,emissions quantity or health benefit is claimed. The app defaults to explicitly labelled fictional demo data; choose Load public forecast for actual model data. Netlify credit pool is shared and traffic consumes credits. Current trial access is not a permanent judge-access grant.

## Verification record
143 automated tests pass (node --test), plus a keyboard-flow check (18 stops) and an axe-core pass (0 violations) on 26 November 2026. Live checks on 25 November: signed-out API calls return 401; the atomic AI budget probe held (1 win, 19 losses, 0 errors); one English and one Hindi live model explanation succeeded. Not tested: independent pentest, load, screen reader, live provider outage.

## Public demo
A zero-cost static demo (sample data, AI intentionally off, no login) is at https://airsaathi-demo.vercel.app . It shows the planner, evidence and Hindi UI without live forecasts.

## Source licence
No project source licence selected yet; all rights reserved for now. Dependency and data licences apply independently.


## Notes from review
- The planner has no paid actions, so the interface no longer asks for a budget. Every suggested step costs ₹0.
- distanceConsolidatedKm is the entered trip distance when trips are combined. It is a potential figure, not a measured saving.
- Rate limiting is a per-instance, per-user burst guard, not a global quota. Model calls are limited by the shared atomic trial budget.
- Forecast ranking uses the largest bracketing sample. Coverage counts available candidate hours only.
- OpenWeather attribution: the forecast view shows "Weather data provided by OpenWeather" linked to https://openweathermap.org/ (OpenWeather's published requirement for self-service plans, data under ODbL). The unmodified official OpenWeather master logo (RGB screen version, from https://openweather.co.uk/brand_guidelines, file master_screen.zip) is shown in the forecast view, embedded in the build. The older logo_files.zip link in the OpenWeather contract text returns 404 now.
