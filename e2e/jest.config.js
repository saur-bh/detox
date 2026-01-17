const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
// Use REPORT_DIR env var if available, otherwise default to a timestamped folder in e2e/reports
const reportDir = process.env.REPORT_DIR || `e2e/reports/${timestamp}`;

module.exports = {
  rootDir: '..',
  testMatch: ['<rootDir>/e2e/**/*.test.js'],
  testTimeout: 120000,
  maxWorkers: 1,
  globalSetup: 'detox/runners/jest/globalSetup',
  globalTeardown: 'detox/runners/jest/globalTeardown',
  reporters: [
    'detox/runners/jest/reporter',
    [
      'jest-html-reporter',
      {
        pageTitle: 'Test Report',
        outputPath: `${reportDir}/test-report.html`,
        includeFailureMsg: true,
        includeConsoleLog: true,
      },
    ],
  ],
  testEnvironment: 'detox/runners/jest/testEnvironment',
  verbose: true,
};
