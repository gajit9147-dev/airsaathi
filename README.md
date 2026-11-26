# AirSaathi

English/Hindi air-quality planning prototype for an approved-adult evaluation.

## Current public demo

The public demo (https://airsaathi-demo.vercel.app) is a static prototype. It uses fictional sample data and live AI is switched off. It makes no live weather or AI calls. The video (https://youtu.be/3s8w1_sLSGU) includes recorded output from a limited Gemini trial.

Not medical advice. This is a prototype, not an official air quality index.

## What the planner does

Challenge: Urban Air Quality Assistant. The user enters a fixed work or commute block and a free window. A deterministic planner ranks one-hour windows by the largest PM2.5 sample bracketing or touching each window. This is a ranking proxy, not a whole-hour concentration forecast, an exposure average, or the official India AQI. Missing or old data blocks timing advice instead of being hidden. The UI is in English and Hindi.

## Source code beyond the public demo

The repository also contains a login-protected server build with an OpenWeather pollution-forecast route (server/openweather.mjs) and an optional Gemini explanation panel (server/ai.mjs). Neither is active in the public demo. The explanation panel can only explain allowlisted generic actions in English or Hindi. It cannot change measurements or choose times, and it receives no routine, city, health details or free text. The planner works without it.

## How this maps to the challenge (Urban Air Quality Assistant)

| Need                                  | Where it is                                                                                                                   |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Help a person plan around air quality | Deterministic planner ranks one-hour windows outside a locked work and commute block (`src/planner.mjs`)                      |
| Honest about data                     | Missing, stale or partial data blocks timing advice and says why (`src/forecast-status.mjs`, `src/compute-plan.ts`)           |
| English and Hindi                     | Full UI in both (`src/messages.ts`); language switch keeps `lang` correct                                                     |
| Responsible AI use                    | Optional Gemini explainer only sees allowlisted generic action IDs, never user data (`server/ai.mjs`); off in the public demo |
| No spend                              | Every suggested step costs zero; no paid service is needed                                                                    |

Known limits are listed under Limits below. The public demo does not show live air data or live AI.

## Builds

- `npm run build:demo` builds the public static demo into `public-demo/` (sample data only, AI off). `__DEMO_ONLY__` is set at build time, so the demo bundle contains no network calls; a test checks this.
- `npm run build` builds the login-gated private evaluation app into `public/`.
- `npm run check` runs typecheck, format check, tests and both builds.

## Run locally

Use Node22.12+.

```
npm ci
npm run build
npm test
```

Static UI uses same-origin protected APIs. Tests use fictional payloads and never need real credentials. Local mock checks are not provider execution proof.

## Access and secrets

Invite-only confirmed identities. Server verifies browser credential at its fixed Netlify Identity /user endpoint and reads current server-managed roles. Missing,expired or revoked access denies requests. Never share owner credentials. No API key belongs in source,browser code,video or screenshots. Store secrets in the host's secret environment settings. Environment changes need deployment and independent readback verification.

## Data and licences

Weather data provided by OpenWeather: https://openweathermap.org/ . API documentation: https://openweathermap.org/api/air-pollution . Data licence guidance: https://openweathermap.org/guide . Derived/redistributed data must follow applicable ODbL requirements. Do not assume repository source licence changes data rights.

## Limits

Only six city anchors (Delhi, Vadodara, Mumbai, Lucknow, Kanpur, Kolkata; the original three were checked against the live provider on 24 November, the other three are configured but not live-verified), tomorrow's06:00–20:00windows and one fixed block are supported. No street-level sensor accuracy,emissions quantity or health benefit is claimed. The app defaults to explicitly labelled fictional demo data; choose Load public forecast for actual model data. Netlify credit pool is shared and traffic consumes credits. Current trial access is not a permanent judge-access grant.

## Verification record

All automated tests pass (`npm test`; the count is printed by the runner, not maintained by hand), plus a keyboard-flow check (18 stops) and an axe-core pass (0 violations) on 26 November 2026. Live checks on 25 November: signed-out API calls return 401; the atomic AI budget probe held (1 win, 19 losses, 0 errors); one English and one Hindi live model explanation succeeded. Not tested: independent pentest, load, screen reader, live provider outage.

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
