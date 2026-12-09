# OrangeHRM Playwright Automation Framework

## 📌 Project Overview

This is an end-to-end UI, API, and load testing automation framework built using **Playwright** with **TypeScript** for the OrangeHRM application.

The framework follows the **Page Object Model (POM)** design pattern and focuses on clean architecture, reusable components, maintainability, and scalable test automation practices.

It includes automated coverage for authentication, dashboard validation, employee lifecycle management, admin user management, logout, authenticated API validation, and API CRUD operations. A lightweight **k6** script is also included for basic login load testing.

The framework includes **GitHub Actions CI integration** with dedicated workflows for full test runs, smoke tests, and manual regression runs.

---

## 🚀 Tech Stack

- Playwright
- TypeScript
- Node.js
- Playwright Test Runner
- GitHub Actions
- dotenv
- Allure Reporting
- k6 (load testing)

---

## 📂 Project Structure

```text
OrangeHRM
│
├── .github/workflows
│   ├── playwright.yml            # Full suite (chromium) on push / PR
│   ├── playwright-smoke.yml      # @smoke tests on push / PR (chromium + firefox matrix)
│   └── playwright-regression.yml # @regression tests, manual (workflow_dispatch)
│
├── api
│   └── OrangeHrmApiClient.ts
│
├── constants
│   ├── Routes.ts
│   └── Messages.ts
│
├── fixtures
│   └── fixtures.ts
│
├── k6
│   └── login-load.js             # k6 load test for the login endpoint
│
├── pages
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   ├── AdminPage.ts
│   ├── AddUserPage.ts
│   ├── PIMPage.ts
│   ├── AddEmployeePage.ts
│   ├── EmployeeDetailsPage.ts
│   ├── DeleteEmployeePage.ts
│   └── LogoutPage.ts
│
├── tests
│   ├── Admin
│   │   └── adduser.spec.ts               # @regression
│   ├── API
│   │   ├── apiCrud.spec.ts               # POST / GET / PUT CRUD flow
│   │   ├── apiValidation.spec.ts         # @regression
│   │   ├── ApiEndpoints.ts
│   │   └── OrangeHrmApiClient.ts
│   ├── Authentication
│   │   ├── loginpage.spec.ts
│   │   └── logout.spec.ts
│   ├── Employee E2E
│   │   └── addeditdeleteEmployee.spec.ts # @regression
│   ├── Smoke
│   │   └── dashboard.spec.ts             # @smoke
│   ├── adminpage.spec.ts                 # Admin navigation check
│   └── auth.setup.ts
│
├── test-data
│   ├── login.json
│   ├── users.json
│   ├── employee.json
│   └── profile.jpg
│
├── utils
│   └── RandomGenerator.ts
│
├── global-setup.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

Generated at runtime (git-ignored): `playwright-report/`, `test-results/`, `allure-results/`, `allure-report/`, `playwright/.auth/`.

---

## 🏗 Framework Highlights

- Page Object Model design pattern
- Reusable Base Page
- Playwright fixtures for page object initialization
- Global Setup with Storage State authentication
- Environment configuration using `.env`
- External JSON test data
- Reusable constants and utility classes
- Dynamic employee ID and username generation
- Smoke and regression test tagging
- UI automation, authenticated API validation, and API CRUD testing
- k6 script for login endpoint load testing
- HTML reporting with screenshots, videos, and traces on failure
- Allure Reporting support
- Cross-browser execution with Chromium, Firefox, and WebKit
- Mobile device emulation using Playwright device profiles
- GitHub Actions CI integration across three workflows (full suite, smoke, regression)
- GitHub Actions browser matrix for smoke tests

---

## ✅ Automated Coverage

- Authentication (login, logout)
- Dashboard validation
- Admin user management (add user, navigation)
- Employee lifecycle flow (add, edit, delete)
- Authenticated API validation
- API CRUD operations (POST / GET / PUT)
- Login endpoint load testing (k6)

---

## ⚙️ Environment Configuration

Create a `.env` file in the project root with:

```env
ORANGEHRM_BASE_URL=https://opensource-demo.orangehrmlive.com
ORANGEHRM_USERNAME=Admin
ORANGEHRM_PASSWORD=admin123
```

`global-setup.ts` uses these values to log in once and save the authenticated session to `playwright/.auth/user.json`, which every project (`chromium`, `firefox`, `mobile-chrome`, `mobile-safari`) reuses as `storageState`.

---

## ▶️ Installation

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## ▶️ Execute Tests

Run the full suite (all configured projects):

```bash
npx playwright test
```

Run smoke tests:

```bash
npx playwright test --grep "@smoke"
```

Run regression tests:

```bash
npx playwright test --grep "@regression"
```

Run tests on a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run mobile emulation smoke tests:

```bash
npx playwright test --grep "@smoke" --project=mobile-chrome
npx playwright test --grep "@smoke" --project=mobile-safari
```

### Run tests by folder (Chromium)

```bash
# Admin
npx playwright test tests/Admin --project=chromium

# API
npx playwright test tests/API --project=chromium

# Authentication
npx playwright test tests/Authentication --project=chromium

# Employee E2E
npx playwright test "tests/Employee E2E" --project=chromium

# Smoke
npx playwright test tests/Smoke --project=chromium

