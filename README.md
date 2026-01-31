SwiftTranslator Automation Testing Suite

A professional end-to-end (E2E) automated testing suite built with Playwright to validate the SwiftTranslator platform (Singlish to Sinhala transliteration).

Project Summary

The suite executes 39 diverse test cases to ensure the platform can handle various linguistic and UI challenges.

Coverage Statistics

Positive Functional (26 cases): Standard and complex phrase translations.

Negative Functional (10 cases): Robustness against slang, joined words, symbols, and formatting errors.

Negative UI (3 cases): Assessment of lag, responsiveness, and text wrapping behaviors.

Prerequisites and Setup

Install Node.js (version 18 or higher).

Install Playwright and the required browsers:

npm install
npx playwright install firefox

Execution Instructions

To ensure consistent results on the Firefox engine, it is recommended to run tests using a single worker:

npx playwright test --project=firefox --workers=1

Reporting

Generate a detailed HTML report after execution to analyze pass and fail statuses:

npx playwright show-report

Technical Strategy

Browser Compatibility: Fully optimized for Firefox's rendering engine.

Delay Logic: Implements a 35ms typing delay and 4s processing wait to stabilize real-time UI updates.

Extended Timeouts: Global and action-specific timeouts are configured up to 180 seconds to handle large text transliteration without interruption.