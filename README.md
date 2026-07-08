# AppifyLab QA Assessment - Playwright Automation

This repository contains the end-to-end (E2E) automated testing suite and manual QA test cases for the **AppifyLab QA Assessment**, targeting the [SauceDemo](https://www.saucedemo.com/) web application.

The automated tests are built using **Playwright** with TypeScript, employing the **Page Object Model (POM)** design pattern for scalability and maintainability.

## 📁 Project Structure

```text
appifylab-playwright/
├── pages/                  # Page Object Model (POM) classes (e.g., CartPage.ts)
├── tests/                  # Playwright test files (.spec.ts)
├── utils/                  # Helper functions and utilities
├── .github/                # GitHub Actions CI/CD workflows (if applicable)
├── playwright.config.ts    # Playwright configuration file
├── MANUAL_QA_TESTS.md      # Manual test cases, execution results, and bug report
├── package.json            # Project dependencies and scripts
└── README.md               # Project documentation
```

## 🛠️ Technology Stack
- **Automation Framework:** [Playwright](https://playwright.dev/) (`@playwright/test`)
- **Language:** TypeScript
- **Test Data Generation:** Faker.js (`@faker-js/faker`)
- **Design Pattern:** Page Object Model (POM)

## 📋 Manual QA Assessment

In addition to the automated scripts, a comprehensive manual testing phase was executed. 
The detailed manual test cases, expected/actual results, and the logged Bug Report can be found in the following document:

👉 **[View Manual QA Tests and Bug Report](./MANUAL_QA_TESTS.md)**

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v16 or higher)
- npm (Node Package Manager) - comes with Node.js

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd appifylab-playwright
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## 🧪 Running the Tests

The `package.json` includes several scripts for running the tests in different modes:

**Run tests in headless mode (default):**
```bash
npm run test
```
*This is the fastest execution method and is ideal for CI/CD pipelines.*

**Run tests in headed mode (visible browser):**
```bash
npm run test:headed
```
*Use this to visually observe the test execution.*

**Run tests with the Playwright UI mode:**
```bash
npm run test:ui
```
*Opens the interactive Playwright UI for exploring, running, and debugging tests visually.*

## 📊 Viewing Test Reports

After a test run completes, Playwright automatically generates an HTML report. You can view it by running:

```bash
npx playwright show-report
```

## 📝 Test Scenarios

The automation suite focuses on the core user journeys of SauceDemo, including:
- User Authentication (Login)
- Product Inventory Browsing
- Adding/Removing Items from the Cart
- Cart Validation (Pricing and Quantities)
- Checkout Process & Form Validation
- Order Completion Verification

*(For the specific step-by-step scenarios, refer to the [Manual QA Tests](./MANUAL_QA_TESTS.md) document).*
