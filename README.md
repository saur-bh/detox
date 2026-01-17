# BTX Detox Automation Framework

Welcome to the BTX Detox Automation Framework! This project is designed to run End-to-End (E2E) tests for the BTX iOS application using [Detox](https://wix.github.io/Detox/) and [Jest](https://jestjs.io/).

## 🚀 Getting Started

### Prerequisites

Before running the tests, ensure you have the following installed on your macOS machine:

1.  **Node.js** (LTS version recommended)
    ```bash
    brew install node
    ```
2.  **Watchman** (File watching service)
    ```bash
    brew install watchman
    ```
3.  **Detox CLI**
    ```bash
    npm install -g detox-cli
    ```
4.  **Apple Simulator Utils** (Required for Detox iOS)
    ```bash
    brew tap wix/brew
    brew install applesimutils
    ```
5.  **Xcode**: Ensure Xcode is installed and configured with iOS Simulators.

### Installation

Clone the repository and install the project dependencies:

```bash
npm install
```

## 📂 Project Structure

The framework follows a modular Page Object Model (POM) architecture:

```
e2e/
├── config/           # Environment configurations (PROD/STG credentials)
│   └── environment.js
├── data/             # Static test data (text verifications, etc.)
├── flows/            # Reusable business logic flows (e.g., Launch, ChangeServer)
│   ├── launch.js
│   └── changeServer.js
├── pages/            # Page Objects (UI elements and interactions)
│   ├── BasePage.js   # Common methods (tap, type, verify)
│   ├── WelcomePage.js
│   └── SettingsPage.js
├── reports/          # Test execution reports (HTML)
├── tests/            # Main test suite driver
│   └── e2etestcase.test.js
├── utils/            # Utilities (Logger, Helpers)
└── jest.config.js    # Jest configuration
```

## 🏃‍♂️ Running Tests

We have pre-configured scripts in `package.json` to make execution easy.

### 1. Production (Default)
Runs the tests against the **Production** environment. This **skips** the server selection flow.

```bash
npm run test:ios
```

### 2. Staging
Runs the tests against the **Staging** environment. This **includes** the server selection flow (Settings -> Choose Server -> Staging).

```bash
npm run test:ios:stg
```

### 3. Debug Mode
Runs the tests using the Debug configuration of the app. Useful for development.

```bash
npm run test:ios:debug
```

### 📝 Reports & Artifacts

- **HTML Report**: Generated at `e2e/reports/test-report.html`.
- **Screenshots/Logs**: Captured automatically **only on test failure** and stored in `e2e/reports/`.

## ✍️ How to Write Tests

### 1. Create a Page Object
Create a new file in `e2e/pages/` extending `BasePage`. Define your locators and methods here.

```javascript
// e2e/pages/LoginPage.js
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor() {
    super();
    this.emailInput = 'email_input_id';
    this.loginButton = 'login_button_id';
  }

  async login(email) {
    await this.typeText(this.emailInput, email);
    await this.tap(this.loginButton);
  }
}
module.exports = new LoginPage();
```

### 2. Create a Flow
Encapsulate the business logic in `e2e/flows/`. This allows you to reuse the logic (e.g., "Login Flow") across multiple test suites.

```javascript
// e2e/flows/login.js
const LoginPage = require('../pages/LoginPage');

module.exports = () => {
  describe('Login Flow', () => {
    it('should login successfully', async () => {
      await LoginPage.login('test@example.com');
    });
  });
};
```

### 3. Add to Main Suite
Import and execute your flow in the main driver file `e2e/tests/e2etestcase.test.js`.

```javascript
const loginFlow = require('../flows/login');

describe('E2E Test Suite', () => {
  // ... other flows
  loginFlow();
});
```

## 🛠 Troubleshooting

- **Tests not finding elements?**
  - Check if the `testID` is correctly added in the React Native code.
  - Use `BasePage` methods which handle logging and waiting automatically.

- **"No tests found"?**
  - Ensure your test file ends with `.test.js`.
