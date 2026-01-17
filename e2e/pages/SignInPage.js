const BasePage = require('./BasePage');
const logger = require('../utils/logger');
const config = require('../config/environment');

class SignInPage extends BasePage {
  constructor() {
    super();
  }

  async tapSignIn() {
    await logger.step('Tapping on "Sign in" label');
    const signInLabel = element(by.label(/Sign in/i));
    await expect(signInLabel).toBeVisible();
    await signInLabel.tap();
  }

  async tapApiKey() {
    await logger.step('Tapping on "API Key" label');
    const apiKeyLabel = by.label(/API Key/i).and(by.traits(['selected']));
    await apiKeyLabel.tap();
    await expect(apiKeySelected).toBeVisible();
  }

  async typeIdentifier(identifier) {
    await logger.step(`Typing identifier: "${identifier}"`);
    const identifierInput = element(by.label(/Identifier/i));
    await expect(identifierInput).toBeVisible();
    await identifierInput.typeText(identifier);
  }

  async typePublicKeyFromConfig() {
    await this.typeText('Login-Public-Key-Input', config.username);
  }

  async typeSecretKeyFromConfig() {
    await this.typeText('Login-Secret-Key-Input', config.password);
  }

  async tapLoginButton() {
    await this.tap('Login-Button');
  }
}

module.exports = new SignInPage();
