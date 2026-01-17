const BasePage = require('./BasePage');
const logger = require('../utils/logger');

class SettingsPage extends BasePage {
  constructor() {
    super();
    // Element definitions
    this.settingsTab = 'Tab-Settings';
  }

  async navigateToSettings() {
    await logger.step('Navigating to Settings tab');
    await this.tap(this.settingsTab);
  }

  async tapChooseServer() {
    await logger.step('Tapping on "Choose Server" label using Regex');
    // Using Regex pattern for "Choose Server" as requested
    // Pattern matches "Choose Server" case-insensitively
    const chooseServerMatcher = by.label(/Choose Server/i);
    
    try {
        await expect(element(chooseServerMatcher)).toBeVisible();
        await element(chooseServerMatcher).tap();
    } catch (e) {
        logger.error('Failed to find "Choose Server" label with regex');
        throw e;
    }
  }

  async selectServer(serverType) {
    await logger.step(`Selecting server: ${serverType}`);
    
    let serverLabel;
    if (serverType === 'PROD') {
        serverLabel = 'Production';
    } else if (serverType === 'STG') {
        serverLabel = 'Staging';
    } else {
        throw new Error(`Invalid server type: ${serverType}. Use PROD or STG.`);
    }

    // Using label matching for the specific server option
    const serverOption = element(by.label(serverLabel));
    
    try {
        await expect(serverOption).toBeVisible();
        await serverOption.tap();
        await logger.step(`Successfully selected ${serverLabel}`);
    } catch (e) {
        logger.error(`Failed to select server: ${serverLabel}`);
        throw e;
    }
  }
}

module.exports = new SettingsPage();
