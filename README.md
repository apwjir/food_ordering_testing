# Food Ordering Application - Automated Testing Suite

This repository contains the automated end-to-end (E2E) testing suite for the full-stack food ordering application. It uses [Playwright](https://playwright.dev/) to simulate realistic user interactions across both the Customer and Staff web applications.

## 🚀 Features

- **End-to-End Workflows:** Verifies the complete order lifecycle from the customer placing an order to the staff preparing and completing it.
- **Global Setup & Teardown:** Automatically resets the database (clears orders, bills, and sessions) before tests run via a dedicated backend cleanup API, ensuring a clean and reliable testing environment.
- **Dynamic Data Handling:** Tests dynamically fetch data (like QR tokens and menu items) directly from the backend, avoiding fragile hardcoded data.
- **Robust Locators:** Uses `data-testid` attributes to ensure tests remain stable even if the UI layout changes.

## 📂 Project Structure

- `tests/`: Contains the actual Playwright test files.
  - `customer.spec.ts`: E2E tests for the customer-facing interface.
  - `staffLogin.spec.ts`: Tests for staff authentication and login workflows.
  - `staffEditPage.spec.ts`: Tests for staff modifying the menu and application data.
  - `mainFunctions.spec.ts`: Core application workflows involving both customer and staff interactions.
- `global-setup.ts`: A script that runs once before the entire test suite to hit the backend cleanup API (`DELETE /test/cleanup`).
- `playwright.config.ts`: Configuration file for Playwright settings (browsers, timeouts, parallel execution, etc.).

## 🛠️ Prerequisites

Before running the tests, ensure that:

1. **Node.js** is installed.
2. The **Backend server** is running (usually on `http://localhost:3000`).
3. The **Frontend Customer App** is running (usually on `http://localhost:5173`).
4. The **Frontend Staff App** is running (usually on `http://localhost:5174`).

## 📦 Installation

To install the testing dependencies, navigate to this directory and run:

```bash
npm install
```

Make sure Playwright browsers are installed:

```bash
npx playwright install
```

## 🧪 Running Tests

To execute the entire test suite in headless mode:

```bash
npx playwright test
```

To run the tests with the Playwright UI mode (great for debugging):

```bash
npx playwright test --ui
```

To run a specific test file:

```bash
npx playwright test tests/mainFunctions.spec.ts
```

## 📊 Viewing Test Reports

If any tests fail (or to see a detailed report), Playwright automatically generates an HTML report. You can view it by running:

```bash
npx playwright show-report
```
