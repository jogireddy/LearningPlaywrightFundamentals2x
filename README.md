# Learning Playwright Fundamentals 2x

This repository contains a Playwright learning project covering browser automation fundamentals, locators, assertions, hooks, frames, file upload/download, SVG handling, and other advanced topics.

## Project structure

- `tests/` - Practice test suites organized by learning topic
- `playwright.config.ts` - Playwright configuration and test settings
- `package.json` - Project dependencies and scripts
- `playwright-report/` - Generated HTML test reports

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the full test suite:
   ```bash
   npx playwright test
   ```
3. Run a specific test file:
   ```bash
   npx playwright test tests/12_Handle_SVG/Execercise.spec.ts
   ```

## Notes

- The project is configured to use Playwright with Chromium by default.
- Test reports can be viewed locally from the generated `playwright-report` folder.
- Node modules are intentionally excluded from version control.