# Top-level admin navigation spec
npx playwright test tests/adminpage.spec.ts --project=chromium
```

Add `--headed` to any command above to watch the browser while it runs, e.g. `npx playwright test tests/Smoke --project=chromium --headed`.

Run a single spec file:

```bash
npx playwright test tests/API/apiValidation.spec.ts --project=chromium
```

---

## 🚦 Load Testing (k6)

`k6/login-load.js` sends load against the login endpoint and asserts on response status and latency thresholds. Requires [k6](https://k6.io/docs/get-started/installation/) installed separately (it is not an npm dependency).

```bash
k6 run k6/login-load.js
```

---

## 🔁 GitHub Actions CI

The project runs three GitHub Actions workflows, all against the public OrangeHRM demo site (repo secrets `ORANGEHRM_BASE_URL`, `ORANGEHRM_USERNAME`, `ORANGEHRM_PASSWORD` override the demo defaults when set).

### Full Suite Workflow

Runs on every push and pull request, Chromium only.

Workflow file: `.github/workflows/playwright.yml`

```bash
npx playwright test --project=chromium
```

### Smoke Test Workflow

Runs on every push and pull request, across a Chromium + Firefox matrix.

Workflow file: `.github/workflows/playwright-smoke.yml`

```bash
npx playwright test --grep "@smoke" --project=chromium
```

### Manual Regression Workflow

Triggered manually via `workflow_dispatch`.

Workflow file: `.github/workflows/playwright-regression.yml`

```bash
npx playwright test --grep "@regression" --project=chromium
```

Each workflow uploads the Playwright HTML report as a build artifact.

---

## 📊 Reporting

View the Playwright HTML report:

```bash
npx playwright show-report
```

Generate the Allure report:

```bash
npx allure-commandline generate allure-results --clean -o allure-report
```

Open the Allure report:

```bash
npx allure-commandline open allure-report
```

The framework captures screenshots, videos, and trace files on failure.

---

## 📝 Design Notes

### Employee E2E flow (`tests/Employee E2E/addeditdeleteEmployee.spec.ts`)

Adds an employee, edits their job details, then deletes them in the same test so the shared demo site doesn't accumulate data. Known weak spots:

- The employee is always named "Lakshmi Test"; leftover records from a previously failed run could match the same search and be selected instead of the row just created.
- Row selection during delete relies on `.first()` and `input.nth(1)`, which depend on DOM order rather than a locator scoped to the created employee's ID.
- `clickSave` uses a fixed `waitForTimeout(2000)` instead of waiting on the URL or a success toast.

### `tests/auth.setup.ts` vs `global-setup.ts`

`global-setup.ts` is the active authentication path wired into `playwright.config.ts` and runs once per test session. `tests/auth.setup.ts` is a standalone Playwright test-style setup script that is not currently referenced by any project's `dependencies` — keep in mind if consolidating auth logic later.

### Duplicate API client

`api/OrangeHrmApiClient.ts` (root) and `tests/API/OrangeHrmApiClient.ts` are two separate implementations of the same client. Only the one in `tests/API` (used with `ApiEndpoints.ts`) is currently exercised by the specs.

---

## 🔮 Future Enhancements

- Additional API automation scenarios
- Expand k6 load testing beyond the login endpoint
- Enhanced CI reporting
- Docker support
- Test data cleanup strategy
- Logger utility
- Test annotations and test case metadata

---

## 📌 Project Progress

### 25 Aug 2026 : Phase 2 updates

- Integrated GitHub Actions CI workflow
- Configured smoke tests to run on push and pull request events
- Added GitHub repository secrets for environment-specific values
- Updated Playwright execution for CI-safe headless mode
- Added reusable Playwright fixtures for page object initialization
- Added constants for routes and UI messages
- Added utility class for dynamic test data generation
- Added smoke and regression test tags for selective execution
- Added dashboard smoke test for CI validation
- Updated README with CI badge and project progress

### 28 Aug 2026 : Phase 3 updates

- Added Allure Reporting support
- Generated and opened Allure reports locally
- Added cross-browser execution for Chromium, Firefox, and WebKit
- Added mobile device emulation support using Playwright device profiles
- Added GitHub Actions browser matrix for smoke tests
- Configured Chromium and Firefox smoke tests in CI
- Added browser-specific Playwright report artifacts
- Added manual regression workflow using GitHub Actions
- Configured manual regression execution using `workflow_dispatch`

### 31 Aug 2026 : Phase 4 API updates

- Refactored API validation using a reusable API client
- Moved dashboard API request logic out of the spec file
- Added stronger API response assertions
- Added TypeScript response typing for API validation
- Added reusable API endpoint constants
- Validated API tests as part of regression execution

### 23 Sep 2026 : Phase 5 updates

- Added `apiCrud.spec.ts` covering POST / GET / PUT API CRUD flows
- Added `playwright.yml` full-suite CI workflow (Chromium) on push and pull request
- Raised the default per-test timeout to 90s to accommodate the slower multi-step Add User flow
- Added a k6 script (`k6/login-load.js`) for login endpoint load testing
- Removed password logging from `global-setup.ts` to avoid leaking credentials in CI output
- Added CI env fallbacks to the demo site so workflows don't fail when repo secrets are unset

---

## 🤝 Website

https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

---


